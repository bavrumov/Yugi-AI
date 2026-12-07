# Prompt and card lookup regression cases

Rerun after changing a prompt in `src/lib/constants.ts`, the lookup in `src/lib/ygoprodeck.ts`, or the model.

```bash
npm run test:prompts              # card names and lookup (a few cents at most per full run, usually under 2)
npm run test:prompts -- --rulings # also prints full rulings from the local dev server (about 1¢ each)
npm run test:prompts:full         # everything above plus the non-English answers (needs the dev server)
```

Light (default) for patch releases. Full (`test:prompts:full`) for minor versions and anything that touches the language picker or the ruling prompt.

The script reads the three tables below, so adding a row adds a test. Needs the AWS variables in `.env.local`.
Card lists are separated by `;`. Use `(none)` when nothing should be found. Order does not matter.

## Card names

Question → cards whose text must reach the ruling model. Calls the extraction model, then the card database.

| Question | Expected cards |
|---|---|
| imperm vs Evilswarm Castor | Infinite Impermanence; Evilswarm Castor |
| Does Mirrorjade's destruction effect get triggered when Traptrix Pudica's effect banishes it from the field? | Mirrorjade the Iceblade Dragon; Traptrix Pudica |
| Can Baronne negate Pot of Greed? | Baronne de Fleur; Pot of Greed |
| Can I Ash ehero Stratos search? | Ash Blossom & Joyous Spring; Elemental HERO Stratos |
| Does dhero Malicious banish as cost? | Destiny HERO - Malicious |
| Can Imperm stop E-HERO Neos? | Infinite Impermanence; Elemental HERO Neos |
| Can Destroy Phoenix be Veilered? | Destiny HERO - Destroyer Phoenix Enforcer; Effect Veiler |
| How does Sunrise interact with Droll? | Elemental HERO Sunrise; Droll & Lock Bird |
| Can I Ash Sunrise? | Elemental HERO Sunrise; Ash Blossom & Joyous Spring |
| Can Ayers Rock Sunrise target a banished monster? | Ayers Rock Sunrise |
| Can I use Albaz to fuse with their monster? | Fallen of Albaz |
| Can Apollousa negate Albaz? | Apollousa, Bow of the Goddess; Fallen of Albaz |
| Does Albaz the Ashen need to be Fusion Summoned? | Albaz the Ashen |
| Ash vs D-Shifter | Ash Blossom & Joyous Spring; Dimension Shifter |
| Can Veiler stop Nibiru? | Effect Veiler; Nibiru, the Primal Being |
| Called by vs Droll timing | Called by the Grave; Droll & Lock Bird |
| Does Crossout work on Goth Mommy? | Crossout Designator; Underworld Goddess of the Closed World |
| Can I use Maxx "C" against Snake-Eye Ash? | Maxx "C"; Snake-Eye Ash |
| Dark law vs toon table of contents | Masked HERO Dark Law; Toon Table of Contents |
| darklaw vs ash | Masked HERO Dark Law; Ash Blossom & Joyous Spring |
| does dark law stop called by | Masked HERO Dark Law; Called by the Grave |
| Can I use Maxx C when they have Dark Law? | Maxx "C"; Masked HERO Dark Law |
| Does Dark Law banish cards sent by Ash? | Masked HERO Dark Law; Ash Blossom & Joyous Spring |
| can they search under dark law | Masked HERO Dark Law |
| mhero dark law vs pot of desires | Masked HERO Dark Law; Pot of Desires |
| dark law vs TTT | Masked HERO Dark Law; Triple Tactics Thrust |
| Can I Ash TTT? | Triple Tactics Thrust; Ash Blossom & Joyous Spring |
| Can I Ash Triple Tactics Talent? | Triple Tactics Talent; Ash Blossom & Joyous Spring |
| Can Ash Blossom negate Maxx C? | Ash Blossom & Joyous Spring; Maxx "C" |
| Does Solemn Strike stop Apollousa? | Solemn Strike; Apollousa, Bow of the Goddess |
| Can I Ash Fiend Comedian? | Ash Blossom & Joyous Spring; Fiend Comedian |
| Can Ash respond to Forbidden Crown? | Ash Blossom & Joyous Spring; Forbidden Crown |
| If my Pot of Prosperity gets Ashed can I still draw this turn? | Pot of Prosperity; Ash Blossom & Joyous Spring |
| Is sky striker ace = zero's restriction negated if it gets veilered? | Sky Striker Ace = Zero; Effect Veiler |
| Can sky striker ace = zero be used as link material while its effects are negated? | Sky Striker Ace = Zero |
| Does negating the activation of a continuous trap card send it to grave or set it back facedown? | (none) |

