// Dữ liệu mẫu dùng chung cho cả 3 option (Content / Data Fixture).
// Dữ liệu GIẢ LẬP, dựa theo câu chuyện thật của P1 ở Lab 17 (đi Ba Vì với nhóm bạn). Không sửa riêng cho một option.
window.FIXTURE = {
  scenario: {
    route: "Hà Nội → Ba Vì",
    date: "Sáng thứ Bảy",
    people: 3,
    friends: [
      { name: "Lan", area: "Cầu Giấy" },
      { name: "Nam", area: null } // Nam chưa chia sẻ vị trí, dùng để AI thể hiện "chưa chắc chắn"
    ],
    agreed: "Cả nhóm đã thống nhất: giá không quá 120.000đ/người, đi trước 8h sáng."
  },
  trips: [
    { id: "hc", operator: "Nhà xe Hùng Cường", time: "06:30", pickup: "Bến xe Mỹ Đình", price: 110000, rating: 4.2, reviews: 180, seats: 9 },
    { id: "bvx", operator: "Nhà xe Ba Vì Xanh", time: "07:15", pickup: "Cầu Giấy (gần ĐH Quốc gia)", price: 120000, rating: 4.6, reviews: 95, seats: 3 },
    { id: "mp", operator: "Nhà xe Minh Phát", time: "07:45", pickup: "Bến xe Hà Đông", price: 95000, rating: null, reviews: 0, seats: 14 }
  ]
};

window.fmtPrice = function (n) { return n.toLocaleString("vi-VN") + "đ"; };

window.tripFacts = function (t) {
  var rating = t.rating ? ("★ " + t.rating + " (" + t.reviews + " đánh giá)") : "Chưa có đánh giá";
  var seats = t.seats <= 3 ? '<span class="seats-low">Còn ' + t.seats + " chỗ</span>" : "Còn " + t.seats + " chỗ";
  return "Khởi hành " + t.time + " · Đón tại " + t.pickup + " · " + rating + " · " + seats;
};

// Màn hình bối cảnh chung (Màn 1): dùng y hệt ở A, B, C.
window.renderScenario = function (el) {
  var s = FIXTURE.scenario;
  el.innerHTML =
    '<div class="card scenario">' +
    "<p><b>Tình huống:</b> Bạn là người đứng ra đặt vé xe khách cho nhóm <b>" + s.people + " người</b> (bạn, " +
    s.friends.map(function (f) { return f.name; }).join(", ") + ") đi <b>" + s.route + "</b>, <b>" + s.date + "</b>.</p>" +
    "<p>" + s.agreed + "</p>" +
    "<p>Bạn đã lọc được 3 chuyến bên dưới.</p>" +
    '<p><b>Nhiệm vụ:</b> chốt được một chuyến mà cả nhóm cùng đồng ý.</p>' +
    "</div>";
};

window.renderTripList = function (el) {
  el.innerHTML = FIXTURE.trips.map(function (t) {
    return '<div class="card trip"><div><div class="name">' + t.operator + '</div><div class="facts">' + tripFacts(t) +
      '</div></div><div class="price">' + fmtPrice(t.price) + '<div class="muted">/người</div></div></div>';
  }).join("");
};

// Bật ghi chú cho người điều phối bằng ?facilitator=1
if (/[?&]facilitator=1/.test(location.search)) {
  document.addEventListener("DOMContentLoaded", function () { document.body.classList.add("show-facilitator"); });
}
