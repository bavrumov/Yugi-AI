import type { CannedAnswers } from "./en";

const de: CannedAnswers = {
  pendulum: `RULING: So führst du eine Pendelbeschwörung durch: 1) Lege Pendelmonster in beide Pendelzonen (die äußerste linke und rechte Zauberkartenzone), deren Bereiche eine gültige Spanne bilden. 2) Beschwöre in deiner Main Phase gleichzeitig beliebig viele Monster aus deiner Hand und/oder offen aus deinem Extra Deck als Spezialbeschwörung, deren Stufen ZWISCHEN den beiden Bereichen liegen. Das geht einmal pro Spielzug.

EXPLANATION:
1. **Bereiche festlegen**: Jeder der beiden Bereiche kann in jeder der Pendelzonen liegen. Du kannst Stufen beschwören, die höher als der niedrigere Bereich UND niedriger als der höhere sind (z. B. erlauben die Bereiche 3 und 6 die Stufen 4-5).
2. **Zeitpunkt**: Sage die Pendelbeschwörung in deiner Main Phase an, wenn gerade keine Kette läuft.
3. **Woher**: Aus der Hand und/oder offen aus dem Extra Deck (Pendelmonster auf dem Spielfeld, die auf den Friedhof gelegt würden, kommen stattdessen dorthin).
4. **Zonen**: Monster aus der Hand kommen in die Main Monster Zones; Monster aus dem Extra Deck dürfen nur in eine Extra Monster Zone oder in eine Main Monster Zone, auf die ein Linkmonster zeigt.
5. **Reaktionsfenster**: Nach der Ansage kann der Gegner Karten wie "Solemn Judgment" aktivieren, um die Beschwörung zu annullieren, bevor die Monster aufs Spielfeld kommen.

KEY NOTES:
- Die Pendelbeschwörung ist eine Art der Spezialbeschwörung (sie startet keine Kette)
- Die Bereichskarten bleiben nach der Beschwörung als Zauberkarten in den Pendelzonen
- Zwischen den Bereichen muss mindestens eine Stufe liegen: 5 und 5 oder 4 und 5 erlauben nichts
- „Pendelbeschwörung“ ≠ den Effekt eines Pendelmonsters aktivieren: Es ist eine Spielmechanik`,

  ash: `RULING: Called by the Grave kann den Effekt von Ash Blossom annullieren, wenn sie direkt als Antwort auf die Aktivierung von Ash aktiviert wird, allerdings erst, nachdem Ash bereits als Kosten abgeworfen wurde. Der Effekt von Ash wird trotzdem annulliert, obwohl er schon aktiviert wurde.

EXPLANATION:
1. Wird ein Effekt wie **Pot of Desires** aktiviert (Kettenglied 1), kann der Gegner **Ash Blossom** anketten (Kettenglied 2) und sie dafür als Kosten abwerfen.
2. Du kannst dann **Called by the Grave** anketten (Kettenglied 3) und die Ash Blossom auf dem Friedhof als Ziel wählen.
3. Die Kette wird rückwärts abgehandelt:
   - **Called by** verbannt Ash und annulliert ihre Effekte.
   - **Der Effekt von Ash** ist annulliert und bewirkt nichts.
   - Der ursprüngliche Effekt (z. B. Pot of Desires) wird normal abgehandelt.

KEY POINTS:
- Ash ist *bereits auf dem Friedhof*, wenn Called by sie als Ziel wählt (das Abwerfen gehört zu den Aktivierungskosten von Ash).
- Called by annulliert den Effekt von Ash rückwirkend, obwohl er früher in der Kette aktiviert wurde.
- Liegt schon ein Exemplar von Ash auf dem Friedhof, kannst du Called by im Voraus darauf nutzen. Bis zum Ende des nächsten Spielzugs kann ein weiteres Exemplar von Ash noch abgeworfen und aktiviert werden, sein Effekt wird aber annulliert.

ERRATA NOTE: Diese Interaktion beruht auf dem offiziellen Ruling, dass Called by the Grave bereits aktivierte, aber noch nicht abgehandelte Effekte annullieren kann, solange das gewählte Monster beim Auflösen von Called by auf dem Friedhof ist.`,

  solemn: `RULING: Ja, Solemn Strike kann angekettet werden, um die Aktivierung eines Monstereffekts zu annullieren, sofern sie direkt als Antwort auf diese Aktivierung aktiviert wird. Du musst 1500 LP bezahlen.

EXPLANATION: Solemn Strike hat zwei Aktivierungsbedingungen:
1) Wenn ein oder mehrere Monster als Spezialbeschwörung beschworen würden
2) Wenn ein Monstereffekt aktiviert wird

Als Konterfalle (Spell Speed 3) kann sie direkt an die Aktivierung jedes Monstereffekts (auch von Schnelleffekten) angekettet werden, der diese Kriterien erfüllt. Dabei gilt:
- Strike annulliert die **Aktivierung** des Monstereffekts (nicht nur den Effekt)
- Zerstört das Monster, dessen Effekt aktiviert wurde
- Für den annullierten Effekt bezahlte Kosten (z. B. Abwerfen) bleiben bezahlt

Beispielkette:
CL1: Der Gegner aktiviert den Effekt von Traptrix Pudica (mit Ziel)
CL2: Du bezahlst 1500 LP und aktivierst Solemn Strike
Abhandlung:
CL2: Strike wird zuerst abgehandelt, annulliert die Aktivierung und zerstört Traptrix Pudica
CL1: Der Effekt von Traptrix Pudica wird nie angewendet

KEY NOTE: Strike kann weder dauerhafte Monstereffekte annullieren, die nicht aktiviert werden (z. B. die Einschränkung durch Inspector Boarder), noch Effekte, die bereits abgehandelt werden (sie muss auf die Aktivierung selbst reagieren).`,

  mirrorjade: `RULING: Ja, Verbannen zählt. Wurde Mirrorjade the Iceblade Dragon als Fusionsbeschwörung beschworen, ist er unter der Kontrolle seines Besitzers und stammt der Effekt von Traptrix Pudica vom Gegner, kannst du den Effekt von Mirrorjade aktivieren, wenn er verbannt wird. Dann werden während der End Phase dieses Spielzugs alle Monster zerstört, die dein Gegner kontrolliert.

EXPLANATION: Der Kartentext von Mirrorjade lautet: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Wird eine Karte vom Spielfeld verbannt, verlässt sie das Spielfeld, sie muss also weder zerstört noch auf den Friedhof gelegt werden.

KEY POINTS:
1. Jede Art, das Spielfeld zu verlassen, zählt, auch das Verbannen
2. Es muss durch eine Karte des Gegners geschehen
3. Mirrorjade muss als Fusionsbeschwörung beschworen worden und unter der Kontrolle seines Besitzers sein
4. Du aktivierst, wenn Mirrorjade das Spielfeld verlässt, und die Zerstörung erfolgt in der End Phase dieses Spielzugs`,
};

export default de;