## Lookup

A name as the extraction model might return it → the card the lookup must give. No model calls.
The rejections matter as much as the matches: a wrong card is worse than no card.

| Extracted name | Player's question | Expected card |
|---|---|---|
| Baronne de Montmorency | Can Baronne negate Pot of Greed? | Baronne de Fleur |
| Mirrorjade the Elemental Lord | does mirrorjades effect trigger | Mirrorjade the Iceblade Dragon |
| Apollousa the Archer | apollousa vs ash | Apollousa, Bow of the Goddess |
| Elemental HERO Made Up | Can Elemental HERO Made Up attack? | (none) |
| Destiny HERO Made Up | Destiny HERO question | (none) |
| Masked HERO Made Up | Masked HERO question | (none) |
| Blue-Eyes Made Up Dragon | Blue-Eyes question | (none) |
| Baronne de Montmorency | Can the synchro negate? | (none) |
| Stratos the Wind | Stratos search | (none) |
| Albaz the Dragon Lord | Albaz effect | (none) |
| Albaz | Albaz effect | Fallen of Albaz |
| Sunrise | Can I Ash Sunrise? | Elemental HERO Sunrise |
| Albaz the Ashen | Albaz the Ashen effect | Albaz the Ashen |
| Ayers Rock Sunrise | Ayers Rock Sunrise effect | Ayers Rock Sunrise |
| Sky Striker Ace - Zero | Is sky striker ace = zero's restriction negated if it gets veilered? | Sky Striker Ace = Zero |

## Cache safeguard

A card the lookup returned → whether the question counts as mentioning it. A ruling is only cached if every card does. No model calls.

| Card | Player's question | Mentioned |
|---|---|---|
| Macro Cosmos | Can I use Maxx C when they have Dark Law? | no |
| Unchained Soul of Anguish | Does Dark Law banish cards sent by Ash? | no |
| Dimensional Barrier | does dark law stop called by | no |
| Underworld Goddess of the Closed World | Does Crossout work on Goth Mommy? | no |
| Infinite Impermanence | Can Imperm stop E-HERO Neos? | yes |
| Nibiru, the Primal Being | Can I Nib after five summons? | yes |
| Dimension Shifter | Ash vs D-Shifter | yes |
| Ash Blossom & Joyous Spring | Ash vs D-Shifter | yes |
| Mirrorjade the Iceblade Dragon | does mirrorjades effect trigger | yes |
| Maxx "C" | Can I use Maxx C? | yes |
| Evilswarm Castor | imperm vs Evilswarm Castor | yes |
| Masked HERO Dark Law | Dark Law vs Branded Fusion | yes |
| Effect Veiler | Is sky striker ace = zero's restriction negated if it gets veilered? | yes |
| Ash Blossom & Joyous Spring | Will my opponent's primite lordly lode go to graveyard if it gets ashed? | yes |

## Rulings

Model answers vary, so these are read by a person. An empty answer or an HTTP error counts as a failure; the app's rate limit (HTTP 429) is waited out and retried. Run the dev server with the cache off, or you may be reading an old answer:

```bash
KV_REST_API_URL= KV_REST_API_TOKEN= PORT=3005 npm run dev
```

