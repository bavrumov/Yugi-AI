export interface YGOCard {
  name: string;
  desc: string;
  // Full card type, e.g. "Continuous Spell" or "Tuner Effect Monster"
  type: string;
  // Monsters only, e.g. "Level 3 FIRE Zombie, ATK 0 / DEF 1800"
  stats?: string;
  // Konami's database id, used to look up official Q&As. Missing on cards cached before 1.5.1.
  konamiId?: number;
}

// The fields used from the API. For Spells and Traps "type" is only "Spell Card" or
// "Trap Card"; "race" holds Normal, Continuous, Quick-Play and so on.
interface YGOApiCard {
  name: string;
  desc: string;
  type: string;
  humanReadableCardType?: string;
  frameType?: string;
  race?: string;
  attribute?: string;
  level?: number | null;
  linkval?: number;
  scale?: number;
  atk?: number | null;
  def?: number | null;
  misc_info?: { konami_id?: number }[];
}

function cardType(card: YGOApiCard): string {
  if (card.humanReadableCardType) return card.humanReadableCardType;
  // Older responses: "Spell Card" + race "Continuous" -> "Continuous Spell"
  const kind = card.type.replace(/ Card$/, "");
  return (kind === "Spell" || kind === "Trap") && card.race ? `${card.race} ${kind}` : card.type;
}

function monsterStats(card: YGOApiCard): string | undefined {
  if (!card.attribute) return undefined;
  const frame = card.frameType ?? "";
  const rank = frame.startsWith("xyz") ? `Rank ${card.level}` : card.linkval ? `Link-${card.linkval}` : card.level ? `Level ${card.level}` : "";
  const scale = card.scale !== undefined ? `, Pendulum Scale ${card.scale}` : "";
  const def = card.linkval ? "" : ` / DEF ${card.def ?? "?"}`;
  return `${[rank, card.attribute, card.race].filter(Boolean).join(" ")}${scale}, ATK ${card.atk ?? "?"}${def}`;
}

interface YGOApiResponse {
  data: YGOApiCard[];
}

// Nicknames the card database would resolve to the wrong card. Whole names only, so
// "Albaz the Ashen" and "Ayers Rock Sunrise" are unaffected. Costs no prompt tokens.
const NICKNAMES: Record<string, string> = {
  albaz: "Fallen of Albaz",
  sunrise: "Elemental HERO Sunrise",
};

// Nicknames the extractor can't read, so they are spelled out inside the question before any
// model sees it. A lookup alias is too late: "Dark Law" gets swapped for unrelated real cards.
// Only for names with one sensible meaning.
const QUESTION_NICKNAMES: [RegExp, string][] = [
  [/\b(?:(?:masked|m)[\s-]*(?:hero[\s-]*)?)?dark[\s-]?law\b/gi, "Masked HERO Dark Law"],
  // Could also be Triple Tactics Talent, which is Forbidden; revisit if the TCG list changes
  [/\bttt\b/gi, "Triple Tactics Thrust"],
];

export function expandNicknames(query: string): string {
  return QUESTION_NICKNAMES.reduce((text, [pattern, name]) => text.replace(pattern, name), query);
}

