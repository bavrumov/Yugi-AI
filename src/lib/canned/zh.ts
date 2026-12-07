import type { CannedAnswers } from "./en";

const zh: CannedAnswers = {
  pendulum: `RULING: 进行灵摆召唤的步骤：1) 在两个灵摆区域（魔法区域最左和最右）放置灵摆怪兽，使它们的刻度形成有效范围。2) 在你的主要阶段，从手卡和/或额外卡组的表侧表示怪兽中，把任意数量、等级处于两个刻度「之间」的怪兽同时特殊召唤。每回合可以进行一次。

EXPLANATION:
1. **刻度设置**：两个刻度放在哪一侧灵摆区域都可以。可以召唤等级高于较低刻度并且低于较高刻度的怪兽（例如刻度3和6可以召唤等级4～5）。
2. **召唤时机**：在你的主要阶段、没有连锁进行中时宣言灵摆召唤。
3. **召唤来源**：可以从手卡和/或额外卡组的表侧表示怪兽中召唤（场上的灵摆怪兽原本要送去墓地时，会改为表侧加入额外卡组）。
4. **区域**：从手卡召唤的怪兽放到主要怪兽区域；从额外卡组召唤的怪兽只能放到额外怪兽区域，或连接怪兽的连接端所指向的主要怪兽区域。
5. **响应时机**：宣言召唤后，在怪兽出场前，对手可以发动 "Solemn Judgment" 等卡把召唤无效。

KEY NOTES:
- 灵摆召唤是一种特殊召唤的方式，不会开始连锁
- 召唤后，刻度卡仍作为魔法卡留在灵摆区域
- 两个刻度之间至少要有一个等级：5和5、4和5什么都召唤不了
- 「灵摆召唤」≠ 发动灵摆怪兽的效果，它是游戏规则机制`,

  ash: `RULING: 直接连锁 Ash Blossom 的发动来发动 Called by the Grave，可以把它的效果无效，但此时 Ash 已经作为代价被丢弃。即使 Ash 的效果已经发动，仍然会被无效。

EXPLANATION:
1. 当 **Pot of Desires** 这样的效果发动时（连锁1），对手可以丢弃 **Ash Blossom** 作为代价进行连锁（连锁2）。
2. 然后你可以以现在位于墓地的 Ash Blossom 为对象，连锁发动 **Called by the Grave**（连锁3）。
3. 连锁按逆序处理：
   - **Called by** 把 Ash 除外，并将其效果无效。
   - **Ash 的效果**已被无效，什么也不发生。
   - 原本的效果（如 Pot of Desires）正常处理。

KEY POINTS:
- Called by 取对象时，Ash *已经在墓地*（丢弃是 Ash 的发动代价）。
- 即使 Ash 在连锁中更早发动，Called by 也能追溯性地把它的效果无效。
- 如果墓地已经有一张 Ash，可以提前对它使用 Called by。直到下个回合结束时，另一张 Ash 仍可丢弃发动，但效果会被无效。

ERRATA NOTE: 这一互动依据官方裁定：只要作为对象的怪兽在 Called by the Grave 处理时位于墓地，它就能把已经发动但尚未处理的效果无效。`,

  solemn: `RULING: 可以。只要直接连锁怪兽效果的发动，Solemn Strike 就能把该发动无效。需要支付1500基本分。

EXPLANATION: Solemn Strike 有两个发动条件：
1) 怪兽要被特殊召唤之际
2) 怪兽效果发动时

作为反击陷阱（咒文速度3），它可以直接连锁任何符合条件的怪兽效果发动（包括快速效果）。这样连锁时：
- Strike 无效的是怪兽效果的**发动**（不只是效果）
- 破坏发动效果的怪兽
- 为被无效的效果支付的代价（如丢弃手卡）不会返还

连锁示例：
CL1: 对手发动 Traptrix Pudica 的效果（取对象）
CL2: 你支付1500基本分，发动 Solemn Strike
处理：
CL2: Strike 先处理，把发动无效并破坏 Traptrix Pudica
CL1: Traptrix Pudica 的效果不会适用

KEY NOTE: Strike 无法无效不需要发动的怪兽永续效果（例如 Inspector Boarder 的限制），也无法无效已经在处理中的效果（必须对发动本身进行响应）。`,

  mirrorjade: `RULING: 会，除外也算。如果 Mirrorjade the Iceblade Dragon 是融合召唤的、由原本持有者控制，并且 Traptrix Pudica 的效果是对手的，那么它被除外时你可以发动 Mirrorjade 的效果。之后在该回合的结束阶段，对手控制的怪兽全部破坏。

EXPLANATION: Mirrorjade 的卡片文本为："If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." 场上的卡被除外就是离开了场上，因此不需要被破坏或送去墓地。

KEY POINTS:
1. 任何离场方式都算，包括除外
2. 必须是因对手的卡而离场
3. Mirrorjade 必须是融合召唤的，并且由原本持有者控制
4. Mirrorjade 离场时发动，破坏在该回合的结束阶段进行`,
};

export default zh;
