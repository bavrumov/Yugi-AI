interface YGOCard {
  name: string;
  desc: string;
  type: string;
}

interface YGOApiResponse {
  data: YGOCard[];
}

// Nicknames the card database would resolve to the wrong card. Whole names only, so
// "Albaz the Ashen" and "Ayers Rock Sunrise" are unaffected. Costs no prompt tokens.
const NICKNAMES: Record<string, string> = {
  albaz: "Fallen of Albaz",
  sunrise: "Elemental HERO Sunrise",
};

// "name" is an exact match, "fname" a partial one. No match comes back as an empty list.
async function searchCards(param: "name" | "fname", value: string): Promise<YGOCard[]> {
  const res = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?${param}=${encodeURIComponent(value)}`);
  if (!res.ok) return [];
  const data: YGOApiResponse = await res.json();
  return data.data ?? [];
}

// Last resort for names the extractor half-invented ("Baronne de Montmorency").
// A wrong card is worse than no card, so this only answers when the first word is one
// the player typed, exactly one card contains it, and that card's name starts with it.
// Archetype words ("Elemental", "Destiny") match many cards and are rejected.
async function findByFirstWord(cardName: string, query: string): Promise<YGOCard | null> {
  const word = cardName.split(/[\s,]+/)[0];
  // Letters, digits and hyphens only, so it is safe inside the patterns below
  if (word === cardName || !/^[a-z0-9-]{4,}$/i.test(word)) return null;
  if (!new RegExp(`(^|[^a-z0-9])${word}(s)?($|[^a-z0-9])`, "i").test(query)) return null;

  const matches = await searchCards("fname", word);
  if (matches.length !== 1) return null;
  return new RegExp(`^${word}($|[\\s,])`, "i").test(matches[0].name) ? matches[0] : null;
}

export async function fetchCardText(cardName: string, query: string): Promise<string | null> {
  try {
    // Try a known nickname or exact match first, then partial, then the first word on its own
    const exactName = NICKNAMES[cardName.toLowerCase()] ?? cardName;
    const card =
      (await searchCards("name", exactName))[0] ??
      (await searchCards("fname", cardName))[0] ??
      (await findByFirstWord(cardName, query));

    if (!card) return null;
    return `${card.name} (${card.type}): ${card.desc}`;
  } catch (error) {
    console.error(`Error fetching card text for "${cardName}":`, error);
    return null;
  }
}

// context is the prompt block for the cards found; missing lists the names with no card text
export async function fetchMultipleCardTexts(cardNames: string[], query: string): Promise<{ context: string; missing: string[] }> {
  const results = await Promise.all(cardNames.map((name) => fetchCardText(name, query)));
  const found = results.filter((r): r is string => r !== null);
  const missing = cardNames.filter((_, i) => results[i] === null);

  const context = found.length === 0
    ? ""
    : `CARD DATA (use as ground truth for this ruling):\n${found.map(c => `- ${c}`).join("\n")}`;

  return { context, missing };
}
