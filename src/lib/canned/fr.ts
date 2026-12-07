import type { CannedAnswers } from "./en";

const fr: CannedAnswers = {
  pendulum: `RULING: Pour réaliser une Invocation Pendule : 1) Placez des Monstres Pendule dans les deux Zones Pendule (les Zones Magie les plus à gauche et à droite) avec des échelles formant un intervalle valide. 2) Pendant votre Main Phase, Invoquez Spécialement en même temps autant de monstres que vous voulez depuis votre main et/ou face recto dans votre Extra Deck dont le Niveau est ENTRE les deux échelles. C'est possible une fois par tour.

EXPLANATION:
1. **Placement des échelles** : chacune des deux échelles peut aller dans n'importe quelle Zone Pendule. Vous pouvez invoquer des Niveaux supérieurs à la plus petite échelle ET inférieurs à la plus grande (ex. : les échelles 3 et 6 permettent les Niveaux 4-5).
2. **Moment de l'invocation** : déclarez l'Invocation Pendule pendant votre Main Phase, quand aucune Chaîne n'est en cours.
3. **Provenance** : depuis la main et/ou face recto dans l'Extra Deck (les Monstres Pendule sur le Terrain qui devraient être envoyés au Cimetière y vont à la place).
4. **Zones** : les monstres de la main vont dans les Main Monster Zones ; ceux de l'Extra Deck ne peuvent aller que dans une Extra Monster Zone ou une Main Monster Zone pointée par un Monstre Lien.
5. **Fenêtre de réponse** : après l'annonce de l'invocation, l'adversaire peut activer des cartes comme "Solemn Judgment" pour l'annuler avant que les monstres n'arrivent sur le Terrain.

KEY NOTES:
- L'Invocation Pendule est une forme d'Invocation Spéciale (elle ne démarre pas de Chaîne)
- Après l'invocation, les échelles restent dans les Zones Pendule en tant que Cartes Magie
- Il faut au moins un Niveau entre les échelles : 5 et 5 ou 4 et 5 ne permettent rien
- « Invocation Pendule » ≠ activer l'effet d'un Monstre Pendule : c'est une mécanique de jeu`,

  ash: `RULING: Called by the Grave peut annuler l'effet d'Ash Blossom si elle est activée en réponse directe à l'activation d'Ash, mais seulement après qu'Ash a déjà été défaussée comme coût. L'effet d'Ash est annulé même s'il avait déjà été activé.

EXPLANATION:
1. Quand un effet comme **Pot of Desires** est activé (Maillon 1), l'adversaire peut chaîner **Ash Blossom** (Maillon 2) en la défaussant comme coût.
2. Vous pouvez ensuite chaîner **Called by the Grave** (Maillon 3) en ciblant l'Ash Blossom désormais au Cimetière.
3. La Chaîne se résout à l'envers :
   - **Called by** bannit Ash et annule ses effets.
   - **L'effet d'Ash** est annulé et ne fait rien.
   - L'effet d'origine (ex. : Pot of Desires) se résout normalement.

KEY POINTS:
- Ash est *déjà au Cimetière* quand Called by la cible (la défausse fait partie du coût d'activation d'Ash).
- Called by annule l'effet d'Ash rétroactivement, même s'il a été activé plus tôt dans la Chaîne.
- Si un exemplaire d'Ash est déjà au Cimetière, vous pouvez utiliser Called by dessus à l'avance. Jusqu'à la fin du prochain tour, un autre exemplaire d'Ash peut encore être défaussé pour s'activer, mais son effet est annulé.

ERRATA NOTE: Cette interaction repose sur le ruling officiel selon lequel Called by the Grave peut annuler des effets déjà activés mais pas encore résolus, tant que le monstre ciblé est au Cimetière quand Called by se résout.`,

  solemn: `RULING: Oui, Solemn Strike peut être chaînée pour annuler l'activation d'un effet de monstre, à condition de l'activer en réponse directe à cette activation. Vous devez payer 1500 LP.

EXPLANATION: Solemn Strike a deux conditions d'activation :
1) Quand un ou plusieurs monstres devraient être Invoqués Spécialement
2) Quand un effet de monstre est activé

En tant que Piège Contre (Spell Speed 3), elle peut être chaînée directement à l'activation de tout effet de monstre (y compris les Effets Rapides) qui remplit ces critères. Dans ce cas :
- Strike annule l'**activation** de l'effet du monstre (pas seulement l'effet)
- Détruit le monstre dont l'effet a été activé
- Les coûts payés pour l'effet annulé (comme une défausse) restent payés

Exemple de Chaîne :
CL1 : l'adversaire active l'effet de Traptrix Pudica (qui cible)
CL2 : vous payez 1500 LP et activez Solemn Strike
Résolution :
CL2 : Strike se résout en premier, annule l'activation et détruit Traptrix Pudica
CL1 : l'effet de Traptrix Pudica n'est jamais appliqué

KEY NOTE: Strike ne peut pas annuler les effets continus de monstres qui ne s'activent pas (ex. : la restriction d'Inspector Boarder), ni les effets déjà en cours de résolution (elle doit répondre à l'activation elle-même).`,

  mirrorjade: `RULING: Oui, le bannissement compte. Si Mirrorjade the Iceblade Dragon a été Invoqué par Fusion, est sous le contrôle de son propriétaire et que l'effet de Traptrix Pudica est celui de votre adversaire, vous pouvez activer l'effet de Mirrorjade quand il est banni. Tous les monstres contrôlés par l'adversaire sont alors détruits durant l'End Phase de ce tour.

EXPLANATION: Le texte de Mirrorjade indique : "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Bannir une carte sur le Terrain lui fait quitter le Terrain, elle n'a donc pas besoin d'être détruite ni envoyée au Cimetière.

KEY POINTS:
1. Toute façon de quitter le Terrain compte, y compris le bannissement
2. Cela doit être à cause d'une carte de votre adversaire
3. Mirrorjade doit avoir été Invoqué par Fusion et être sous le contrôle de son propriétaire
4. Vous activez quand Mirrorjade quitte le Terrain, et la destruction a lieu durant l'End Phase de ce tour`,
};

export default fr;
