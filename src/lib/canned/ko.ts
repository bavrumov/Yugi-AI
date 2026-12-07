import type { CannedAnswers } from "./en";

const ko: CannedAnswers = {
  pendulum: `RULING: 펜듈럼 소환 방법: 1) 양쪽 펜듈럼 존(마법 존의 맨 왼쪽과 맨 오른쪽)에 유효한 범위가 만들어지는 스케일의 펜듈럼 몬스터를 놓습니다. 2) 자신의 메인 페이즈에, 패 및/또는 엑스트라 덱의 앞면 표시 몬스터 중 레벨이 두 스케일 "사이"인 몬스터를 원하는 수만큼 동시에 특수 소환합니다. 1턴에 1번 할 수 있습니다.

EXPLANATION:
1. **스케일 배치**: 어느 스케일을 어느 펜듈럼 존에 놓아도 됩니다. 낮은 쪽 스케일보다 높고 높은 쪽 스케일보다 낮은 레벨을 소환할 수 있습니다(예: 스케일 3과 6이면 레벨 4~5).
2. **소환 타이밍**: 자신의 메인 페이즈에 진행 중인 체인이 없을 때 펜듈럼 소환을 선언합니다.
3. **소환 위치**: 패 및/또는 엑스트라 덱의 앞면 표시에서 소환할 수 있습니다(필드의 펜듈럼 몬스터가 묘지로 보내질 경우, 대신 그곳으로 갑니다).
4. **존**: 패의 몬스터는 메인 몬스터 존에 놓습니다. 엑스트라 덱의 몬스터는 엑스트라 몬스터 존이나 링크 몬스터의 링크 마커가 가리키는 메인 몬스터 존에만 놓을 수 있습니다.
5. **대응 타이밍**: 소환 선언 후, 몬스터가 필드에 나오기 전에 상대는 "Solemn Judgment" 같은 카드를 발동해 소환을 무효로 할 수 있습니다.

KEY NOTES:
- 펜듈럼 소환은 특수 소환 방법의 하나이며 체인을 만들지 않습니다
- 소환 후에도 스케일은 마법 카드 취급으로 펜듈럼 존에 남습니다
- 스케일 사이에 최소 하나의 레벨이 있어야 합니다. 5와 5, 4와 5로는 아무것도 소환할 수 없습니다
- "펜듈럼 소환" ≠ 펜듈럼 몬스터의 효과 발동. 이는 게임 규칙상의 방식입니다`,

  ash: `RULING: Called by the Grave는 Ash Blossom의 발동에 직접 체인해서 발동하면 그 효과를 무효로 할 수 있지만, 이는 Ash가 이미 코스트로 버려진 뒤입니다. Ash의 효과는 이미 발동했더라도 무효가 됩니다.

EXPLANATION:
1. **Pot of Desires** 같은 효과가 발동하면(체인 1), 상대는 **Ash Blossom**을 코스트로 버리고 체인할 수 있습니다(체인 2).
2. 그다음 당신은 묘지에 있는 Ash Blossom을 대상으로 **Called by the Grave**를 체인할 수 있습니다(체인 3).
3. 체인은 역순으로 처리됩니다:
   - **Called by**가 Ash를 제외하고 그 효과를 무효로 합니다.
   - **Ash의 효과**는 무효가 되어 아무 일도 일어나지 않습니다.
   - 원래 효과(예: Pot of Desires)는 정상적으로 처리됩니다.

KEY POINTS:
- Called by가 대상으로 할 때 Ash는 *이미 묘지에 있습니다*(버리는 것이 Ash의 발동 코스트입니다).
- 체인에서 먼저 발동했더라도 Called by는 Ash의 효과를 소급해서 무효로 합니다.
- 묘지에 이미 Ash가 있다면 미리 Called by를 사용할 수 있습니다. 다음 턴 종료 시까지 다른 Ash를 버리고 발동할 수는 있지만, 그 효과는 무효가 됩니다.

ERRATA NOTE: 이 상호작용은, 대상 몬스터가 Called by the Grave의 효과 처리 시 묘지에 있다면 이미 발동했지만 아직 처리되지 않은 효과도 무효로 할 수 있다는 공식 재정에 근거합니다.`,

  solemn: `RULING: 네. 몬스터 효과의 발동에 직접 체인하면 Solemn Strike로 그 발동을 무효로 할 수 있습니다. 1500 LP를 지불해야 합니다.

EXPLANATION: Solemn Strike의 발동 조건은 두 가지입니다:
1) 몬스터가 특수 소환될 때
2) 몬스터 효과가 발동했을 때

카운터 함정(스펠 스피드 3)이므로, 조건에 맞는 몬스터 효과(퀵 효과 포함)의 발동에 직접 체인할 수 있습니다. 이렇게 체인하면:
- Strike는 몬스터 효과의 **발동**을 무효로 합니다(효과만이 아닙니다)
- 효과를 발동한 몬스터를 파괴합니다
- 무효가 된 효과를 위해 지불한 코스트(패를 버리는 것 등)는 돌아오지 않습니다

체인 예시:
CL1: 상대가 Traptrix Pudica의 효과(대상 지정)를 발동
CL2: 당신이 1500 LP를 지불하고 Solemn Strike를 발동
처리:
CL2: Strike가 먼저 처리되어 발동을 무효로 하고 Traptrix Pudica를 파괴
CL1: Traptrix Pudica의 효과는 적용되지 않음

KEY NOTE: Strike는 발동하지 않는 몬스터의 지속 효과(예: Inspector Boarder의 제약)는 무효로 할 수 없고, 이미 처리 중인 효과도 무효로 할 수 없습니다(발동 자체에 대응해야 합니다).`,

  mirrorjade: `RULING: 네, 제외도 해당됩니다. Mirrorjade the Iceblade Dragon이 융합 소환되었고, 원래 주인이 컨트롤하고 있으며, Traptrix Pudica의 효과가 상대의 것이라면, 제외될 때 Mirrorjade의 효과를 발동할 수 있습니다. 그러면 그 턴의 엔드 페이즈에 상대 필드의 몬스터가 모두 파괴됩니다.

EXPLANATION: Mirrorjade의 카드 텍스트는 다음과 같습니다: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." 필드의 카드가 제외되면 필드를 벗어난 것이므로, 파괴되거나 묘지로 보내질 필요는 없습니다.

KEY POINTS:
1. 제외를 포함해 어떤 방식으로 필드를 벗어나도 해당됩니다
2. 상대의 카드 때문이어야 합니다
3. Mirrorjade는 융합 소환되었고 원래 주인이 컨트롤하고 있어야 합니다
4. Mirrorjade가 필드를 벗어날 때 발동하며, 파괴는 그 턴의 엔드 페이즈에 이루어집니다`,
};

export default ko;