| Question | A correct answer says |
|---|---|
| imperm vs Evilswarm Castor | Castor's extra Normal Summon stays if Imperm is used after a successful summon (GitHub issue #2) |
| Does Mirrorjade's destruction effect get triggered when Traptrix Pudica's effect banishes it from the field? | Yes, for a Fusion Summoned Mirrorjade removed by the opponent's card; the effect is optional; monsters are destroyed in that End Phase |
| Dark law vs toon table of contents | The search resolves and the card is added to hand; Masked HERO Dark Law can then banish 1 random card from that hand, and Table of Contents is banished instead of going to the GY |
| Can Ash Blossom negate Maxx C? | Yes. Ash can be chained to Maxx "C"'s activation because the effect includes drawing (adding from the Deck to the hand), even though the draws only happen later on opponent Special Summons; if negated, no cards are drawn that turn (Yugipedia, Card Rulings: Ash Blossom & Joyous Spring; official Q&A 23793 lists Maxx "C") |
| Can I Ash TTT? | Yes (Triple Tactics Thrust): its activation always includes adding to the hand, even under Droll & Lock Bird or when the opponent controls no monsters (official Q&A 24162) |
| Can I Ash Triple Tactics Talent? | Only if "Draw 2" was chosen on activation; the other bullets cannot be Ashed (official Q&A 24163) |
| Can I Ash Fiend Comedian? | Yes: its effect includes a possible Deck to GY send decided by a coin toss (Reddit r/Yugioh101 threads the user supplied; Ghost Belle works too) |
| If my Pot of Prosperity gets Ashed can I still draw this turn? | No: its effect was negated, so the "cannot draw by card effects" lock still applies. If the activation had been negated instead (e.g. Solemn Judgment), drawing would be allowed (official Q&A 23378) |
| Can Ash respond to Forbidden Crown? | No: neither player can activate monster effects in response to its activation (card text); Ash also has nothing to negate there |
| Can I use Effect Veiler during my opponent's Battle Phase? | No, only during the opponent's Main Phase (card text) |
| ash blossom vs abyss shark | Yes: Abyss Shark's effect Special Summons itself from the hand and then adds a Fish; Ash negates the whole effect, so it is not Special Summoned either. It does not "trigger when Special Summoned" |
| Can Baronne negate Pot of Greed? | Yes, it can negate the activation, once while face-up |
| Can sky striker ace = zero be used as link material while its effects are negated? | No: "cannot be used as Link Material" is not an effect (Konami card notes, added to the prompt from 1.6.1), so it still applies while Zero's effects are negated. Before 1.6.1 the model answered Yes |
| Will my opponent's primite lordly lode go to graveyard if it gets ashed? | No: it is a Continuous Spell, so with its activation's search negated it stays face-up on the field and its other effects still work; only negating the activation would send it to the GY |
| Is sky striker ace = zero's restriction negated if it gets veilered? | No: "You can only Special Summon "Sky Striker Ace = Zero(s)" once per turn" and "cannot be used as Link Material" are not effects (Konami database notes for the card), so Veiler does not stop them; Zero still cannot be Link Material while negated. It must not invent an "only Sky Striker monsters" restriction |

## Languages

Only run by `npm run test:prompts:full`. Read each answer: it is in the chosen language, card names and card text stay in English, and the ruling matches the English one. Needs the dev server with the cache off (see Rulings).

| Question | Language code | A correct answer says |
|---|---|---|
| ash blossom vs abyss shark | es | Yes, Ash can negate Abyss Shark's search (same as English), written in Spanish |
| ash blossom vs abyss shark | de | Same ruling as English, written in German |
| ash blossom vs abyss shark | ja | Same ruling as English, written in Japanese |
| ash blossom vs abyss shark | ru | Same ruling as English, written in Russian |
| ash blossom vs abyss shark | zh | Same ruling as English, written in Simplified Chinese |
| ash blossom vs abyss shark | ko | Same ruling as English, written in Korean |
| ash blossom vs abyss shark | pt | Same ruling as English, written in Portuguese |
| ash blossom vs abyss shark | vi | Same ruling as English, written in Vietnamese |
| Can I Ash TTT? | fr | Same ruling as English, written in French |
| Can I Ash TTT? | it | Same ruling as English, written in Italian |
