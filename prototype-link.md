# Prototype Links

> Mọi link phải mở được ở chế độ **"Anyone with the link can view"**. Kiểm tra bằng cửa sổ ẩn danh trước khi nộp.

| Option | Người dựng | Link | Công cụ |
|---|---|---|---|
| **A** | Đào Quang Huy | ……… *(sau khi bật GitHub Pages: `…/prototype/option-a.html`)* | HTML/CSS/JS, kết quả AI dựng sẵn |
| **B** | Vũ Văn Chủ | [Bản HTML chạy tại máy](prototype-option-b.html) · link công khai: ……… | HTML / CSS / JavaScript, Codex hỗ trợ |
| **C** | Hoàng Nhật Minh | ……… | ……… |

**Trang bắt đầu (bối cảnh chung cho cả 3 option):** ……… *(sau khi bật GitHub Pages: `…/prototype/`)*. Mã nguồn: [`prototype/`](prototype/). Chạy trên máy: mở `prototype/index.html` bằng trình duyệt.

**Phần dùng chung (70%):** `prototype/common.css` (giao diện), `prototype/common.js` (dữ liệu mẫu chuyến Hà Nội → Ba Vì, màn bối cảnh). Mỗi option chỉ viết phần riêng trong file `option-*.html` của mình.

**Cách reset về màn đầu:** nút **"⟲ Về trang đầu"** ở cuối mỗi màn hình. Prototype không lưu gì, tải lại trang là về trạng thái ban đầu.

**Xem ghi chú điều phối:** thêm `?facilitator=1` vào cuối link (ví dụ `option-a.html?facilitator=1`). Tester mở link thường sẽ không thấy.

## Ghi chú cho người điều phối (không cho tester xem)

### Option A
- **Kỳ vọng tester sẽ:** chọn các chuyến, bấm so sánh, đọc lý do AI xếp thứ tự, tự quyết định đồng ý hay tự sắp lại, rồi tự chọn chuyến và tự viết tin nhắn cho nhóm.
- **Điểm cần quan sát:** có đọc dòng ghi chú "AI không nhắn nhóm, không giữ chỗ, không đặt vé" không · có đọc cảnh báo "chưa chắc chắn" (Minh Phát thiếu đánh giá, Nam chưa chia sẻ vị trí) không · có để ý Ba Vì Xanh chỉ còn 3 chỗ, vừa đủ 3 người không · có dùng Tự sắp xếp / Hoàn tác / Tắt gợi ý / Báo sai không · có thấy phiền khi phải tự viết tin nhắn không.
- **Không được giải thích:** các nút "Tự sắp xếp lại", "Hoàn tác", "Tắt gợi ý AI", "Báo AI sai"; huy hiệu "Trợ lý AI"; vì sao AI không tự gửi tin.

### Option B
- **Kỳ vọng tester sẽ:** Xem các chuyến, tạo và duyệt phiếu, gửi, xem phản hồi rồi tự chọn chuyến hoặc quay lại xử lý.
- **Điểm cần quan sát:** Tester có kiểm tra nội dung phiếu, số chỗ và số người đã trả lời không? Có nhận ra chuyến nhiều phiếu chưa chắc được cả nhóm đồng ý? Dùng cách nào khi muốn đổi lựa chọn?
- **Không được giải thích:** Không chỉ nút, không giải thích thay ý nghĩa của cảnh báo hay kết quả; để tester tự tìm cách hoàn thành nhiệm vụ.

> Bản B hiện dùng số liệu chuyến và phản hồi giả lập. Cần cả nhóm thống nhất dữ liệu chung, ghép với A/C và kiểm tra link công khai trước buổi thử.

### Option C
- **Kỳ vọng tester sẽ:** ………
- **Điểm cần quan sát:** ………
- **Không được giải thích:** ………
