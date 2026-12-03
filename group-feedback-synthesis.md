# Group Feedback Synthesis

> Cột P1, P2, P3 lấy từ 3 phiếu feedback. **Cột Pattern và phần Quyết định: cả nhóm chốt.**
> Viết **sau khi** có đủ 3 phiếu feedback. Không đếm phiếu kiểu "3 người đều chọn B" mà không có lý do hành vi. Không ghi "validated".

| Nội dung đối chiếu | Feedback 1 (Huy · P1) | Feedback 2 (Chủ · P2) | Feedback 3 (Minh · P3, tester mới) | Pattern hoặc điểm đối lập |
|---|---|---|---|---|
| **First Action:** điểm chạm đầu tiên | A: "So sánh các chuyến đã chọn" · B: "Tạo phiếu bình chọn" · C: chọn chuyến Hùng Cường. Lần mở đầu A và B: không bấm gì, thoát sau 5–9 giây | B: "Tạo phiếu bình chọn" · C: chọn chuyến rồi bật chế độ · A: "So sánh các chuyến đã chọn" | C: lướt danh sách nhà xe rồi bấm "Bật tự giữ chỗ và gửi vào nhóm" · A: bấm ngay "So sánh các chuyến đã chọn" · B: bấm "Tạo phiếu bình chọn" | Cả 3 người đều bấm ngay nút chính của AI ở mỗi option: "So sánh" ở A, "Tạo phiếu" ở B, "Bật giữ chỗ" ở C. |
| **Major Breakdown:** điểm tắc nghẽn lớn nhất | B: bấm "Chốt chuyến đã chọn" **11 lần** (3 lần, rồi 8 lần trong 9 giây) | B: bấm "Quay lại phiếu" thì phiếu cũ bị đóng mà không báo trước; P2 lúng túng, người điều phối phải giải thích. C: khi phiếu hoà, tin nhắc nói đang giữ chỗ trong khi màn hình báo chưa giữ | C: sau khi bật, hỏi "Chỗ đã được giữ chưa"; sau khi thanh toán, màn giữ chỗ vẫn hiện "Đang giữ tạm 3 chỗ", đi qua lại 2 lần · A: hỏi "Muốn đặt chuyến xe thì cần làm như thế nào" · B: bấm "Chốt chuyến đã chọn" 4 lần với 3 chuyến khác nhau | **Lặp lại:** sau một hành động quan trọng (chốt, giữ chỗ, thanh toán), tester không biết hệ thống đã làm xong chưa. P1 bấm chốt ở B 11 lần, P3 bấm 4 lần. P3 hỏi "Chỗ đã được giữ chưa" và sau khi thanh toán vẫn thấy "Đang giữ". P2 thấy tin nhắc nói khác với màn hình. |
| **Control Taken:** cách lấy lại quyền kiểm soát | A: không dùng nút sửa nào · B: "Chọn chuyến khác", "Sửa phiếu" · C: "Quay lại chọn chuyến"; không dùng Huỷ giữ chỗ hay Tắt nhắc | A: đổi thứ tự, hoàn tác · B: sửa, thu hồi phiếu · C: huỷ giữ chỗ | C: "← Quay lại chỗ đang giữ" sau khi đã thanh toán; không dùng Huỷ giữ chỗ / Tắt nhắc / Đổi chuyến / Dừng · A, B: đổi chuyến bằng nút chọn rồi chốt lại; không dùng Sửa / Thu hồi phiếu, Tự sắp xếp / Hoàn tác / Tắt gợi ý | **Đối lập:** P2 dùng nhiều nút sửa (hoàn tác, thu hồi phiếu, huỷ giữ chỗ). P1 và P3 chủ yếu chỉ chọn lại hoặc quay lại, không ai dùng Huỷ giữ chỗ hay Tắt nhắc ở C. |
| **Selected Option** | Option **C** | Option **B** (tạm chọn) | Option **B** | **Đối lập:** P1 chọn C, P2 và P3 chọn B. Ba người chưa đủ để nói option nào tốt hơn. |
| **Key Trade-off:** đánh đổi then chốt | *"vì có thể giữ chỗ đợi phản hồi từ bạn"*; tự thanh toán | Chấp nhận thêm bước duyệt và gửi phiếu để thấy phản hồi của nhóm; đổi lại B không giữ chỗ trong lúc chờ | Sẵn sàng bỏ tiện ích giữ chỗ và so sánh để dùng dễ dàng hơn | **Đối lập:** P1 muốn AI giữ chỗ trong lúc chờ bạn. P2 và P3 chấp nhận bỏ giữ chỗ để đổi lấy việc thấy phản hồi của nhóm hoặc dùng dễ hơn. Mức độ muốn AI tự làm vẫn chia rẽ. |

## Quyết định của cả nhóm

**Đúng MỘT Next Change cho vòng tiếp theo:** Ngay sau mỗi hành động quan trọng, hiện rõ trạng thái mới: bấm chốt xong thì nút khoá lại và hiện "Đã chốt Ba Vì Xanh"; thanh toán xong thì màn C đổi thành "Đã thanh toán, không còn giữ chỗ"; tin nhắc nói đúng với trạng thái thật trên màn hình. Lý do: cả 3 người đều vấp đúng chỗ này, và đây cũng là đề xuất của cả Huy, Chủ và Minh, mỗi người nhìn từ một option.

**Dữ kiện cụ thể từ 3 phiên thử dẫn tới quyết định này:** P1 bấm "Chốt chuyến đã chọn" ở B 11 lần (3 lần, rồi 8 lần trong 9 giây); P3 bấm 4 lần với 3 chuyến khác nhau. Ở C, P3 hỏi "Chỗ đã được giữ chưa" và sau khi thanh toán màn hình vẫn hiện "Đang giữ tạm 3 chỗ". P2 thấy tin nhắc ở C nói đang giữ chỗ khi phiếu hoà, trong khi màn hình báo chưa giữ; ở B, "Quay lại phiếu" đóng phiếu cũ mà không báo trước.

**Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH (Still Unproven):**
- **Người đặt vé có thật sự tin để AI giữ chỗ hay không** (ẩn số chính). P1 chọn C nhưng chưa từng chốt hay huỷ giữ chỗ ở C. P3 thanh toán sau 3 giây, không rõ có đọc cảnh báo "Nam chưa xác nhận" hay không.
- **Chờ bạn xác nhận có thật làm mất chỗ không** (ẩn số phụ). Cả 3 phiên đều dùng dữ liệu giả, chưa phiên nào kiểm chứng được điều này.
- *Giới hạn của chính các phiên thử:* P1 thử từ xa nên không quan sát được tester nghĩ gì. P3 là tester mới, chưa phỏng vấn ở Lab 17.
