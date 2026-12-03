# Prototype Feedback Note · Đào Quang Huy (2A202603642)

> Tự viết ngay sau phiên thử do mình điều phối. Ghi **hành vi thật** trước, diễn giải sau. Không bịa lời hay hành vi của tester.

**Họ tên người phỏng vấn:** Đào Quang Huy · **Tester / Bối cảnh:** P1 (đã phỏng vấn ở Lab 17) · thử **từ xa**, không gặp trực tiếp được
**Cách thử:** P1 tự mở link `prototype/?session=1` trên máy của mình. Prototype tự ghi trang đã mở và nút đã bấm kèm thời gian; cuối buổi P1 tự gõ trả lời 3 câu so sánh rồi sao chép gửi qua Zalo. **Giới hạn:** không quan sát được P1 nhìn đâu, đọc gì, dừng lại vì sao hay nói gì; chỉ có nút đã bấm và khoảng thời gian giữa các lần bấm.
**Thứ tự thử theo kịch bản:** A → B → C · **Thứ tự thực tế theo nhật ký:** A (9 giây) → B (5 giây) → A → B → C
**Câu hỏi bối cảnh và câu trả lời của tester:** "Gần đây bạn có từng gặp khó khăn khi đặt vé cho một chuyến đi chung với bạn bè, mà phải chờ mọi người xác nhận rồi mới chốt được không?" → P1: "Có" *(không kể thêm)*

| Tiêu điểm quan sát | Ghi chép hành vi thực tế (Fact-First, từ nhật ký tự động) |
|---|---|
| **First Action:** tester bấm vào đâu, nhìn vào đâu đầu tiên? | Lần đầu mở A và B: không bấm gì, về trang đầu sau 9 giây (A) và 5 giây (B). Lần thử chính: ở **A** bấm "So sánh các chuyến đã chọn" sau 7 giây; ở **B** bấm "Tạo phiếu bình chọn" sau 2 giây; ở **C** chọn chuyến Hùng Cường sau 15 giây. |
| **Hesitation:** chỗ nào khiến tester lúng túng hoặc hiểu lầm? | Ở **B**: bấm **"Chốt chuyến đã chọn" tổng cộng 11 lần** (3 lần liền lúc 13:35–13:41, rồi 8 lần liền trong 9 giây lúc 14:19–14:28). Bỏ tick Ba Vì Xanh rồi **52 giây sau** mới tick lại. Ở **C**: sau khi bấm "Bật tự giữ chỗ và gửi vào nhóm", **37 giây sau** mới chọn Ba Vì Xanh, rồi bấm "Quay lại chọn chuyến". |
| **Evidence Checking:** tester có đọc nguồn hay cảnh báo không? | Nhật ký không ghi được việc đọc. Ở **A**, P1 trả lời câu AI hỏi trong cảnh báo "chưa chắc chắn về điểm đón chung" bằng cách bấm **"Mỹ Đình"**, tức là có tương tác với cảnh báo đó. Ở B và C không có thao tác nào gắn với cảnh báo hay nhật ký AI. |
| **Control & Recovery:** tester dùng nút nào khi kết quả chưa ưng ý? | **A:** không dùng Tự sắp xếp, Hoàn tác, Tắt gợi ý hay Báo sai; không bấm "Đồng ý với danh sách này". **B:** dùng **"Chọn chuyến khác"** và **"Sửa phiếu"**, gửi lại phiếu. **C:** dùng **"Quay lại chọn chuyến"**; không dùng Huỷ giữ chỗ, Tắt nhắc, Đổi chuyến hay Dừng. |
| **Selected Option** | Option **C** (sau khi thử cả 3). *Lần gửi kết quả đầu tiên, khi nhật ký cho thấy P1 chưa mở phương án nào, P1 chọn A.* |
| **Trade-offs:** tester sẵn sàng hy sinh điều gì để chọn option này? | P1 viết: chọn C *"vì có thể giữ chỗ đợi phản hồi từ bạn"*. Câu 2 (tự làm khâu nào, giao AI khâu nào): *"tự thanh toán, tìm xe và giũ chỗ"* *(câu trả lời không tách rõ khâu nào tự làm, khâu nào giao AI)*. Câu 3 (còn lấn cấn gì): *"Không có"*. |
| **Counter-evidence:** điều gì đi ngược kỳ vọng của nhóm? | P1 chọn C, phương án AI tự làm nhiều nhất, nhưng **ở C không đi tới bước chốt và thanh toán, cũng không dùng nút huỷ giữ chỗ hay tắt nhắc**, và trả lời "không lấn cấn". Lần trả lời đầu (chưa thử), P1 lấn cấn về chuyện khác hẳn: *"nhà xe có cẩn trọng trong khâu quản lý hành lý của khách ko ?"* |

## 4 tầng tư duy

1. **OBSERVED** (tester nói nguyên văn gì, bấm gì):
   - Câu bối cảnh: "Có".
   - A: bấm "So sánh các chuyến đã chọn" → bấm "Mỹ Đình" (trả lời câu AI hỏi vị trí của Nam) → về trang đầu, không bấm "Đồng ý với danh sách này".
   - B: "Tạo phiếu bình chọn" → bỏ tick rồi tick lại Ba Vì Xanh → "Gửi phiếu cho nhóm" → chọn Hùng Cường → "Chọn chuyến khác" → "Chốt chuyến đã chọn" 3 lần → "Sửa phiếu" → gửi lại → chọn Hùng Cường → "Chốt chuyến đã chọn" 8 lần → về trang đầu.
   - C: chọn Hùng Cường → "Bật tự giữ chỗ và gửi vào nhóm" → chọn Ba Vì Xanh → "Quay lại chọn chuyến" → về trang đầu.
   - Trả lời sau khi thử: chọn C *"vì có thể giữ chỗ đợi phản hồi từ bạn"*; *"tự thanh toán, tìm xe và giũ chỗ"*; lấn cấn: *"Không có"*.
2. **INTERPRETED** (nhóm suy đoán vì sao): Phần UI chưa thể hiện được rõ việc đã chốt chuyến được hay chưa, nên P1 phải bấm "Chốt chuyến đã chọn" nhiều lần để xác nhận.
3. **DECIDED — NEXT CHANGE** (sẽ sửa gì ở vòng sau): Sửa lại UI của phần chốt chuyến để thể hiện rõ với người dùng hơn là đã chốt được hay chưa.
4. **STILL UNPROVEN** (điều chưa đủ dữ liệu sau 1 người thử): P1 chọn C, nhưng chưa từng bấm chốt hay huỷ giữ chỗ ở C.
