import { redis } from "./redis";
import type { YGOCard } from "./ygoprodeck";

// Official Konami rulings from db.ygoresources.com, added to the prompt:
// - card notes: the Konami database's notes on how each found card's effects are treated
// - Q&As: when the question names two or more cards that share one
// Their API asks callers to fetch only what they need and to cache it, so every response
// is trimmed and kept in Redis for a day. Every failure adds nothing and the ruling goes ahead.

const API = "https://db.ygoresources.com";
const REQUEST_TIMEOUT_MS = 2000;
// The whole lookup, so a slow API can only delay a ruling this much
const LOOKUP_BUDGET_MS = 3000;
const MAX_QAS = 3;
const MAX_TOTAL_CHARS = 2400; // about 600 tokens
const MAX_NOTES_CHARS_PER_CARD = 700; // about 150 tokens
const CACHE_PREFIX = "yugiai:ygores:v2:"; // v2: card entries also hold the notes
const CACHE_TTL_SECONDS = 60 * 60 * 24;

export const OFFICIAL_QA_HEADER =
  "OFFICIAL Q&A (Konami's answers to questions that involve these cards; they outrank the general rules above. A Q&A may describe a different situation: apply its reasoning, and do not claim it answers the question unless it does):";

export const OFFICIAL_NOTES_HEADER =
  "OFFICIAL CARD NOTES (from Konami's card database: how each effect of these cards is treated. Some headings are in Japanese and quote the card text they refer to):";

// notes: one line per group, e.g. "About this card's ① st effect: This effect is a Quick Effect..."
interface CardInfo { name: string; qaIndex: number[]; notes: string[] }

type FaqLine = { en?: string; ja?: string };

// Each group's first line is its heading. Only English lines are kept; a Japanese-only
// heading is kept too when English lines follow it, since it says what they are about
// (Sky Striker Ace = Zero's "This is not treated as an effect." is under one).
function notesFrom(entries: Record<string, FaqLine[]> | undefined): string[] {
  return Object.keys(entries ?? {})
    .sort((a, b) => Number(a) - Number(b))
    .flatMap((key) => {
      const [heading, ...rest] = entries![key];
      const body = rest.map((l) => l.en).filter((t): t is string => !!t);
      if (!heading || body.length === 0) return [];
      // Japanese headings are in 【】; a Japanese-only first line that isn't one is skipped
      const title = heading.en ?? (heading.ja?.startsWith("【") ? heading.ja : undefined);
      return [[title, ...body].filter(Boolean).join(" ")];
    });
}

// What the page shows for each Q&A used: its id (for the link) and the question
export interface OfficialQa { id: number; question: string }
interface QaInfo { question: string; answer: string }

async function cached<T>(key: string, load: () => Promise<T | null>): Promise<T | null> {
  if (redis) {
    try {
      const hit = await redis.get<T>(CACHE_PREFIX + key);
      if (hit) return hit;
    } catch (error) {
      console.error("Official Q&A cache read failed:", error);
    }
  }
  const value = await load();
  if (value && redis) {
    try {
      await redis.set(CACHE_PREFIX + key, value, { ex: CACHE_TTL_SECONDS });
    } catch (error) {
      console.error("Official Q&A cache write failed:", error);
    }
  }
  return value;
}

