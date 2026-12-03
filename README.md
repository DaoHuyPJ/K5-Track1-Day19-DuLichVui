# Lab ngày 19 · Case 2: Săn vé tự động

> Danh sách thành viên: xem [TEAM.md](TEAM.md).
> Đầu vào từ Lab 17: repo [K5-Track1-Day17-DuLichVui](https://github.com/DaoHuyPJ/K5-Track1-Day17-DuLichVui) (Insight Summary ở README mục 4).
> Kết quả 3 phiên thử chỉ là dữ liệu cho vòng cải tiến tiếp theo, **chưa phải validation**.

**Các file trong repo**

| File | Nội dung |
|---|---|
| [TEAM.md](TEAM.md) | Tên nhóm, họ tên và mã học viên |
| [three-option-design-sheet.md](three-option-design-sheet.md) | Comparison Contract, Distance Check, Human–AI Decision Table |
| [prototype-link.md](prototype-link.md) | Link vào 3 micro-prototype A/B/C |
| `prototype-feedback-MãHọcViên.md` | Phiếu ghi phiên thử do từng người điều phối |
| [group-feedback-synthesis.md](group-feedback-synthesis.md) | Tổng hợp 3 phiên và quyết định Next Change |
| [ai-support-log.md](ai-support-log.md) | Nhật ký dùng AI của cả nhóm |

---

## 1. Case của nhóm

**Case 2: Đặt vé du lịch, Săn vé tự động** (giữ nguyên từ Lab 17).

> Trong app đặt vé, người dùng chọn một chặng muốn đi, khoảng ngày có thể đi và mức giá mong muốn. AI theo dõi giá vé của chặng đó để: 1. Dự đoán khi nào giá có thể giảm. 2. Báo cho người dùng khi giá chạm mức đã đặt. 3. Tự giữ chỗ ở mức giá đó trong 15 phút. 4. Nhả chỗ nếu người dùng không thanh toán trong 15 phút.

---

## 2. Hypothesis Problem

**Insight điểm tựa (Insight 1, Lab 17):** người đặt vé cho chuyến đi chung gửi lựa chọn cho người đi cùng rồi chờ xác nhận mới chốt. Hành vi này lặp lại ở cả 2 người được phỏng vấn.

> **Khi** đặt vé xe khách cho một chuyến đi chung với bạn bè và đã tìm được vài chuyến phù hợp, **người đứng ra đặt vé cho cả nhóm** gặp khó khi **chốt được một chuyến mà cả nhóm cùng đồng ý** (hợp giờ, điểm đón và mức giá đã thống nhất), **bởi vì** phải hỏi và chờ từng người xác nhận, do người đặt không tự biết chuyến đó có hợp với cả nhóm hay không, **dẫn đến** việc chốt kéo dài nhiều ngày, phải xem lại vé nhiều lần, và *(giả định, chưa chứng minh)* có thể lỡ chuyến hoặc hết chỗ khiến lịch trình bị đảo lộn.

| Thành tố | Nội dung |
|---|---|
| Situation | Đặt vé xe khách cho một chuyến đi chung với bạn bè, đã tìm được vài chuyến phù hợp |
| User | Người đứng ra đặt vé cho cả nhóm |
| Job | Chốt được một chuyến mà cả nhóm cùng đồng ý (hợp giờ, điểm đón và mức giá đã thống nhất) |
| Barrier | Phải hỏi và chờ từng người xác nhận, vì người đặt không tự biết chuyến đó có hợp với cả nhóm hay không |
| Consequence | **Đã thấy:** việc chốt kéo dài 2–3 ngày, xem lại vé 2–4 lần, có lúc thay đổi ý định trong lúc chờ. **Giả định:** có thể lỡ chuyến hoặc hết chỗ, lịch trình bị đảo lộn |

**Bằng chứng từ Lab 17** (trích từ Insight Summary):
- P1: "Mình tìm vé sau đó sẽ gửi cho các bạn để thống nhất" [02:15]
- P2: thấy chuyến ổn nhưng "chưa đặt thì chưa biết bạn đừng có đi cùng đợt không" [03:20] *(transcript tự động, giữ nguyên lỗi nhận dạng; nghĩa: chưa biết bạn có đi cùng được không)*
- Khoảng chờ: P1 "chắc rơi khoảng độ tầm 3 ngày" [00:41], "tầm 3 đến 4 lần" [01:57]; P2 "khoảng 2 ngày" [01:48], "Chắc là 2-3 lần" [02:48]
- Ràng buộc từ Insight 2: với xe khách, giá không phải điều khiến họ chần chừ, nên cả 3 option không xoay quanh việc canh giá giảm.

**Ẩn số then chốt buổi thử hôm nay cần trả lời:**
- **Chính:** người đặt vé muốn AI làm tới đâu (chỉ gợi ý, soạn tin gửi nhóm giúp, hay tự giữ chỗ và nhắc nhóm), và có tin để AI tự giữ chỗ không.
- **Phụ:** việc chờ người đi cùng có thật sự làm lỡ chuyến hay hết chỗ không. Thăm dò bằng câu hỏi bối cảnh ở đầu phiên thử; phần chưa rõ ghi vào Still Unproven.

---

## 3. Three Solution Options

*Chi tiết ở [three-option-design-sheet.md](three-option-design-sheet.md). Link prototype ở [prototype-link.md](prototype-link.md).*

**Trang bắt đầu thử nghiệm:** https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/

| Option | Mức tự trị của AI | Cơ chế (tóm tắt) | Link |
|---|---|---|---|
| **A** | Thấp | Người đặt tự chọn chuyến, tự nhắn nhóm, tự chốt. AI chỉ so sánh các chuyến (giá, giờ, điểm đón) và gợi ý điểm đón chung **khi được hỏi** | [Mở A](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-a.html) |
| **B** | Trung bình | AI soạn **phiếu bình chọn** từ các chuyến người đặt đã lọc. Người đặt sửa rồi bấm gửi vào nhóm. AI đếm phiếu và đưa ra chuyến được chọn nhiều nhất, người đặt chốt | [Mở B](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-b.html) |
| **C** | Cao | Sau khi phiếu được gửi, AI **tự giữ chỗ tạm** cho chuyến hợp nhất và **tự nhắc** bạn chưa trả lời. Người đặt có thể huỷ giữ chỗ hoặc tắt nhắc, rồi chốt và thanh toán | [Mở C](https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/option-c.html) |

Cả 3 option dùng chung người dùng, tình huống, nhiệm vụ và dữ liệu mẫu (chuyến Hà Nội → Ba Vì cho 3 người, 3 nhà xe). Ở cả 3, **chốt chuyến và thanh toán luôn là việc của người đặt**.

---

## 4. Đóng góp của từng thành viên

> Mỗi người **tự viết** đoạn của mình: option phụ trách, phần đóng góp vào Human–AI Decision Table, việc hỗ trợ đồng đội.

### Đào Quang Huy · 2A202603642
**Option phụ trách:** Option A. AI chỉ so sánh khi được hỏi, sau đó người dùng xác nhận danh sách AI đưa ra, người dùng chỉnh sửa điểm đón, rồi người dùng tự chốt chuyến.

**Đóng góp vào Human–AI Decision Table (cột A):**
- *Expectation:* AI làm được: so sánh những chuyến mình chọn, gợi ý điểm đón gần nhất, đánh giá nhà xe. AI không tự nhắn nhóm, không tự đặt vé.
- *Role & Agency:* AI so sánh xong thì hỏi người đặt có đồng ý với danh sách đã xếp không; AI đưa thông tin, người đặt quyết.
- *Evidence:* AI xếp theo dữ liệu đang có trên hệ thống; không chắc thì báo là nhà xe A hoặc B chưa chắc chắn vì thiếu dữ liệu.
- *Control & Recovery:* sửa, bỏ qua, hoàn tác, quay lại làm tay, và gửi phản hồi (feedback) cho hệ thống khi AI sai.

**Hỗ trợ đồng đội:** lập repo và khung file; gửi phân công và tin nhắn hướng dẫn Chặng 3, 4 cho Chủ và Minh; dựng khung prototype chung để B và C dùng lại; sửa Option B cho khớp bảng; bật GitHub Pages để cả nhóm có link test.

*Có dùng Claude (Claude Code) để hỏi gợi mở, viết code prototype và soạn khung file. Chi tiết ở [ai-support-log.md](ai-support-log.md).*

### Vũ Văn Chủ · 2A202603873
**Option phụ trách:** Option B. AI soạn phiếu bình chọn từ các chuyến người đặt đã lọc; người đặt xem, sửa rồi tự gửi vào nhóm; AI đếm phiếu và nêu chuyến được chọn nhiều nhất; người đặt tự chọn chuyến cuối cùng.

**Đóng góp vào Human–AI Decision Table (cột B):**
- *Expectation:* trước khi tạo phiếu, nói rõ AI chỉ soạn và tổng hợp phiếu; AI không tự gửi, không giữ chỗ, không chốt vé hay thanh toán, và phiếu không bảo đảm cả nhóm đồng ý hay chuyến còn đủ chỗ.
- *Role & Agency:* AI soạn nháp khi người đặt bấm tạo phiếu và đếm phiếu khi có câu trả lời; người đặt duyệt, sửa, bấm gửi và tự chọn chuyến, kể cả chuyến khác chuyến nhiều phiếu nhất.
- *Evidence:* hiện giờ chạy, điểm đón, giá, số chỗ, số phiếu từng chuyến, ai đã/chưa trả lời và thời điểm cập nhật dữ liệu; cảnh báo khi chưa đủ phản hồi, khi hoà phiếu, và khi Ba Vì Xanh chỉ còn vừa đủ 3 chỗ.
- *Control & Recovery:* trước khi gửi thì sửa, bỏ bớt lựa chọn, tạo lại hoặc huỷ nháp; sau khi gửi thì chọn chuyến khác, gửi phiếu mới, hoặc quay về tự nhắn nhóm; có thể dừng mà không đặt vé.
- Viết Cost of Failure và phần quyền riêng tư của B.

**Prototype:** dựng [Option B](prototype/option-b.html) trong khung chung, dùng dữ liệu mẫu ở `common.js`; viết ghi chú điều phối cho B trong [prototype-link.md](prototype-link.md).

**Kiểm thử:** điều phối phiên thử với P2 theo thứ tự B → C → A, ghi phiếu [prototype-feedback-2A202603873.md](prototype-feedback-2A202603873.md).

**Hỗ trợ đồng đội:** qua phiên thử với P2, báo lại cho Minh 2 lỗi ở Option C (khi phiếu hoà, tin nhắc nói đang giữ chỗ trong khi màn hình báo chưa giữ; sau khi thanh toán vẫn hiện trạng thái giữ chỗ) và ghi lỗi "Quay lại phiếu" ở B để nhóm đưa vào phần tổng hợp.

*Có dùng Codex (OpenAI) để soạn cột B và dựng prototype B; đoạn này do Claude soạn lại từ cột B, lịch sử commit và phiếu feedback của Chủ, Chủ đồng ý. Chi tiết ở [ai-support-log.md](ai-support-log.md).*

### Hoàng Nhật Minh · 2A202603992
*Vào nhóm từ Lab 18, không tham gia phỏng vấn ở Lab 17. Tester của Minh (P3) là người mới, không phải người được phỏng vấn ở Lab 17.*

**Option phụ trách:** Option C. Sau khi phiếu đã gửi vào nhóm, nếu 24 giờ sau nhóm vẫn chưa trả lời đủ, AI tự giữ tạm chỗ ở chuyến được chọn nhiều nhất và tự nhắc bạn chưa trả lời. Người đặt theo dõi, có thể huỷ giữ chỗ, tắt nhắc hoặc đổi chuyến. Chốt chuyến và thanh toán do người đặt tự làm.

**Đóng góp vào Human–AI Decision Table (cột C):**
- *Expectation:* trước khi bật, có một thẻ nói rõ AI sẽ làm gì và khi nào (sau 24 giờ thì giữ chỗ và nhắc). Thẻ cũng nói rõ AI không làm gì: giữ chỗ chưa phải đã mua vé, chỉ giữ 15 phút rồi tự nhả, AI không thanh toán.
- *Role & Agency:* AI hỏi một lần lúc bật: người đặt duyệt điều kiện và nội dung tin nhắc, vì tin đã gửi thì không thu lại được. Sau đó AI tự giữ chỗ và tự gửi tin nhắc đã duyệt, vì giữ chỗ không mất tiền và tự nhả. Khi không đủ căn cứ (phiếu hoà, quá ít người trả lời, chuyến không đủ chỗ) thì AI hỏi lại. AI không thanh toán, không chốt chuyến.
- *Evidence:* nhật ký ghi từng việc AI đã làm kèm lý do, đồng hồ đếm ngược thời gian giữ, trạng thái từng bạn, nguyên văn tin đã nhắc, và cảnh báo khi chưa chắc chắn.
- *Control & Recovery:* dừng chế độ tự động, huỷ giữ chỗ, đổi chuyến, tắt hoặc sửa tin nhắc. Hết giờ thì chỗ tự nhả nhưng phiếu vẫn còn. Tắt chế độ thì quay về làm tay như B hoặc A mà không mất dữ liệu.
- Điền thêm Cost of Failure và phần rà soát dữ liệu của C. Chốt mốc 24 giờ, vì ở Lab 17 việc chốt kéo dài khoảng 2–3 ngày.

**Prototype:** dựng [Option C](prototype/option-c.html) gồm 3 màn, dùng chung khung và dữ liệu mẫu của nhóm. Có tính đến trường hợp phiếu hoà: AI không tự giữ chỗ mà hỏi người đặt.

**Hỗ trợ đồng đội:** bấm thử chéo Option A và B, tìm ra 2 chỗ tester có thể bị kẹt ở B: nút "Quay lại phiếu" ở màn 3 đóng luôn phiếu đã gửi, và cảnh báo chỗ của Ba Vì Xanh vẫn hiện khi chuyến này đã bị bỏ khỏi phiếu. Viết ghi chú điều phối cho Option C trong [prototype-link.md](prototype-link.md).

*Có dùng Claude (Claude Code) để soạn nháp cột C, viết code Option C và soạn đoạn này từ các việc đã làm. Chi tiết ở [ai-support-log.md](ai-support-log.md).*

---

## 5. Dữ liệu kiểm thử & Bài học

**Kịch bản thử nghiệm (Chặng 5):** [prototype-link.md → Kịch bản thử nghiệm](prototype-link.md#kịch-bản-thử-nghiệm-chặng-5--test-prompt--observation-focus) (câu hỏi bối cảnh, nhiệm vụ, 7 hành vi quan sát, 6 quy tắc điều phối, 3 câu hỏi cứu hộ). **Link thử:** https://daohuypj.github.io/K5-Track1-Day19-DuLichVui/prototype/

### 5.1 Tóm tắt từng phiên thử

| Người điều phối | Tester | Thứ tự thử | Dữ kiện quan sát chính |
|---|---|---|---|
| Đào Quang Huy | P1 (đã phỏng vấn ở Lab 17) · **cách thử:** gửi link có session (`prototype/?session=1`) cho người dùng thử, đưa ra những câu hỏi, người dùng trả lời thật lòng và gửi lại câu trả lời; prototype tự ghi các nút đã bấm | A → B → C (thực tế: A, B mở nhanh rồi thoát; sau đó A → B → C) | A: bấm "So sánh", trả lời câu AI hỏi vị trí của Nam ("Mỹ Đình"), không bấm "Đồng ý". B: tạo, sửa, gửi lại phiếu, dùng "Chọn chuyến khác"; **bấm "Chốt chuyến đã chọn" 11 lần**. C: bật tự giữ chỗ, đổi chuyến, quay lại; không chốt, không huỷ giữ chỗ. Chọn **C**: *"vì có thể giữ chỗ đợi phản hồi từ bạn"*. Chi tiết: [prototype-feedback-2A202603642.md](prototype-feedback-2A202603642.md) |
| Vũ Văn Chủ | P2 (đã phỏng vấn ở Lab 17) · quan sát trực tiếp | B → C → A | B: bấm "Tạo phiếu bình chọn"; dùng sửa và thu hồi phiếu; bấm "Quay lại phiếu" thì phiếu cũ bị đóng mà không báo trước, P2 lúng túng và người điều phối phải giải thích. C: dùng huỷ giữ chỗ; khi phiếu hoà, tin nhắc nói đang giữ chỗ trong khi màn hình báo chưa giữ; sau khi thanh toán vẫn hiện trạng thái giữ chỗ. A: bấm "So sánh", dùng đổi thứ tự và hoàn tác. Tạm chọn **B**: chấp nhận thêm bước duyệt và gửi phiếu để thấy phản hồi của nhóm. Chi tiết: [prototype-feedback-2A202603873.md](prototype-feedback-2A202603873.md) |
| Hoàng Nhật Minh | P3 (**tester mới**, không phải người được phỏng vấn ở Lab 17) | C → A → B | C: hỏi "Chỗ đã được giữ chưa"; bấm thanh toán khoảng 3 giây sau khi màn giữ chỗ hiện, dù có cảnh báo "Nam chưa xác nhận"; sau thanh toán màn giữ chỗ vẫn hiện đang giữ. A: hỏi "Muốn đặt chuyến xe thì cần làm như thế nào". B: bấm "Chốt chuyến đã chọn" 4 lần với 3 chuyến. Chọn **B**: sẵn sàng bỏ giữ chỗ và so sánh để dùng dễ hơn. Chi tiết: [prototype-feedback-2A202603992.md](prototype-feedback-2A202603992.md) |

### 5.2 Tổng hợp 3 phiên
*Bảng đầy đủ ở [group-feedback-synthesis.md](group-feedback-synthesis.md).*

**Next Change:** Ngay sau mỗi hành động quan trọng, hiện rõ trạng thái mới: bấm chốt xong thì nút khoá lại và hiện "Đã chốt Ba Vì Xanh"; thanh toán xong thì màn C đổi thành "Đã thanh toán, không còn giữ chỗ"; tin nhắc nói đúng với trạng thái thật trên màn hình. Lý do: cả 3 người đều vấp đúng chỗ này, và đây cũng là đề xuất của cả Huy, Chủ và Minh, mỗi người nhìn từ một option.

**Still Unproven:**
- **Người đặt vé có thật sự tin để AI giữ chỗ hay không** (ẩn số chính). P1 chọn C nhưng chưa từng chốt hay huỷ giữ chỗ ở C. P3 thanh toán sau 3 giây, không rõ có đọc cảnh báo "Nam chưa xác nhận" hay không.
- **Chờ bạn xác nhận có thật làm mất chỗ không** (ẩn số phụ). Cả 3 phiên đều dùng dữ liệu giả, chưa phiên nào kiểm chứng được điều này.
- *Giới hạn của chính các phiên thử:* P1 thử từ xa nên không quan sát được tester nghĩ gì. P3 là tester mới, chưa phỏng vấn ở Lab 17.

---

## 6. AI Support Log

*Chi tiết ở [ai-support-log.md](ai-support-log.md).*

- **Công cụ và người dùng:** Claude (Claude Code): Đào Quang Huy, Hoàng Nhật Minh · Codex (OpenAI): Vũ Văn Chủ.
- **AI hỗ trợ hiệu quả ở khâu:** hỏi gợi mở để thành viên tự chốt Hypothesis, 3 option và cột A của Decision Table; viết code HTML/CSS/JS cho 3 prototype và khung dùng chung; soạn kịch bản thử nghiệm theo đề; làm chế độ thử từ xa tự ghi thao tác khi không gặp trực tiếp được tester.
- **Điểm AI sai hoặc hời hợt, nhóm đã tự sửa:** dữ liệu mẫu ban đầu ghi "còn 2 chỗ" cho nhóm 3 người (đã đổi thành 3 chỗ); bố cục prototype ban đầu rối, phải lăn chuột, nút quay lại nhỏ và đặt sai chỗ (Huy góp ý từng điểm, đã sửa); bản nháp kịch bản test bỏ sót 6 quy tắc điều phối, 3 câu cứu hộ và lưu ý khi tester chưa từng trải qua bối cảnh (đã bổ sung theo đề); bản B đầu tiên nằm ngoài khung chung (đã chuyển vào `prototype/option-b.html`); bản nháp cột C thiếu số liệu cụ thể (Minh đã thêm). Chi tiết từng người ở [ai-support-log.md](ai-support-log.md).