// "name" is an exact match, "fname" a partial one. No match comes back as an empty list.
async function searchCards(param: "name" | "fname", value: string): Promise<YGOApiCard[]> {
  // misc=yes adds misc_info, which holds the Konami id
  const res = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?${param}=${encodeURIComponent(value)}&misc=yes`);
  if (!res.ok) return [];
  const data: YGOApiResponse = await res.json();
  return data.data ?? [];
}

// Last resort for names the extractor half-invented ("Baronne de Montmorency").
// A wrong card is worse than no card, so this only answers when the first word is one
// the player typed, exactly one card contains it, and that card's name starts with it.
// Archetype words ("Elemental", "Destiny") match many cards and are rejected.
async function findByFirstWord(cardName: string, query: string): Promise<YGOApiCard | null> {
  const word = cardName.split(/[\s,]+/)[0];
  // Letters, digits and hyphens only, so it is safe inside the patterns below
  if (word === cardName || !/^[a-z0-9-]{4,}$/i.test(word)) return null;
  if (!new RegExp(`(^|[^a-z0-9])${word}(s)?($|[^a-z0-9])`, "i").test(query)) return null;

  const matches = await searchCards("fname", word);
  if (matches.length !== 1) return null;
  return new RegExp(`^${word}($|[\\s,])`, "i").test(matches[0].name) ? matches[0] : null;
}

// For names that differ only in punctuation: the extractor writes "Sky Striker Ace - Zero"
// for "Sky Striker Ace = Zero" because the other Aces use " - ". Searches the longest
// part of the name and accepts only a card whose letters and digits are identical.
const lettersOnly = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

async function findIgnoringPunctuation(cardName: string): Promise<YGOApiCard | null> {
  const parts = cardName.split(/[^a-z0-9' ]+/i).map((p) => p.trim()).filter(Boolean);
  if (parts.length < 2) return null;
  const longest = parts.reduce((a, b) => (b.length > a.length ? b : a));
  const target = lettersOnly(cardName);
  return (await searchCards("fname", longest)).find((c) => lettersOnly(c.name) === target) ?? null;
}

// Words that say nothing about which card was meant
const FILLER = new Set("a an and any are but by can card cards did does for from has have how its not off of on one or our out the their them they this to use was when who why will with you your".split(" "));

const words = (text: string): string[] =>
  text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !FILLER.has(w));

// Card names used as verbs: "Veilered", "Ashed", "Imperming". Short names only count with a
// verb ending, so "Ash" does not match "Ashes".
const isVerbForm = (word: string, part: string) =>
  word.startsWith(part) &&
  (part.length >= 4 || /^(ed|d|ing)$/.test(word.slice(part.length)));

// True if the question mentions the card: a whole word of its name, or the start of one
// ("Imperm", "Nib"). The extractor sometimes swaps in an unrelated real card
// ("Dark Law" -> "Macro Cosmos"), which looks like a successful lookup.
export function isMentioned(cardName: string, query: string): boolean {
  const asked = words(query).flatMap((w) => (w.endsWith("s") ? [w, w.slice(0, -1)] : [w]));
  return words(cardName).some((part) =>
    asked.some((w) => w === part || (w.length >= 3 && part.startsWith(w)) || isVerbForm(w, part))
  );
}

async function findCard(cardName: string, query: string): Promise<YGOCard | null> {
  try {
    // Try a known nickname or exact match first, then partial, then the first word on its own
    const exactName = NICKNAMES[cardName.toLowerCase()] ?? cardName;
    const card =
      (await searchCards("name", exactName))[0] ??
      (await searchCards("fname", cardName))[0] ??
      (await findIgnoringPunctuation(exactName)) ??
      (await findByFirstWord(cardName, query));

    // Keep only what is used; the API returns much more per card
    if (!card) return null;
    const konamiId = card.misc_info?.[0]?.konami_id;
    const stats = monsterStats(card);
    return {
      name: card.name,
      type: cardType(card),
      desc: card.desc,
      ...(stats ? { stats } : {}),
      ...(konamiId ? { konamiId } : {}),
    };
  } catch (error) {
    console.error(`Error fetching card text for "${cardName}":`, error);
    return null;
  }
}

const formatCard = (card: YGOCard) =>
  `${card.name} (${card.type}${card.stats ? `; ${card.stats}` : ""}): ${card.desc}`;

export async function fetchCardText(cardName: string, query: string): Promise<string | null> {
  const card = await findCard(cardName, query);
  return card ? formatCard(card) : null;
}

// context is the prompt block for the cards found, cards the same ones as data;
// missing lists the names with no card text; unmentioned lists found cards the
// question doesn't appear to refer to
export async function fetchMultipleCards(cardNames: string[], query: string): Promise<{ context: string; cards: YGOCard[]; missing: string[]; unmentioned: string[] }> {
  const results = await Promise.all(cardNames.map((name) => findCard(name, query)));
  const found = results.filter((c): c is YGOCard => c !== null);
  // Two extracted names can resolve to the same card
  const cards = found.filter((c, i) => found.findIndex((o) => o.name === c.name) === i);
  const missing = cardNames.filter((_, i) => results[i] === null);
  const unmentioned = cards.map((c) => c.name).filter((name) => !isMentioned(name, query));

  const context = cards.length === 0
    ? ""
    : `CARD DATA (use as ground truth for this ruling):\n${cards.map((c) => `- ${formatCard(c)}`).join("\n")}`;

  return { context, cards, missing, unmentioned };
}