async function getJson(path: string): Promise<unknown> {
  try {
    const res = await fetch(API + path, {
      headers: { "User-Agent": "YugiAI (https://www.yugiai.com)" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    return res.ok ? await res.json() : null;
  } catch (error) {
    console.error(`Official rulings fetch failed for ${path}: ${error instanceof Error ? error.message : error}`);
    return null;
  }
}

// Only the English name, the card notes and the list of Q&As that mention the card are kept
function getCardInfo(id: number): Promise<CardInfo | null> {
  return cached(`card:${id}`, async () => {
    const data = (await getJson(`/data/card/${id}`)) as
      | { cardData?: { en?: { name?: string } }; qaIndex?: number[]; faqData?: { entries?: Record<string, FaqLine[]> } }
      | null;
    const name = data?.cardData?.en?.name;
    return name ? { name, qaIndex: data?.qaIndex ?? [], notes: notesFrom(data?.faqData?.entries) } : null;
  });
}

// Many Q&As are Japanese only; those are skipped
function getQa(id: number): Promise<QaInfo | null> {
  return cached(`qa:${id}`, async () => {
    const data = (await getJson(`/data/qa/${id}`)) as
      | { qaData?: { en?: { question?: string; answer?: string } } }
      | null;
    const en = data?.qaData?.en;
    return en?.question && en.answer ? { question: en.question, answer: en.answer } : null;
  });
}

const ID_PATTERN = /<<(\d+)>>/g;
const idsIn = (text: string) => [...text.matchAll(ID_PATTERN)].map((m) => Number(m[1]));

// Q&As often end in long "this also applies to" lists of other cards. A list line is
// kept only if it names one of the asked cards; the rest are counted.
const otherCards = (n: number) => `● (${n} other card${n === 1 ? "" : "s"})`;

function trimLists(text: string, asked: Set<number>): string {
  const out: string[] = [];
  let dropped = 0;
  for (const line of text.split("\n")) {
    const isListItem = /^\s*●/.test(line);
    if (isListItem && !idsIn(line).some((id) => asked.has(id))) {
      dropped++;
      continue;
    }
    if (dropped) {
      out.push(otherCards(dropped));
      dropped = 0;
    }
    out.push(line);
  }
  if (dropped) out.push(otherCards(dropped));
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

interface Lookup { context: string; qas: OfficialQa[] }
const NONE: Lookup = { context: "", qas: [] };

async function lookup(cards: YGOCard[]): Promise<Lookup> {
  const ids = [...new Set(cards.map((c) => c.konamiId).filter((id): id is number => !!id))];
  if (ids.length === 0) return NONE;

  const infos = await Promise.all(ids.map(getCardInfo));
  const names = new Map<number, string>();
  ids.forEach((id, i) => infos[i] && names.set(id, infos[i]!.name));
  const notes = ids.flatMap((_, i) => {
    const info = infos[i];
    if (!info?.notes?.length) return [];
    let text = info.notes.join("\n  ");
    if (text.length > MAX_NOTES_CHARS_PER_CARD) text = `${text.slice(0, MAX_NOTES_CHARS_PER_CARD).trimEnd()}…`;
    return [{ name: info.name, text }];
  });
  const qaPart = ids.length >= 2 ? await qaBlock(ids, infos, names) : NONE;

  // Names for the other cards the notes and Q&As mention
  const notesText = notes.map((n) => `- ${n.name}:\n  ${n.text}`).join("\n");
  const otherIds = [...new Set([...idsIn(notesText), ...idsIn(qaPart.context)])].filter((id) => !names.has(id)).slice(0, 12);
  const otherInfos = await Promise.all(otherIds.map(getCardInfo));
  otherIds.forEach((id, i) => otherInfos[i] && names.set(id, otherInfos[i]!.name));
  const withNames = (text: string) =>
    text.replace(ID_PATTERN, (_, id) => (names.has(Number(id)) ? `"${names.get(Number(id))}"` : "a card"));

  const context = [notes.length ? `${OFFICIAL_NOTES_HEADER}\n${notesText}` : "", qaPart.context]
    .filter(Boolean)
    .map(withNames)
    .join("\n\n");
  return { context, qas: qaPart.qas.map((q) => ({ ...q, question: withNames(q.question) })) };
}

// The Q&As two or more of the asked cards share. Card ids are left in; lookup fills in names.
async function qaBlock(ids: number[], infos: (CardInfo | null)[], names: Map<number, string>): Promise<Lookup> {
  // How many of the asked cards each Q&A mentions
  const counts = new Map<number, number>();
  for (const info of infos) {
    for (const qa of new Set(info?.qaIndex ?? [])) counts.set(qa, (counts.get(qa) ?? 0) + 1);
  }
  // Q&As naming the most asked cards first, then the newest (higher ids)
  const shared = [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1] || b[0] - a[0])
    .map(([qa]) => qa)
    .slice(0, MAX_QAS * 2);
  if (shared.length === 0) return NONE;

  const loaded = await Promise.all(shared.map(getQa));
  const qas = shared
    .map((id, i) => (loaded[i] ? { id, ...loaded[i]! } : null))
    .filter((q): q is QaInfo & { id: number } => !!q)
    .slice(0, MAX_QAS);
  if (qas.length === 0) return NONE;

  const asked = new Set(ids);
  const trimmed = qas.map((q) => ({ id: q.id, question: trimLists(q.question, asked), answer: trimLists(q.answer, asked) }));

  let block = "";
  const used: OfficialQa[] = [];
  for (const q of trimmed) {
    const entry = `- Q: ${q.question}\n  A: ${q.answer}`;
    // Measured with names filled in (lookup does that later), so the cap holds afterwards
    const length = entry.replace(ID_PATTERN, (_, id) => `"${names.get(Number(id)) ?? "a card name"}"`).length;
    if (block && block.length + length > MAX_TOTAL_CHARS) break;
    block += (block ? "\n" : "") + (length > MAX_TOTAL_CHARS ? entry.slice(0, MAX_TOTAL_CHARS) : entry);
    used.push({ id: q.id, question: q.question.replace(/\s+/g, " ").trim() });
  }
  return { context: `${OFFICIAL_QA_HEADER}\n${block}`, qas: used };
}

// The official notes and Q&A prompt block for these cards and the Q&As in it; empty when
// there are none or the lookup is slow
export async function fetchOfficialQas(cards: YGOCard[]): Promise<Lookup> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<Lookup>((resolve) => {
    timer = setTimeout(() => {
      console.warn("Official Q&A lookup ran out of time");
      resolve(NONE);
    }, LOOKUP_BUDGET_MS);
  });
  try {
    return await Promise.race([lookup(cards).catch((error) => {
      console.error("Official Q&A lookup failed:", error);
      return NONE;
    }), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
