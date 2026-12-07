import type { CannedAnswers } from "./en";

const pt: CannedAnswers = {
  pendulum: `RULING: Para fazer uma Invocação-Pêndulo: 1) Coloque Monstros Pêndulo nas duas Zonas de Pêndulo (as Zonas de Magia das pontas esquerda e direita) com escalas que formem um intervalo válido. 2) Durante a sua Main Phase, Invoque por Invocação-Especial, ao mesmo tempo, qualquer número de monstros da sua mão e/ou virados para cima no seu Extra Deck cujos Níveis estejam ENTRE as duas escalas. Isso pode ser feito uma vez por turno.

EXPLANATION:
1. **Posicionando as escalas**: qualquer uma das escalas pode ficar em qualquer Zona de Pêndulo. Você pode invocar Níveis maiores que a menor escala E menores que a maior (ex.: escalas 3 e 6 permitem Níveis 4-5).
2. **Momento da invocação**: declare a Invocação-Pêndulo durante a sua Main Phase, quando não houver corrente em andamento.
3. **De onde**: da mão e/ou virados para cima no Extra Deck (Monstros Pêndulo no campo que seriam enviados ao Cemitério vão para lá em vez disso).
4. **Zonas**: monstros da mão vão para as Main Monster Zones; monstros do Extra Deck só podem ir para uma Extra Monster Zone ou para uma Main Monster Zone apontada por um Monstro Link.
5. **Janela de resposta**: depois de declarar a invocação, o oponente pode ativar cards como "Solemn Judgment" para negá-la antes que os monstros cheguem ao campo.

KEY NOTES:
- A Invocação-Pêndulo é uma forma de Invocação-Especial (não inicia uma corrente)
- Depois da invocação, as escalas permanecem nas Zonas de Pêndulo como Magias
- É preciso haver pelo menos um Nível entre as escalas: 5 e 5 ou 4 e 5 não permitem nada
- "Invocar por Pêndulo" ≠ ativar o efeito de um Monstro Pêndulo: é uma mecânica do jogo`,

  ash: `RULING: Called by the Grave pode negar o efeito de Ash Blossom se for ativada em resposta direta à ativação de Ash, mas somente depois que Ash já tiver sido descartada como custo. O efeito de Ash é negado mesmo já tendo sido ativado.

EXPLANATION:
1. Quando um efeito como o de **Pot of Desires** é ativado (Elo 1), o oponente pode encadear **Ash Blossom** (Elo 2), descartando-a como custo.
2. Você pode então encadear **Called by the Grave** (Elo 3), escolhendo como alvo a Ash Blossom que agora está no Cemitério.
3. A corrente resolve de trás para frente:
   - **Called by** bane Ash e nega os efeitos dela.
   - **O efeito de Ash** fica negado e não faz nada.
   - O efeito original (ex.: Pot of Desires) resolve normalmente.

KEY POINTS:
- Ash *já está no Cemitério* quando Called by a escolhe como alvo (descartá-la faz parte do custo de ativação de Ash).
- Called by nega o efeito de Ash retroativamente, mesmo ele tendo sido ativado antes na corrente.
- Se uma cópia de Ash já estiver no Cemitério, você pode usar Called by nela antecipadamente. Até o final do próximo turno, outra cópia de Ash ainda pode ser descartada para ativar, mas o efeito dela é negado.

ERRATA NOTE: Essa interação se baseia no ruling oficial de que Called by the Grave pode negar efeitos já ativados mas ainda não resolvidos, desde que o monstro escolhido como alvo esteja no Cemitério quando Called by resolver.`,

  solemn: `RULING: Sim, Solemn Strike pode ser encadeada para negar a ativação do efeito de um monstro, desde que seja ativada em resposta direta a essa ativação. Você deve pagar 1500 LP.

EXPLANATION: Solemn Strike tem duas condições de ativação:
1) Quando um ou mais monstros seriam Invocados por Invocação-Especial
2) Quando um efeito de monstro é ativado

Como Armadilha de Resposta (Spell Speed 3), ela pode ser encadeada diretamente à ativação de qualquer efeito de monstro (incluindo Efeitos Rápidos) que atenda a esses critérios. Quando encadeada assim:
- Strike nega a **ativação** do efeito do monstro (não apenas o efeito)
- Destrói o monstro cujo efeito foi ativado
- Os custos pagos pelo efeito negado (como descartar) continuam pagos

Exemplo de corrente:
CL1: o oponente ativa o efeito de Traptrix Pudica (com alvo)
CL2: você paga 1500 LP e ativa Solemn Strike
Resolução:
CL2: Strike resolve primeiro, nega a ativação e destrói Traptrix Pudica
CL1: o efeito de Traptrix Pudica nunca é aplicado

KEY NOTE: Strike não pode negar efeitos contínuos de monstros que não são ativados (ex.: a restrição de Inspector Boarder), nem efeitos que já estejam resolvendo (é preciso responder à própria ativação).`,

  mirrorjade: `RULING: Sim, o banimento conta. Se Mirrorjade the Iceblade Dragon foi Invocado por Invocação-Fusão, está no controle do dono e o efeito de Traptrix Pudica é do seu oponente, você pode ativar o efeito de Mirrorjade quando ele for banido. Então todos os monstros que o oponente controla são destruídos durante a End Phase daquele turno.

EXPLANATION: O texto de Mirrorjade diz: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Banir um card no campo faz com que ele deixe o campo, então não precisa ser destruído nem enviado ao Cemitério.

KEY POINTS:
1. Qualquer forma de deixar o campo conta, inclusive o banimento
2. Precisa ser por causa de um card do oponente
3. Mirrorjade precisa ter sido Invocado por Invocação-Fusão e estar no controle do dono
4. Você ativa quando Mirrorjade deixa o campo, e a destruição acontece na End Phase daquele turno`,
};

export default pt;
