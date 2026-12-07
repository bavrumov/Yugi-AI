import type { CannedAnswers } from "./en";

const it: CannedAnswers = {
  pendulum: `RULING: Per Evocare tramite Pendulum: 1) Posiziona Mostri Pendulum in entrambe le Zone Pendulum (le Zone Magia all'estrema sinistra e all'estrema destra) con valori Scala che formino un intervallo valido. 2) Durante la tua Main Phase, Evoca Specialmente in contemporanea un qualsiasi numero di mostri dalla mano e/o scoperti nel tuo Extra Deck con Livelli COMPRESI TRA le due scale. Si può fare una volta per turno.

EXPLANATION:
1. **Disposizione delle scale**: ciascuna scala può stare in una qualsiasi delle due Zone Pendulum. Puoi evocare Livelli superiori alla scala più bassa E inferiori a quella più alta (es.: le scale 3 e 6 permettono i Livelli 4-5).
2. **Quando evocare**: dichiara l'Evocazione Pendulum durante la tua Main Phase, quando non c'è una Catena in corso.
3. **Da dove**: dalla mano e/o scoperti nell'Extra Deck (i Mostri Pendulum sul Terreno che verrebbero mandati al Cimitero vanno invece lì).
4. **Zone**: i mostri dalla mano vanno nelle Main Monster Zone; quelli dall'Extra Deck possono andare solo in una Extra Monster Zone o in una Main Monster Zone puntata da un Mostro Link.
5. **Finestra di risposta**: dopo la dichiarazione dell'evocazione, l'avversario può attivare carte come "Solemn Judgment" per annullarla prima che i mostri arrivino sul Terreno.

KEY NOTES:
- L'Evocazione Pendulum è un modo di Evocazione Speciale (non inizia una Catena)
- Dopo l'evocazione le scale restano nelle Zone Pendulum come Carte Magia
- Serve almeno un Livello tra le scale: 5 e 5 o 4 e 5 non permettono nulla
- "Evocare tramite Pendulum" ≠ attivare l'effetto di un Mostro Pendulum: è una meccanica di gioco`,

  ash: `RULING: Called by the Grave può annullare l'effetto di Ash Blossom se attivata in risposta diretta all'attivazione di Ash, ma solo dopo che Ash è già stata scartata come costo. L'effetto di Ash viene annullato anche se era già stato attivato.

EXPLANATION:
1. Quando si attiva un effetto come quello di **Pot of Desires** (Anello 1), l'avversario può concatenare **Ash Blossom** (Anello 2), scartandola come costo.
2. Puoi poi concatenare **Called by the Grave** (Anello 3), bersagliando la Ash Blossom ora nel Cimitero.
3. La Catena si risolve a ritroso:
   - **Called by** bandisce Ash e ne annulla gli effetti.
   - **L'effetto di Ash** è annullato e non fa nulla.
   - L'effetto originale (es.: Pot of Desires) si risolve normalmente.

KEY POINTS:
- Ash è *già nel Cimitero* quando Called by la bersaglia (scartarla fa parte del costo di attivazione di Ash).
- Called by annulla l'effetto di Ash retroattivamente, anche se è stato attivato prima nella Catena.
- Se una copia di Ash è già nel Cimitero, puoi usare Called by su di essa in anticipo. Fino alla fine del turno successivo, un'altra copia di Ash può ancora essere scartata per attivarsi, ma il suo effetto è annullato.

ERRATA NOTE: Questa interazione si basa sul ruling ufficiale secondo cui Called by the Grave può annullare effetti già attivati ma non ancora risolti, purché il mostro bersagliato sia nel Cimitero quando Called by si risolve.`,

  solemn: `RULING: Sì, Solemn Strike può essere concatenata per annullare l'attivazione dell'effetto di un mostro, purché sia attivata in risposta diretta a quell'attivazione. Devi pagare 1500 LP.

EXPLANATION: Solemn Strike ha due condizioni di attivazione:
1) Quando uno o più mostri starebbero per essere Evocati Specialmente
2) Quando viene attivato l'effetto di un mostro

Essendo una Trappola Contro (Spell Speed 3), può essere concatenata direttamente all'attivazione di qualsiasi effetto di mostro (inclusi gli Effetti Rapidi) che soddisfi questi criteri. Concatenata così:
- Strike annulla l'**attivazione** dell'effetto del mostro (non solo l'effetto)
- Distrugge il mostro il cui effetto è stato attivato
- I costi pagati per l'effetto annullato (come scartare) restano pagati

Esempio di Catena:
CL1: l'avversario attiva l'effetto di Traptrix Pudica (che bersaglia)
CL2: paghi 1500 LP e attivi Solemn Strike
Risoluzione:
CL2: Strike si risolve per prima, annulla l'attivazione e distrugge Traptrix Pudica
CL1: l'effetto di Traptrix Pudica non viene mai applicato

KEY NOTE: Strike non può annullare effetti continui di mostri che non si attivano (es.: la restrizione di Inspector Boarder), né effetti che si stanno già risolvendo (deve rispondere all'attivazione stessa).`,

  mirrorjade: `RULING: Sì, il bando conta. Se Mirrorjade the Iceblade Dragon è stato Evocato tramite Fusione, è sotto il controllo del suo proprietario e l'effetto di Traptrix Pudica è del tuo avversario, puoi attivare l'effetto di Mirrorjade quando viene bandito. Tutti i mostri controllati dall'avversario vengono poi distrutti durante la End Phase di quel turno.

EXPLANATION: Il testo di Mirrorjade recita: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Bandire una carta sul Terreno le fa lasciare il Terreno, quindi non deve essere distrutta né mandata al Cimitero.

KEY POINTS:
1. Conta qualsiasi modo di lasciare il Terreno, bando incluso
2. Deve avvenire a causa di una carta dell'avversario
3. Mirrorjade deve essere stato Evocato tramite Fusione ed essere sotto il controllo del suo proprietario
4. Lo attivi quando Mirrorjade lascia il Terreno, e la distruzione avviene nella End Phase di quel turno`,
};

export default it;
