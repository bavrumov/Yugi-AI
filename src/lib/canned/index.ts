import type { YGOCard } from "../ygoprodeck";
import type { OfficialQa } from "../officialRulings";
import { normalizeQuestion } from "../util";
import en, { type CannedAnswers } from "./en";
import ja from "./ja";
import zh from "./zh";
import ko from "./ko";
import es from "./es";
import pt from "./pt";
import ru from "./ru";
import it from "./it";
import de from "./de";
import vi from "./vi";
import fr from "./fr";

// The four example questions on the home page skip every model call. Their answers, and the
// cards and Q&As the pipeline would find for them, are stored here so the page can replay the
// usual steps (card pills included) without calling Bedrock, YGOPRODeck or ygoresources.

const ANSWERS: Record<string, CannedAnswers> = { en, ja, zh, ko, es, pt, ru, it, de, vi, fr };

const ASH: YGOCard = {
  name: "Ash Blossom & Joyous Spring",
  type: "Tuner Effect Monster",
  desc: "When a card or effect is activated that includes any of these effects (Quick Effect): You can discard this card; negate that effect.\n● Add a card from the Deck to the hand.\n● Special Summon from the Deck.\n● Send a card from the Deck to the GY.\nYou can only use this effect of \"Ash Blossom & Joyous Spring\" once per turn.",
  stats: "Level 3 FIRE Zombie, ATK 0 / DEF 1800",
  konamiId: 12950,
};

const CALLED_BY: YGOCard = {
  name: "Called by the Grave",
  type: "Quick-Play Spell",
  desc: "Target 1 monster in your opponent's GY; banish it, and if you do, until the end of the next turn, its effects are negated, as well as the activated effects and effects on the field of monsters with the same original name.",
  konamiId: 13619,
};

const SOLEMN_STRIKE: YGOCard = {
  name: "Solemn Strike",
  type: "Counter Trap",
  desc: "When a monster(s) would be Special Summoned, OR a monster effect is activated: Pay 1500 LP; negate the Summon or activation, and if you do, destroy that card.",
  konamiId: 12187,
};

const MIRRORJADE: YGOCard = {
  name: "Mirrorjade the Iceblade Dragon",
  type: "Fusion Effect Monster",
  desc: "\"Fallen of Albaz\" + 1 Fusion, Synchro, Xyz, or Link Monster\nYou can only control 1 \"Mirrorjade the Iceblade Dragon\". Once per turn (Quick Effect): You can send 1 Fusion Monster from your Extra Deck to the GY that mentions \"Fallen of Albaz\" as material; banish 1 monster on the field, also this card cannot use this effect next turn. If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn.",
  stats: "Level 8 DARK Wyrm, ATK 3000 / DEF 2500",
  konamiId: 17069,
};

const PUDICA: YGOCard = {
  name: "Traptrix Pudica",
  type: "Effect Monster",
  desc: "Unaffected by the effects of \"Hole\" Normal Traps. You can only use each of the following effects of \"Traptrix Pudica\" once per turn. When this card is Normal Summoned: You can add 1 \"Traptrip Garden\" from your Deck to your hand. If this card is Special Summoned: You can target 1 Special Summoned monster your opponent controls; banish it, also during the next Standby Phase, your opponent can Special Summon 1 of their banished monsters.",
  stats: "Level 4 EARTH Plant, ATK 900 / DEF 1900",
  konamiId: 18308,
};

// The Konami Q&As both Ash and Called by appear in, as the official rulings lookup returns them
const ASH_QAS: OfficialQa[] = [
  {
    id: 23981,
    question: "I activate \"Subterror Guru\"'s ①st effect, forming Chain Link 1. In response, my opponent activates \"Ash Blossom & Joyous Spring\"'s effect, forming Chain Link 2. I then further activate \"Subterror Final Battle\", choosing the『●This turn, activated effects of \"Subterror\" cards cannot be negated.』effect, forming Chain Link 3, and my opponent activates \"Called by the Grave\" by targeting a \"Subterror Guru\" in my Graveyard as Chain Link 4. When the effect of \"Subterror Guru\" resolves, what happens?",
  },
  {
    id: 23972,
    question: "While I control no cards, I activate \"On Your Mark, Get Set, DUEL!\". In response, my opponent activates \"Ash Blossom & Joyous Spring\"'s effect, and I further respond by activating \"Called by the Grave\" targeting the \"Ash Blossom & Joyous Spring\" that is now in my opponent's Graveyard. When this Chain resolves, \"Called by the Grave\"'s effect banishes \"Ash Blossom & Joyous Spring\" from the Graveyard, and the effect of \"Ash Blossom & Joyous Spring\" that was activated as Chain Link 2 is not applied. Thus, the effect of the Spell Card activation of \"On Your Mark, Get Set, DUEL!\", which was performed as Chain Link 1, is applied. Can I add a \"Synchron\" monster from my Deck to my hand?",
  },
];

interface CannedQuestion {
  key: keyof CannedAnswers;
  cards: YGOCard[];
  qas: OfficialQa[];
}

const QUESTIONS: [string, CannedQuestion][] = [
  ["How do I pendulum summon?", { key: "pendulum", cards: [], qas: [] }],
  ["Ash Blossom vs Called by the Grave timing", { key: "ash", cards: [ASH, CALLED_BY], qas: ASH_QAS }],
  ["Can I chain Solemn Strike to a monster effect?", { key: "solemn", cards: [SOLEMN_STRIKE], qas: [] }],
  [
    "Does Mirrorjade's destruction effect trigger when Traptrix Pudica's effect banishes it from the field?",
    { key: "mirrorjade", cards: [MIRRORJADE, PUDICA], qas: [] },
  ],
];

const BY_QUESTION = new Map(QUESTIONS.map(([question, canned]) => [normalizeQuestion(question), canned]));

export interface CannedRuling {
  ruling: string;
  cards: YGOCard[];
  qas: OfficialQa[];
}

// The stored answer in the player's language (English for unknown codes), or null for any
// other question
export function getCannedRuling(query: string, lang?: string): CannedRuling | null {
  const canned = BY_QUESTION.get(normalizeQuestion(query));
  if (!canned) return null;
  const answers = (lang && ANSWERS[lang]) || en;
  return { ruling: answers[canned.key], cards: canned.cards, qas: canned.qas };
}
