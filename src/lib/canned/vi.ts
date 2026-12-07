import type { CannedAnswers } from "./en";

const vi: CannedAnswers = {
  pendulum: `RULING: Cách Triệu hồi Pendulum: 1) Đặt các quái thú Pendulum vào cả hai Pendulum Zone (ô Phép ngoài cùng bên trái và bên phải) sao cho chỉ số Scale tạo thành một khoảng hợp lệ. 2) Trong Main Phase của bạn, Triệu hồi Đặc biệt cùng lúc số lượng quái thú tùy ý từ tay và/hoặc đang ngửa trong Extra Deck có Level NẰM GIỮA hai Scale. Mỗi lượt làm được một lần.

EXPLANATION:
1. **Đặt Scale**: Scale nào đặt ở Pendulum Zone nào cũng được. Bạn có thể triệu hồi Level cao hơn Scale thấp VÀ thấp hơn Scale cao (ví dụ: Scale 3 và 6 cho phép Level 4-5).
2. **Thời điểm triệu hồi**: Tuyên bố Triệu hồi Pendulum trong Main Phase của bạn khi không có Chain nào đang diễn ra.
3. **Nguồn**: Triệu hồi từ tay và/hoặc từ các lá ngửa trong Extra Deck (quái thú Pendulum trên sân đáng lẽ bị đưa xuống Mộ sẽ vào đó thay thế).
4. **Vị trí**: Quái thú từ tay vào Main Monster Zone; quái thú từ Extra Deck chỉ được vào Extra Monster Zone hoặc Main Monster Zone mà một quái thú Link chỉ tới.
5. **Cửa sổ phản ứng**: Sau khi bạn tuyên bố triệu hồi, đối thủ có thể kích hoạt các lá như "Solemn Judgment" để vô hiệu trước khi quái thú vào sân.

KEY NOTES:
- Triệu hồi Pendulum là một cách Triệu hồi Đặc biệt (không tạo Chain)
- Sau khi triệu hồi, các lá Scale vẫn ở Pendulum Zone dưới dạng lá Phép
- Giữa hai Scale phải có ít nhất một Level: 5 và 5 hoặc 4 và 5 thì không triệu hồi được gì
- "Triệu hồi Pendulum" ≠ kích hoạt hiệu ứng của quái thú Pendulum: đây là một cơ chế của trò chơi`,

  ash: `RULING: Called by the Grave có thể vô hiệu hiệu ứng của Ash Blossom nếu được kích hoạt để đáp trả trực tiếp việc Ash kích hoạt, nhưng chỉ sau khi Ash đã bị vứt làm cái giá. Hiệu ứng của Ash vẫn bị vô hiệu dù đã được kích hoạt.

EXPLANATION:
1. Khi một hiệu ứng như **Pot of Desires** kích hoạt (Chain Link 1), đối thủ có thể nối **Ash Blossom** (Chain Link 2), vứt nó làm cái giá.
2. Sau đó bạn có thể nối **Called by the Grave** (Chain Link 3), chọn mục tiêu là Ash Blossom đang ở Mộ.
3. Chain được xử lý theo thứ tự ngược:
   - **Called by** loại bỏ Ash và vô hiệu các hiệu ứng của nó.
   - **Hiệu ứng của Ash** đã bị vô hiệu và không làm gì.
   - Hiệu ứng gốc (ví dụ: Pot of Desires) được xử lý bình thường.

KEY POINTS:
- Ash *đã ở trong Mộ* khi Called by chọn nó làm mục tiêu (việc vứt là một phần cái giá kích hoạt của Ash).
- Called by vô hiệu hiệu ứng của Ash theo kiểu hồi tố, dù nó được kích hoạt trước trong Chain.
- Nếu đã có một bản Ash trong Mộ, bạn có thể dùng Called by lên nó từ sớm. Cho đến hết lượt kế tiếp, một bản Ash khác vẫn có thể được vứt để kích hoạt, nhưng hiệu ứng của nó bị vô hiệu.

ERRATA NOTE: Tương tác này dựa trên ruling chính thức rằng Called by the Grave có thể vô hiệu những hiệu ứng đã kích hoạt nhưng chưa được xử lý, miễn là quái thú bị chọn đang ở Mộ khi Called by được xử lý.`,

  solemn: `RULING: Được, bạn có thể nối Solemn Strike để vô hiệu việc kích hoạt hiệu ứng quái thú, miễn là kích hoạt nó để đáp trả trực tiếp lần kích hoạt đó. Bạn phải trả 1500 LP.

EXPLANATION: Solemn Strike có hai điều kiện kích hoạt:
1) Khi một hoặc nhiều quái thú sắp được Triệu hồi Đặc biệt
2) Khi một hiệu ứng quái thú được kích hoạt

Là Bẫy Phản đòn (Spell Speed 3), nó có thể nối trực tiếp vào việc kích hoạt của bất kỳ hiệu ứng quái thú nào (kể cả Quick Effect) đáp ứng điều kiện trên. Khi nối như vậy:
- Strike vô hiệu **việc kích hoạt** hiệu ứng quái thú (không chỉ hiệu ứng)
- Phá hủy quái thú đã kích hoạt hiệu ứng
- Cái giá đã trả cho hiệu ứng bị vô hiệu (như vứt bài) không được hoàn lại

Ví dụ Chain:
CL1: Đối thủ kích hoạt hiệu ứng của Traptrix Pudica (có chọn mục tiêu)
CL2: Bạn trả 1500 LP và kích hoạt Solemn Strike
Xử lý:
CL2: Strike được xử lý trước, vô hiệu việc kích hoạt và phá hủy Traptrix Pudica
CL1: Hiệu ứng của Traptrix Pudica không bao giờ được áp dụng

KEY NOTE: Strike không thể vô hiệu hiệu ứng liên tục không cần kích hoạt của quái thú (ví dụ: giới hạn của Inspector Boarder), cũng không thể vô hiệu hiệu ứng đang được xử lý (phải đáp trả chính việc kích hoạt).`,

  mirrorjade: `RULING: Có, bị loại bỏ cũng được tính. Nếu Mirrorjade the Iceblade Dragon đã được Triệu hồi Fusion, đang do chủ sở hữu điều khiển, và hiệu ứng Traptrix Pudica là của đối thủ, bạn có thể kích hoạt hiệu ứng của Mirrorjade khi nó bị loại bỏ. Sau đó mọi quái thú đối thủ điều khiển bị phá hủy trong End Phase của lượt đó.

EXPLANATION: Văn bản của Mirrorjade ghi: "If this Fusion Summoned card in its owner's control leaves the field because of an opponent's card: You can destroy all monsters your opponent controls during the End Phase of this turn." Lá bài trên sân bị loại bỏ tức là đã rời sân, nên không cần bị phá hủy hay đưa xuống Mộ.

KEY POINTS:
1. Mọi cách rời sân đều được tính, kể cả bị loại bỏ
2. Phải là do lá bài của đối thủ
3. Mirrorjade phải được Triệu hồi Fusion và đang do chủ sở hữu điều khiển
4. Bạn kích hoạt khi Mirrorjade rời sân, và việc phá hủy diễn ra trong End Phase của lượt đó`,
};

export default vi;
