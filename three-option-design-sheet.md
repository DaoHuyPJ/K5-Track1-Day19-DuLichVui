# Three-Option Design Sheet

> Chặng 2 (Comparison Contract, Distance Check) và Chặng 3 (Human–AI Decision Table).
> Mỗi người điền cột option mình phụ trách: **Huy → A · Chủ → B · Minh → C**, sau đó cả nhóm rà lại.

---

## 1. Ý tưởng lấy từ Solution Parking Lot (Lab 17)

| # | Hướng trong Parking Lot | Dùng cho option |
|---|---|---|
| — | *Hướng mới:* AI gợi ý tại chỗ khi người đặt hỏi (mức user-led còn thiếu trong Parking Lot) | **A** |
| 5 | Link bình chọn cho nhóm: gửi 2–3 lựa chọn vé vào nhóm chat, ai cũng chọn được, người lo vé chốt một chạm | **B** |
| 1 + 4 | Directive gốc (tự giữ chỗ) + giữ chỗ trong lúc chờ để kịp hỏi người đi cùng | **C** |

*Không dùng:* các hướng xoay quanh giá (#2 mốc giá tham khảo, #3 bảo đảm giá, #7 báo lịch sale), vì Insight 2 ở Lab 17 cho thấy với xe khách giá không phải điều khiến người dùng chần chừ.

---

## 2. Comparison Contract

### 🔒 Giữ nguyên ở cả 3 option (70%)

| Thành phần | Quyết định chung cho A / B / C |
|---|---|
| **Target User** | Người đứng ra đặt vé xe khách cho cả nhóm |
| **Situation** | Chuyến đi chung với 2 người bạn, đã lọc được 3 chuyến phù hợp |
| **Task** | Chốt được một chuyến mà cả nhóm cùng đồng ý |
| **Desired Outcome** | Có một chuyến được chốt, hợp giờ, điểm đón và mức giá cả nhóm đã thống nhất |
| **Content / Data Fixture** | Chuyến Hà Nội → Ba Vì, sáng thứ Bảy, 3 người, 3 nhà xe khác nhau ở giờ chạy, điểm đón, giá và số chỗ còn lại. Chuyến hợp nhất (Ba Vì Xanh) chỉ còn 3 chỗ, vừa đủ cho 3 người (để thăm dò ẩn số phụ: việc chờ có làm mất chỗ không). Dữ liệu cụ thể nằm trong `prototype/common.js`. *Dữ liệu giả lập, dựa theo câu chuyện thật của P1 ở Lab 17.* |

### 🔀 Khác nhau giữa A / B / C (30%)

| Tiêu chí | Option A · tự trị thấp | Option B · tự trị trung bình | Option C · tự trị cao |
|---|---|---|---|
| **Solution Mechanism** (cơ chế vận hành) | AI so sánh các chuyến khi người đặt hỏi | AI soạn phiếu bình chọn nhiều lựa chọn cho nhóm, rồi tổng hợp kết quả | AI tự giữ chỗ tạm và tự nhắc bạn chưa trả lời |
| **User Action** (người dùng làm gì) | Tự chọn chuyến, tự nhắn nhóm, tự chốt | Xem, sửa hoặc bỏ bớt lựa chọn trong phiếu; bấm gửi vào nhóm; chọn chuyến cuối cùng (lấy chuyến được chọn nhiều nhất hoặc chuyến khác) | Theo dõi trạng thái; huỷ giữ chỗ hoặc tắt nhắc nếu muốn; chốt chuyến và thanh toán |
| **AI Action** (AI làm gì) | So sánh giá, giờ, điểm đón; gợi ý điểm đón tiện cho cả nhóm; hỏi lại người đặt khi thiếu thông tin | Soạn phiếu từ các chuyến người đặt đã lọc; đếm phiếu và đưa ra chuyến được chọn nhiều nhất | Giữ chỗ tạm cho chuyến hợp nhất với cả nhóm trong lúc chờ; nhắc những bạn chưa trả lời khi gần hết thời gian giữ |
| **Trigger** (khi nào AI bắt đầu chạy) | Người đặt bấm hỏi | Người đặt bấm tạo phiếu | AI tự chạy khi phiếu đã gửi mà nhóm chưa trả lời đủ |
| **Primary Trade-off** (đánh đổi chính) | Yên tâm, toàn quyền, nhưng tốn công và chờ lâu | Nhóm trả lời nhanh hơn, vẫn kiểm soát, nhưng thêm một bước duyệt | Không lo mất chỗ, ít phải đôn đốc, nhưng phải tin AI giữ đúng chuyến và nhắn bạn bè thay mình |

**Giữ nguyên ở cả 3 option:** chốt chuyến và thanh toán luôn là việc của người đặt. AI không bao giờ tự trả tiền (Don't Act).

---

## 3. Distance Check

> Không được nhắc tới màu sắc, bố cục hay câu chữ giao diện.

- **Option A khác Option B ở chỗ:** ở A, người đặt tự liên lạc với nhóm và AI chỉ trả lời người đặt; ở B, AI soạn và tổng hợp phiếu bình chọn của cả nhóm.
- **Option B khác Option C ở chỗ:** ở B, AI chỉ làm khi người đặt bấm và không tác động gì tới vé; ở C, AI tự giữ chỗ và tự nhắn nhắc bạn bè mà không chờ người đặt bấm.
- **Option A khác Option C ở chỗ:** ở A, người đặt làm hết và AI không tác động ra bên ngoài; ở C, AI tự hành động với chỗ ngồi và với bạn bè, người đặt chỉ giám sát và duyệt.

---

## 4. Human–AI Decision Table (điểm tương tác then chốt)

| Trụ cột | Option A | Option B | Option C |
|---|---|---|---|
| **1. Expectation:** người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Ngay dưới ô hỏi AI có dòng ghi chú: *"AI so sánh các chuyến bạn đã chọn (giờ, điểm đón, đánh giá nhà xe, giá) và gợi ý điểm đón tiện cho cả nhóm. AI không nhắn nhóm, không giữ chỗ, không đặt vé."* Nút chính ghi rõ việc AI làm: **"So sánh các chuyến đã chọn"**. | ……… | ……… |
| **2. Role & Agency:** AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Act:** tự so sánh và xếp thứ tự các chuyến người đặt đã chọn (chỉ hiện thông tin, không tác động ra ngoài). **Ask:** hỏi *"Bạn có đồng ý với thứ tự này không?"*; người đặt đồng ý hoặc tự đổi thứ tự. **Don't Act:** chọn chuyến, nhắn nhóm, giữ chỗ, đặt vé đều do người đặt tự quyết. *Vì sao:* chọn chuyến cho cả nhóm liên quan tới tiền và lịch của nhiều người. | ……… | ……… |
| **3. Evidence:** căn cứ và độ bất định được giao diện thể hiện ra sao? | AI xếp thứ tự dựa trên dữ liệu đang có trên hệ thống (giờ chạy, điểm đón, đánh giá nhà xe, giá, số chỗ còn lại). Mỗi chuyến hiện kèm các dữ liệu này để người đặt tự đối chiếu. Khi thiếu dữ liệu, AI báo rõ, ví dụ: *"Nhà xe A hoặc B: chưa chắc chắn vì thiếu đánh giá"* hoặc *"chưa biết điểm đón nào gần nhóm hơn vì thiếu vị trí của các bạn"*. | ……… | ……… |
| **4. Control & Recovery:** người dùng sửa, hoàn tác, dừng và phục hồi khi AI sai bằng cách nào? | **Sửa:** tự kéo đổi thứ tự các chuyến, sửa điểm đón. **Bỏ qua:** tắt gợi ý của AI, tiếp tục tự chọn. **Hoàn tác:** quay lại thứ tự ban đầu trước khi AI xếp. **Làm tay:** nếu AI sai hẳn, người đặt quay về danh sách các chuyến để tự chọn; những chuyến đã chọn **không bị mất**. **Báo sai:** nút gửi phản hồi về hệ thống khi AI so sánh hoặc xếp sai. | ……… | ……… |

**Cost of Failure** (nếu AI sai thì người dùng mất gì, có dễ phát hiện không):
- **Option A:** AI ghi nhầm điểm đón, hoặc xếp lên đầu một chuyến gần hết chỗ, khiến người đặt có thể gửi nhầm chuyến cho nhóm. Lỗi này dễ thấy, vì thông tin từng chuyến hiện ngay cạnh nhau để người đặt tự đối chiếu.
- **Option B:** ………
- **Option C:** ………

### Rà soát dữ liệu và phản hồi (nếu có liên quan)
- **Tác động của phản hồi** (Like / Dislike có làm AI đổi ngay, lưu cho lần sau, hay chỉ gửi về đội kỹ thuật):
  - **Option A:** nút "Báo sai" gửi phản hồi về hệ thống (đội kỹ thuật) để sửa dữ liệu hoặc cách xếp; **không** làm thay đổi kết quả ngay trong phiên. Trong phiên, người đặt tự sửa bằng các nút ở dòng 4.
  - **Option B:** ………
  - **Option C:** ………
- **Quyền riêng tư** (dữ liệu cá nhân nào được dùng, người dùng có thể rút quyền hoặc xoá không): ………
