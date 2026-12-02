# Prototype Links

> Mọi link phải mở được ở chế độ **"Anyone with the link can view"**. Kiểm tra bằng cửa sổ ẩn danh trước khi nộp.

| Option | Người dựng | Link | Công cụ |
|---|---|---|---|
| **A** | Đào Quang Huy | [https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-a.html](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-a.html) | HTML/CSS/JS, kết quả AI dựng sẵn |
| **B** | Vũ Văn Chủ | [https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-b.html](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-b.html) · mã nguồn: [prototype/option-b.html](prototype/option-b.html) | HTML / CSS / JavaScript, Codex hỗ trợ |
| **C** | Hoàng Nhật Minh | [https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-c.html](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-c.html) · mã nguồn: [prototype/option-c.html](prototype/option-c.html) | HTML/CSS/JS, kết quả AI dựng sẵn (giữ chỗ, đồng hồ 15 phút, tin nhắc, câu trả lời của Lan và Nam). Claude hỗ trợ viết code |

**Trang bắt đầu (bối cảnh chung cho cả 3 option):** [https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/). Mã nguồn: [`prototype/`](prototype/). Chạy trên máy: mở `prototype/index.html` bằng trình duyệt.

**Phần dùng chung (70%):** `prototype/common.css` (giao diện), `prototype/common.js` (dữ liệu mẫu chuyến Hà Nội → Ba Vì, màn bối cảnh). Mỗi option chỉ viết phần riêng trong file `option-*.html` của mình.

**Cách reset về màn đầu:** nút **"⟲ Về trang đầu"** ở cuối mỗi màn hình. Prototype không lưu gì, tải lại trang là về trạng thái ban đầu.

**Xem ghi chú điều phối:** thêm `?facilitator=1` vào cuối link (ví dụ `option-a.html?facilitator=1`). Tester mở link thường sẽ không thấy.

## Ghi chú cho người điều phối (không cho tester xem)

### Option A
- **Kỳ vọng tester sẽ:** chọn các chuyến, bấm so sánh, đọc lý do AI xếp thứ tự, tự quyết định đồng ý hay tự sắp lại, rồi tự chọn chuyến và tự viết tin nhắn cho nhóm.
- **Điểm cần quan sát:** có đọc dòng ghi chú "AI không nhắn nhóm, không giữ chỗ, không đặt vé" không · có đọc cảnh báo "chưa chắc chắn" (Minh Phát thiếu đánh giá, Nam chưa chia sẻ vị trí) không · có để ý Ba Vì Xanh chỉ còn 3 chỗ, vừa đủ 3 người không · có trả lời câu AI hỏi "Nam đón ở khu nào?" không · có dùng Sửa điểm đón / Tự sắp xếp / Hoàn tác / Tắt gợi ý / Báo sai không · có thấy phiền khi phải tự viết tin nhắn không.
- **Không được giải thích:** câu AI hỏi về vị trí của Nam, nút "Sửa điểm đón", các nút "Tự sắp xếp lại", "Hoàn tác", "Tắt gợi ý AI", "Báo AI sai"; huy hiệu "Trợ lý AI"; vì sao AI không tự gửi tin.

### Option B
- **Kỳ vọng tester sẽ:** Xem các chuyến, tạo và duyệt phiếu, gửi, xem phản hồi rồi tự chọn chuyến hoặc quay lại xử lý.
- **Điểm cần quan sát:** Tester có kiểm tra nội dung phiếu, số chỗ và số người đã trả lời không? Có nhận ra chuyến nhiều phiếu chưa chắc được cả nhóm đồng ý? Dùng cách nào khi muốn đổi lựa chọn?
- **Không được giải thích:** Không chỉ nút, không giải thích thay ý nghĩa của cảnh báo hay kết quả; để tester tự tìm cách hoàn thành nhiệm vụ.

> Bản B dùng dữ liệu chuyến chung và phản hồi giả lập. Cần thử chéo A/C, hoàn thiện C và kiểm tra link công khai trước buổi thử.

### Option C
- **Kỳ vọng tester sẽ:** chọn chuyến mình muốn, đọc thẻ "AI sẽ làm gì", có thể sửa tin nhắc, rồi bấm Bật. Ở màn 2, tester tự đọc được AI đang giữ chuyến nào, vì sao giữ, còn bao lâu và đã nhắc ai. Nếu thấy không ổn thì dùng Huỷ giữ chỗ / Tắt nhắc / Đổi chuyến. Cuối cùng tester tự bấm thanh toán ở màn 3.
- **Điểm cần quan sát:**
  - Trước khi bật, tester có đọc hoặc sửa tin nhắc không.
  - Tester có hiểu "giữ chỗ" khác với "đã mua vé" không, có nhìn đồng hồ 15 phút không.
  - Tester có đọc nhật ký AI và lý do giữ chỗ không.
  - Tester phản ứng thế nào khi thấy AI đã nhắn Nam thay mình.
  - Tester có để ý 2 cảnh báo không: Ba Vì Xanh còn đúng 3 chỗ, và Nam chưa xác nhận.
  - Nếu tester chọn chuyến khác Lan: có hiểu vì sao AI hỏi lại thay vì tự giữ không.
  - Tester có tìm thấy các nút Huỷ / Tắt nhắc / Đổi chuyến / Dừng không.
  - Tester có bất ngờ khi phải tự thanh toán không.
- **Không được giải thích:** "giữ chỗ" là gì, đồng hồ đếm ngược, dòng "⏩ 24 giờ sau", nhật ký AI, các nút Huỷ giữ chỗ / Tắt nhắc / Đổi chuyến / Dừng chế độ tự động, và vì sao AI không tự thanh toán.
- **Mở nhanh để kiểm tra:** `option-c.html#s2`, `option-c.html#s3` (giả định tester chọn Ba Vì Xanh).
