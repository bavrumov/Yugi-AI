import { redis } from "./redis";
import type { YGOCard } from "./ygoprodeck";

// Official Konami Q&As from db.ygoresources.com, added to the prompt when the question
// names two or more cards that share one. Their API asks callers to fetch only what they
// need and to cache it, so every response is trimmed and kept in Redis for a day.
// Every failure returns "" and the ruling goes ahead without Q&As.

const API = "https://db.ygoresources.com";
const REQUEST_TIMEOUT_MS = 2000;
// The whole lookup, so a slow API can only delay a ruling this much
const LOOKUP_BUDGET_MS = 3000;
const MAX_QAS = 3;
const MAX_TOTAL_CHARS = 2400; // about 600 tokens
const CACHE_PREFIX = "yugiai:ygores:v1:";
const CACHE_TTL_SECONDS = 60 * 60 * 24;

export const OFFICIAL_QA_HEADER =
  "OFFICIAL Q&A (Konami's answers to questions that involve these cards; they outrank the general rules above. A Q&A may describe a different situation: apply its reasoning, and do not claim it answers the question unless it does):";

interface CardInfo { name: string; qaIndex: number[] }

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
    console.error(`Official Q&A fetch failed for ${path}:`, error);
    return null;
  }
}

// Only the English name and the list of Q&As that mention the card are kept
function getCardInfo(id: number): Promise<CardInfo | null> {
  return cached(`card:${id}`, async () => {
    const data = (await getJson(`/data/card/${id}`)) as
      | { cardData?: { en?: { name?: string } }; qaIndex?: number[] }
      | null;
    const name = data?.cardData?.en?.name;
    return name ? { name, qaIndex: data?.qaIndex ?? [] } : null;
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
  if (ids.length < 2) return NONE;

  const infos = await Promise.all(ids.map(getCardInfo));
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

  // Card names for the ids still in the text; the asked cards are already known
  const names = new Map<number, string>();
  ids.forEach((id, i) => infos[i] && names.set(id, infos[i]!.name));
  const otherIds = [...new Set(trimmed.flatMap((q) => [...idsIn(q.question), ...idsIn(q.answer)]))]
    .filter((id) => !names.has(id))
    .slice(0, 12);
  const otherInfos = await Promise.all(otherIds.map(getCardInfo));
  otherIds.forEach((id, i) => otherInfos[i] && names.set(id, otherInfos[i]!.name));
  const withNames = (text: string) =>
    text.replace(ID_PATTERN, (_, id) => (names.has(Number(id)) ? `"${names.get(Number(id))}"` : "a card"));

  let block = "";
  const used: OfficialQa[] = [];
  for (const q of trimmed) {
    const question = withNames(q.question);
    const entry = `- Q: ${question}\n  A: ${withNames(q.answer)}`;
    if (block && block.length + entry.length > MAX_TOTAL_CHARS) break;
    block += (block ? "\n" : "") + entry.slice(0, MAX_TOTAL_CHARS);
    used.push({ id: q.id, question: question.replace(/\s+/g, " ").trim() });
  }
  return { context: `${OFFICIAL_QA_HEADER}\n${block}`, qas: used };
}

// The Q&A prompt block for these cards and the Q&As in it; empty when there are none
// or the lookup is slow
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
