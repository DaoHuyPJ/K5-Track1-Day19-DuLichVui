# AI Support Log

> Ghi trung thực mọi việc có dùng AI, kèm **ai dùng**. Không dùng AI để bịa trích dẫn, giả hành vi tester, "làm đẹp" dữ liệu thô, hay viết hộ phần đóng góp và bài học cá nhân.

| Người dùng | Công cụ | Chặng | AI đã giúp gì | Điểm AI sai hoặc hời hợt, đã sửa thế nào |
|---|---|---|---|---|
| Đào Quang Huy | Claude (Claude Code) | Chuẩn bị | Lưu đề bài, soạn file phân công việc (HTML), tạo khung các file trong repo | ……… |
| Đào Quang Huy | Claude (Claude Code) | Chặng 1–3 | Hỏi gợi mở từng thành tố để Huy tự trả lời, rồi ghép thành Hypothesis Problem, 3 option và cột A của Decision Table; ghi vào repo | Không ghi nhận lỗi đáng kể của AI ở chặng này. AI chỉ ra 3 chỗ trong câu trả lời của Huy cần sửa, Huy tự quyết sửa: bản C đầu tiên gần giống B (Huy chọn thêm cho C hai việc AI tự làm: giữ chỗ tạm, nhắc bạn); A có "giữ chỗ" trùng với C (Huy bỏ); chữ "giá tốt" lệch Insight 2 (đổi thành "giá khớp mức nhóm đã thống nhất") |
| Đào Quang Huy | Claude (Claude Code) | Chặng 4 | Viết code HTML/CSS/JS cho khung chung (`common.css`, `common.js`, `index.html`), dữ liệu mẫu giả lập và toàn bộ Option A theo cột A của Decision Table; viết sẵn kết quả AI (thứ tự xếp, lý do, cảnh báo chưa chắc chắn); tạo file khung cho B và C | Dữ liệu mẫu ban đầu ghi "còn 2 chỗ" cho nhóm 3 người (không đủ chỗ); đã đổi thành "còn 3 chỗ, vừa đủ". ……… |
| Vũ Văn Chủ | Codex (OpenAI) | Chặng 3 | Dựa trên Chặng 1–2 và file phân công, hỗ trợ soạn cột Option B trong Human–AI Decision Table, cùng ghi chú rủi ro và dữ liệu dự kiến | Chủ cho biết đã rà soát; cần cả nhóm rà lại, chưa ghi nhận lỗi hoặc chỉnh sửa cụ thể. |
| Vũ Văn Chủ | Codex (OpenAI) | Chuẩn bị Chặng 4 | Soạn nháp đóng góp cá nhân theo yêu cầu để Chủ rà lại và dựng prototype HTML tương tác cho Option B bằng dữ liệu giả lập | Bộ dữ liệu cụ thể và khung chung cần cả nhóm thống nhất; chưa ghi nhận lỗi hoặc sửa sau rà soát. |
| Vũ Văn Chủ | Codex (OpenAI) | Chặng 4 | Dựng Option B trong khung chung, dùng dữ liệu `common.js`; viết các bước duyệt, gửi, tổng hợp phiếu và kiểm soát; cập nhật link và ghi chú điều phối | Bản thử dùng phản hồi giả lập, không gửi tin hay đặt vé thật; cần thử chéo và ghi lại lỗi thực tế nếu có. |
| Hoàng Nhật Minh | Claude (Claude Code) | Chặng 3 | Soạn bản nháp cột Option C trong Human–AI Decision Table, Cost of Failure và rà soát dữ liệu ở `three-option-design-sheet.md` | AI không cho dữ liệu cụ thể, đã thêm số liệu cụ thể từ nghiên cứu |
| Hoàng Nhật Minh | Claude (Claude Code) | Chặng 4 | Viết code HTML/CSS/JS cho Option C (`prototype/option-c.html`) theo cột C của Decision Table, dùng chung `common.css`/`common.js`; soạn ghi chú điều phối Option C; bấm thử A, B, C trên trình duyệt | ……… |
