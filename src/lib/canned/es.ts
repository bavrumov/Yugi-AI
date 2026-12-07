import type { CannedAnswers } from "./en";

const es: CannedAnswers = {
  pendulum: `RULING: Para Invocar por Péndulo: 1) Coloca Monstruos de Péndulo en ambas Zonas de Péndulo (las Zonas de Magia de los extremos izquierdo y derecho) con escalas que formen un rango válido. 2) Durante tu Main Phase, Invoca de Modo Especial a la vez cualquier cantidad de monstruos de tu mano y/o boca arriba en tu Extra Deck cuyos Niveles estén ENTRE las dos escalas. Puede hacerse una vez por turno.

EXPLANATION:
1. **Colocar las escalas**: cualquiera de las dos escalas puede ir en cualquiera de las Zonas de Péndulo. Puedes invocar Niveles mayores que la escala menor Y menores que la escala mayor (p. ej., las escalas 3 y 6 permiten Niveles 4-5).
2. **Momento de la invocación**: declara la Invocación por Péndulo durante tu Main Phase cuando no haya una cadena en curso.
3. **Desde dónde**: desde la mano y/o boca arriba en el Extra Deck (los Monstruos de Péndulo del campo que serían mandados al Cementerio van allí en su lugar).
4. **Zonas**: los monstruos de la mano van a las Main Monster Zones; los del Extra Deck solo pueden ir a una Extra Monster Zone o a una Main Monster Zone a la que apunte un Monstruo de Enlace.
5. **Ventana de respuesta**: tras declarar la invocación, el adversario puede activar cartas como "Solemn Judgment" para negarla antes de que los monstruos lleguen al campo.

KEY NOTES:
- La Invocación por Péndulo es una forma de Invocación Especial (no inicia una cadena)
- Tras la invocación, las escalas permanecen en las Zonas de Péndulo como Cartas Mágicas
- Necesitas al menos un Nivel entre las escalas: 5 y 5 o 4 y 5 no permiten nada
- "Invocar por Péndulo" ≠ activar el efecto de un Monstruo de Péndulo: es una mecánica del juego`,

  ash: `RULING: Called by the Grave puede negar el efecto de Ash Blossom si se activa en respuesta directa a la activación de Ash, aunque solo después de que Ash ya haya sido descartada como coste. El efecto de Ash se niega igualmente, aunque ya se hubiera activado.

EXPLANATION:
1. Cuando se activa un efecto como el de **Pot of Desires** (Eslabón 1), el adversario puede encadenar **Ash Blossom** (Eslabón 2), descartándola como coste.
2. Luego puedes encadenar **Called by the Grave** (Eslabón 3), seleccionando la Ash Blossom que ahora está en el Cementerio.
3. La cadena se resuelve en orden inverso:
   - **Called by** destierra a Ash y niega sus efectos.
   - **El efecto de Ash** queda negado y no hace nada.
   - El efecto original (p. ej., Pot of Desires) se resuelve con normalidad.

KEY POINTS:
- Ash *ya está en el Cementerio* cuando Called by la selecciona (descartarla es parte del coste de activación de Ash).
- Called by niega el efecto de Ash de forma retroactiva, aunque se activara antes en la cadena.
- Si ya hay una copia de Ash en el Cementerio, puedes usar Called by sobre ella por adelantado. Hasta el final del siguiente turno, otra copia de Ash aún puede descartarse para activarse, pero su efecto queda negado.

ERRATA NOTE: Esta interacción se basa en el ruling oficial de que Called by the Grave puede negar efectos ya activados pero aún no resueltos, siempre que el monstruo seleccionado esté en el Cementerio cuando Called by se resuelva.`,

  solemn: `RULING: Sí, Solemn Strike puede encadenarse para negar la activación del efecto de un monstruo, siempre que se active en respuesta directa a esa activación. Debes pagar 1500 LP.

EXPLANATION: Solemn Strike tiene dos condiciones de activación:
1) Cuando un monstruo o monstruos fueran a ser Invocados de Modo Especial
2) Cuando se activa un efecto de monstruo

Como Trampa de Contraefecto (Spell Speed 3), puede encadenarse directamente a la activación de cualquier efecto de monstruo (incluidos los Efectos Rápidos) que cumpla estos criterios. Al encadenarla así:
- Strike niega la **activación** del efecto de monstruo (no solo el efecto)
- Destruye el monstruo cuyo efecto se activó
- Los costes pagados por el efecto negado (como descartar) no se recuperan

Ejemplo de cadena:
CL1: el adversario activa el efecto de Traptrix Pudica (que selecciona)
CL2: pagas 1500 LP y activas Solemn Strike
Resolución:
CL2: Strike se resuelve primero, niega la activación y destruye a Traptrix Pudica
CL1: el efecto de Traptrix Pudica nunca se aplica

KEY NOTE: Strike no puede negar efectos continuos de monstruos que no se activan (p. ej., la restricción de Inspector Boarder), ni efectos que ya se estén resolviendo (debe responder a la propia activación).`,

  mirrorjade: `RULING: Sí, el destierro cuenta. Si Mirrorjade the Iceblade Dragon fue Invocado por Fusión, está bajo el control de su propietario y el efecto de Traptrix Pudica es de tu adversario, puedes activar el efecto de Mirrorjade cuando es desterrado. Entonces todos los monstruos que controle tu adversario son destruidos durante la End Phase de ese turno.

EXPLANATION: El texto de Mirrorjade dice: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Desterrar una carta del campo hace que abandone el campo, así que no necesita ser destruida ni mandada al Cementerio.

KEY POINTS:
1. Cuenta cualquier forma de abandonar el campo, incluido el destierro
2. Debe ser a causa de una carta de tu adversario
3. Mirrorjade debe haber sido Invocado por Fusión y estar bajo el control de su propietario
4. Lo activas cuando Mirrorjade abandona el campo, y la destrucción ocurre en la End Phase de ese turno`,
};

export default es;
