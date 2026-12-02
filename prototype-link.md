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

---

## Kịch bản thử nghiệm (Chặng 5 · Test Prompt + Observation Focus)

> Dùng chung cho cả 3 người điều phối. Thứ tự thử: **Huy với P1: A → B → C** · **Chủ với P2: B → C → A** · **Minh với P3: C → A → B**.

### 1. Kịch bản dẫn nhập và nhiệm vụ thử nghiệm

**Relevant Context Question** (một câu hỏi mở duy nhất, tối đa 2 phút đầu, trước khi đưa prototype):

> "Gần đây bạn có từng gặp khó khăn khi **đặt vé cho một chuyến đi chung với bạn bè, mà phải chờ mọi người xác nhận rồi mới chốt được** không?"

- Ghi lại nguyên văn câu trả lời vào phiếu feedback của mình.
- Câu này cũng dùng để thăm dò **ẩn số phụ** ở README mục 2 (việc chờ có làm lỡ chuyến hay hết chỗ không). Nếu tester kể chuyện đã xảy ra, ghi lại đúng lời họ, không gợi ý sẵn "mất chỗ" hay "tăng giá".
- **Lưu ý (theo đề):** nếu tester **chưa từng** trải qua bối cảnh này, vẫn nhờ họ thử để tìm chỗ tương tác bị gãy (interaction breakdown), nhưng **không dùng phản hồi của họ để khẳng định sản phẩm có giá trị**. Lưu ý này đặc biệt áp dụng cho **P3**, vì P3 không phải người được phỏng vấn ở Lab 17.

**Outcome Task** (nói rõ đích đến, không chỉ tay vào nút bấm; giữ nguyên cho cả A, B, C):

> "Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để **chốt được một chuyến xe đi Ba Vì sáng thứ Bảy mà cả nhóm 3 người cùng đồng ý**."

Không nói kiểu: "Bạn bấm nút So sánh rồi bấm Đồng ý nhé".

### 2. Tiêu điểm quan sát hành vi then chốt (Observation Focus)

| # | Hành vi | Điểm nóng ở Option A | Điểm nóng ở Option B | Điểm nóng ở Option C |
|---|---|---|---|---|
| 1 | **First Action:** mắt nhìn đâu, bấm gì đầu tiên | Bấm "So sánh các chuyến đã chọn" hay bỏ tick chuyến trước? | Bấm "Tạo phiếu bình chọn" ngay hay xem các chuyến trước? | Đọc thẻ "AI sẽ làm gì" trước khi bấm Bật không? |
| 2 | **Hesitation:** dừng, chần chừ hoặc cau mày hơn 3 giây | Ở nút "Đồng ý với danh sách này" và câu AI hỏi "Nam đón ở khu nào?" | Lúc sửa phiếu và lời nhắn trước khi gửi | Lúc bấm "Bật tự giữ chỗ và gửi vào nhóm" |
| 3 | **Evidence Read / Ignored:** có đọc lý do và cảnh báo không | Lý do xếp hạng từng chuyến, 2 cảnh báo "chưa chắc chắn" | Giờ cập nhật số chỗ và giá, "Nam chưa trả lời", cảnh báo "nhiều phiếu chưa chắc cả nhóm đồng ý" | Nhật ký AI, lý do giữ chỗ, đồng hồ 15 phút, tin AI đã nhắn Nam |
| 4 | **Misunderstanding:** tưởng nút làm A nhưng thật ra làm B | Tưởng AI sẽ tự gửi tin cho nhóm hoặc tự đặt vé? | Tưởng chuyến nhiều phiếu nhất là cả nhóm đã đồng ý? | Tưởng "giữ chỗ" là đã mua vé? Tưởng AI sẽ tự thanh toán? |
| 5 | **Help Needed:** số lần hỏi người điều phối ("bấm đâu?", "xong chưa?") | Đếm và ghi nguyên câu hỏi | Đếm và ghi nguyên câu hỏi | Đếm và ghi nguyên câu hỏi |
| 6 | **Correction / Recovery:** làm gì khi kết quả AI chưa như ý | Trả lời câu hỏi vị trí của Nam, Sửa điểm đón, Tự sắp xếp lại, Hoàn tác, Tắt gợi ý AI, Báo AI sai, Quay lại | Sửa phiếu, Hoàn tác lựa chọn, Huỷ bản nháp, Thu hồi phiếu, Chọn chuyến khác, Tự nhắn nhóm | Huỷ giữ chỗ, Tắt nhắc, Đổi chuyến, Dừng chế độ tự động, Quay lại |
| 7 | **Selected Option & Trade-offs:** chọn option nào sau khi thử cả 3, chấp nhận hy sinh gì | Hỏi ở phút 14–18 bằng 3 câu so sánh của Chặng 6 | | |

Ghi **hành vi thật** (bấm gì, nói nguyên văn gì, dừng ở đâu) trước, diễn giải sau.

### 3. Bộ 6 quy tắc điều phối kiểm thử thực địa (Facilitation Iron Rules)

1. **Tester là người duy nhất chạm vào chuột và bàn phím.** Người điều phối không bấm hộ, không chỉ tay vào màn hình.
2. **Cùng một nhiệm vụ cho cả ba phương án:** "chốt được một chuyến mà cả nhóm cùng đồng ý". Không đổi đề giữa A, B và C.
3. **Không thuyết minh, không giải thích biểu tượng hay nút:** ví dụ "Hoàn tác", "Thu hồi phiếu", "Giữ chỗ", đồng hồ đếm ngược, nhãn "Trợ lý AI". Tester không hiểu là lỗi thiết kế, ghi lại.
4. **Không lấp khoảng trống im lặng.** Tester suy nghĩ hoặc dừng lại thì im lặng quan sát; chỗ ngập ngừng là dữ liệu.
5. **Không hỏi "Bạn có thích không?".** Hỏi về hành vi, lựa chọn và lý do đánh đổi.
6. **Hỏi dội ngược.** Khi tester hỏi "Cái này hoạt động thế nào?" (ví dụ "Giữ chỗ là đã mua vé chưa?"), đáp: *"Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?"*

**Ba câu hỏi cứu hộ (Rescue Questions) khi tester bị bế tắc:**
- "Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé."
- "Bạn dự định sẽ làm gì tiếp theo trên màn hình này?"
- "Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?"
