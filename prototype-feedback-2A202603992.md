# Prototype Feedback Note · Hoàng Nhật Minh 2A202603992

> Tự viết ngay sau phiên thử do mình điều phối. Ghi **hành vi thật** trước, diễn giải sau. Không bịa lời hay hành vi của tester.

**Họ tên người phỏng vấn:** Hoàng Nhật Minh · **Tester / Bối cảnh:** P3 
> **P3 không phải người được phỏng vấn ở Lab 17** (Minh vào nhóm từ Lab 18).

**Thứ tự thử:** kế hoạch C → A → B 
**Câu hỏi bối cảnh và câu trả lời của tester:** Gần đây bạn có từng gặp khó khăn khi đặt vé cho một chuyến đi chung với bạn bè, mà phải chờ mọi người xác nhận rồi mới chốt được không? - Có , tôi gặp các vấn đề khi bạn bè quên chọn chuyến và không có thông báo.


| Tiêu điểm quan sát | Ghi chép hành vi thực tế (Fact-First) |
|---|---|
| **First Action:** tester bấm vào đâu, nhìn vào đâu đầu tiên? |Ở C, Người dùng lướt qua danh sách nhà xe và ấn vào "Bật giữ chỗ và gửi vào nhóm"; Ở A, Người dùng ấn ngay vào "So sánh các chuyến đã chọn";Ở B, Người dùng ấn vào" Tạo phiếu bình chọn" |
| **Hesitation:** chỗ nào khiến tester lúng túng hoặc hiểu lầm? | Ở màn C, người dùng ấn vào "Bật giữ chỗ và gửi vào nhóm" nhưng khi chuyển tiếp sang trang tiếp người dùng đặt câu hỏi:"Chỗ đã được giữ chưa"; Ở A, sau khi xem bản so sánh, người dùng hỏi:"Muốn đặt chuyến xe thì cần làm như thế nào".<br>Theo video: ở C, sau khi đã thanh toán, tester bấm "← Quay lại chỗ đang giữ"; màn này vẫn hiện "Đang giữ tạm 3 chỗ" và nút thanh toán; tester đi qua lại giữa hai màn 2 lần (giây 10–16). Ở B, tester bấm "Chốt chuyến đã chọn" 4 lần với 3 chuyến khác nhau: Hùng Cường → Ba Vì Xanh → Minh Phát → Ba Vì Xanh (giây 26–41). Ở A, tester chốt Hùng Cường rồi đổi sang Minh Phát (giây 50–53). |
| **Evidence Checking:** tester có đọc nguồn hay cảnh báo không? | Ở C, từ lúc màn "AI đang giữ chỗ" hiện ra đến lúc bấm "Thanh toán 360.000đ" chỉ khoảng 3 giây; màn thanh toán có cảnh báo "Nam chưa xác nhận…", tester vẫn bấm trả tiền.Ở B, tester chốt chuyến rồi bấm "Về trang đầu" mà chuột không dừng ở khung cảnh báo "Chưa chắc chắn về sự đồng ý" (video không cho biết mắt có đọc không). |
| **Control & Recovery:** tester dùng nút nào khi kết quả chưa ưng ý? | Theo video: ở **C**, tester dùng nút "← Quay lại chỗ đang giữ" sau khi đã thanh toán, không dùng Huỷ giữ chỗ / Tắt nhắc / Đổi chuyến / Dừng chế độ tự động. Ở **B** và **A**, tester không bấm nút "Quay lại" nào; muốn đổi kết quả thì chọn chuyến khác bằng nút radio rồi chốt lại, rời option bằng "Về trang đầu". Ở B không dùng Sửa phiếu / Thu hồi phiếu; ở A không dùng Tự sắp xếp lại / Hoàn tác / Tắt gợi ý AI. |
| **Selected Option** | Option B|
| **Trade-offs:** tester sẵn sàng hy sinh điều gì để chọn option này? | Tester sẵn sàng bỏ tiện ích giữ chỗ và so sánh để đạt được hiệu quả sử dụng dễ dàng hơn |
| **Counter-evidence:** điều gì đi ngược kỳ vọng của nhóm? | Người dùng thoát ra ngay khi chưa đọc các cảnh báo ở C và B |


## 4 tầng tư duy

1. **OBSERVED** (tester nói nguyên văn gì, bấm gì): 
- Khi người dùng thử C, người dùng ấn vào "Bật giữ chỗ và gửi vào nhóm" nhưng khi chuyển tiếp sang trang tiếp người dùng đặt câu hỏi:"Chỗ đã được giữ chưa"
- Khi người dùng thử A, người dùng chưa tìm được chỗ đặt chỗ và có đặt câu hỏi lại.
- Ở C, tester bấm "Thanh toán 360.000đ" khoảng 3 giây sau khi màn giữ chỗ hiện ra, trong khi màn thanh toán có cảnh báo "Nam chưa xác nhận". Sau khi thanh toán, tester đi qua lại giữa màn giữ chỗ và màn thanh toán 2 lần; màn giữ chỗ vẫn hiện "Đang giữ tạm 3 chỗ".
- Ở B, tester bấm "Chốt chuyến đã chọn" 4 lần với 3 chuyến khác nhau trước khi rời màn.
2. **INTERPRETED** (nhóm suy đoán vì sao):
- Ở C, màn 1 người dùng được chọn và bật tự giữ chỗ, điều này khiến người dùng có suy nghĩ chỗ đã được giữ và bỏ qua trang thông báo tiếp theo
- Người dùng không để ý và không có nhiều thông tin để xác nhận so sánh của AI
3. **DECIDED — NEXT CHANGE** (sẽ sửa gì ở vòng sau): 
- Đổi "Bật tự giữ chỗ và gửi vào nhóm" thành "Gửi vào nhóm lựa chọn của bạn"
- Bỏ câu hỏi đồng ý với danh sách, thay vào đó sẽ thêm vào đặt chỗ và thanh toán
4. **STILL UNPROVEN** (điều chưa đủ dữ liệu sau 1 người thử): Mong muốn của một người dùng là thiểu số, các nút và báo cáo khác vẫn chưa được chú ý đến, cần thử nghiệm trên nhiều người để biết nên thay đổi phương thức cảnh báo và bỏ nút nào không cần thiết
