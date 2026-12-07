// Answers to the four example questions on the home page. The other files in this folder
// translate these: section labels, card names and quoted card text stay in English.
const en = {
  pendulum: `RULING: To Pendulum Summon: 1) Place Pendulum Monsters in both Pendulum Zones (leftmost/rightmost Spell Zones) with scale numbers forming a valid range. 2) During your Main Phase, simultaneously Special Summon any number of monsters from your hand and/or face-up Extra Deck whose levels are BETWEEN the two scales. This can be done once per turn.

EXPLANATION:
1. **Scale Setup**: Either scale can go in either Pendulum Zone. You can summon Levels higher than the lower scale AND lower than the higher scale (e.g., scales 3 & 6 allow Levels 4-5).
2. **Summon Timing**: Declare Pendulum Summon during your Main Phase when no chain is in progress.
3. **Sources**: Can summon from hand and/or face-up Extra Deck (Pendulum Monsters on the field that would be sent to the GY go there instead).
4. **Zones**: Monsters from hand go to Main Monster Zones; monsters from the Extra Deck can only go to an Extra Monster Zone or a Main Monster Zone that a Link Monster points to.
5. **Response Window**: After declaring the summon, opponents can activate cards like "Solemn Judgment" to negate it before monsters hit the field.

KEY NOTES:
- Pendulum Summoning is a Special Summon action (doesn't start a chain)
- Scales stay in the Pendulum Zones as Spells after summoning
- You need at least one Level between the scales: 5 & 5 or 4 & 5 allow nothing
- "Pendulum Summon" ≠ activating a Pendulum Monster's effect - it's a game mechanic`,

  ash: `RULING: Called by the Grave can negate Ash Blossom's effect if activated in direct response to Ash's activation, but only after Ash has already been discarded as cost. Ash's effect will still be negated even though it was already activated.

EXPLANATION:
1. When an effect like **Pot of Desires** activates (Chain Link 1), the opponent can chain **Ash Blossom** (Chain Link 2), discarding itself as cost.
2. You can then chain **Called by the Grave** (Chain Link 3), targeting the Ash Blossom now in the GY.
3. The chain resolves backward:
   - **Called by** banishes Ash and negates its effects.
   - **Ash's effect** is now negated and does nothing.
   - The original effect (e.g., Pot of Desires) resolves normally.

KEY POINTS:
- Ash is *already in the GY* when Called by targets it (discarding is part of Ash's activation cost).
- Called by negates Ash's effect retroactively, even though it was activated earlier in the chain.
- If a copy of Ash is already in the GY, you can use Called by on it early. Until the end of the next turn, another copy of Ash can still be discarded to activate, but its effect is negated.

ERRATA NOTE: This interaction relies on the official ruling that Called by the Grave can negate effects that were already activated but not yet resolved, as long as the targeted monster is in the GY when Called by resolves.`,

  solemn: `RULING: Yes, Solemn Strike can be chained to negate the activation of a monster effect, provided it's activated in direct response to that effect's activation. You must pay 1500 LP.

EXPLANATION: Solemn Strike has two activation conditions:
1) When a monster(s) would be Special Summoned
2) When a monster effect is activated

As a Counter Trap (Spell Speed 3), it can be chained directly to the activation of any monster effect (including Quick Effects) that meets these criteria. When chained this way:
- Strike negates the monster effect's **activation** (not just the effect)
- Destroys the monster whose effect was activated
- Costs (like discarding) paid for the negated effect remain paid

Example Chain:
CL1: Opponent activates Traptrix Pudica's effect (targeting)
CL2: You pay 1500 LP and activate Solemn Strike
Resolution:
CL2: Strike resolves first, negating the activation and destroying Traptrix Pudica
CL1: Traptrix Pudica's effect is never applied

KEY NOTE: Strike cannot negate continuous monster effects that don't activate (e.g., Inspector Boarder's restriction), nor can it negate effects that are already resolving (it must respond to the activation itself).`,

  mirrorjade: `RULING: Yes, banishing counts. If Mirrorjade the Iceblade Dragon was Fusion Summoned, is in its owner's control, and the Traptrix Pudica effect is your opponent's, you can activate Mirrorjade's effect when it is banished. All monsters your opponent controls are then destroyed during the End Phase of that turn.

EXPLANATION: Mirrorjade's card text reads: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Banishing a card on the field makes it leave the field, so it does not need to be destroyed or sent to the GY.

KEY POINTS:
1. Any way of leaving the field counts, including banishment
2. It must be because of your opponent's card
3. Mirrorjade must have been Fusion Summoned and be in its owner's control
4. You activate when Mirrorjade leaves the field, and the destruction happens in that turn's End Phase`,
};

export type CannedAnswers = typeof en;
export default en;
