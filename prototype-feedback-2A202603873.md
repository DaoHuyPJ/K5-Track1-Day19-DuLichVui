# Prototype Feedback Note · Vũ Văn Chủ (2A202603873)

> Tự viết ngay sau phiên thử do mình điều phối. Ghi **hành vi thật** trước, diễn giải sau. Không bịa lời hay hành vi của tester.

**Họ tên người phỏng vấn:** Vũ Văn Chủ · **Tester / Bối cảnh:** P2 (đã phỏng vấn ở Lab 17) · 
**Thứ tự thử:** B → C → A
**Câu hỏi bối cảnh và câu trả lời của tester:** Gần đây bạn có từng gặp khó khăn khi đặt vé cho một chuyến đi chung với bạn bè, mà phải chờ mọi người xác nhận rồi mới chốt được không? - Có , tôi gặp nhiều khó khăn khi sử dụng những app giữ chỗ nhưng không có thông báo , không có guideline hướng dẫn sử dụng app và cũng chẳng có mô ta 1 nút nào mà khi tôi bấm nút đó sẽ ra hậu quả gì . 

| Tiêu điểm quan sát | Ghi chép hành vi thực tế (Fact-First) |
|---|---|
| **First Action:** tester bấm vào đâu, nhìn vào đâu đầu tiên? | Ở B, P2 bấm nút “Tạo phiếu bình chọn”; ở C, P2 chọn chuyến rồi bật chế độ; ở A, P2 bấm nút “So sánh các chuyến đã chọn”. |
| **Hesitation:** chỗ nào khiến tester lúng túng hoặc hiểu lầm? | Ở B, P2 bấm “Quay lại phiếu”; phiếu cũ bị đóng ngay nhưng thông báo chỉ hiện sau khi chuyển màn. P2 lúng túng và tôi phải giải thích. Tên nút không cho thấy trước việc phiếu sẽ bị đóng. |
| **Evidence Checking:** tester có đọc nguồn hay cảnh báo không? | P2 nhận xét cả ba phương án đều có thông tin để đối chiếu: A nêu thiếu đánh giá; B hiển thị số chỗ, giá và người chưa trả lời; C có lý do giữ chỗ, nhật ký và đồng hồ. Trong lúc P2 thử, một số cảnh báo và trạng thái không khớp với lựa chọn hiện tại. |
| **Control & Recovery:** tester dùng nút nào khi kết quả chưa ưng ý? | Khi thử A, P2 dùng chức năng đổi thứ tự và hoàn tác; ở B, P2 dùng chức năng sửa hoặc thu hồi phiếu; ở C, P2 dùng chức năng huỷ giữ chỗ. Khi P2 quay lại ở B, phiếu bị đóng mà chưa được báo trước; sau khi P2 thanh toán mô phỏng ở C, màn hình vẫn hiển thị trạng thái giữ chỗ. |
| **Selected Option** | P2 tạm chọn B vì phương án tập trung vào việc hỏi ý kiến nhóm, đồng thời người đặt vẫn được duyệt và chọn chuyến. P2 chưa thấy B đủ tốt để kết luận rằng bài toán đã được giải quyết. |
| **Trade-offs:** tester sẵn sàng hy sinh điều gì để chọn option này? | Với B, P2 chấp nhận thêm bước duyệt và gửi phiếu để đổi lấy việc nhìn được phản hồi của nhóm. Đổi lại, B không giữ chỗ trong lúc chờ, và người đặt vẫn phải kiểm tra lại chỗ, giá và sự đồng ý trước khi đặt. |
| **Counter-evidence:** điều gì đi ngược kỳ vọng của nhóm? | Khi P2 thử C và phiếu hoà, prototype báo chưa giữ chỗ nhưng tin nhắc giả lập lại nói đang giữ chỗ. |

## 4 tầng tư duy

1. **OBSERVED** (tester nói nguyên văn gì, bấm gì): Khi P2 thử B, cảnh báo Ba Vì Xanh vẫn xuất hiện sau khi P2 bỏ chuyến; P2 bấm quay lại thì phiếu cũ bị đóng trước khi thông báo xuất hiện. Khi P2 thử C, tin nhắc nói đã giữ chỗ trong khi màn hình báo chưa giữ. Khi P2 bấm quay lại ở A, màn hình trở về bước chọn chuyến ban đầu.
2. **INTERPRETED** (nhóm suy đoán vì sao): Các phương án đã chú ý đến quyền kiểm soát, nhưng thông tin trạng thái và tác động của nút chưa nhất quán. Khi P2 được yêu cầu tin AI để tổng hợp, nhắc bạn hoặc giữ chỗ, những điểm không nhất quán này có thể làm họ khó biết việc gì đã thực sự xảy ra.
3. **DECIDED — NEXT CHANGE** (sẽ sửa gì ở vòng sau): Sửa tin nhắc của C để nội dung luôn phản ánh đúng trạng thái giữ chỗ, đặc biệt ở trường hợp phiếu hòa.
Lý do: tin nhắc sai trạng thái là thông tin AI giả lập gửi thay người đặt cho người khác. Với phần tôi phụ trách (Option B), tôi đề xuất ưu tiên tiếp theo là sửa hành vi “Quay lại phiếu” ở B.
4. **STILL UNPROVEN** (điều chưa đủ dữ liệu sau 1 người thử): 
P2 có nhận ra hoặc bị ảnh hưởng bởi các điểm tôi nêu hay không.
Người dùng có tin tưởng để AI giữ chỗ và nhắn bạn bè thay mình hay không.
Phương án nào giúp cả nhóm cùng đồng ý hiệu quả nhất.