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
    "<p><b>Tình huống:</b> Bạn đặt vé xe khách cho nhóm <b>" + s.people + " người</b> (bạn, " +
    s.friends.map(function (f) { return f.name; }).join(", ") + ") đi <b>" + s.route + "</b>, <b>" + s.date + "</b>. " + s.agreed + "</p>" +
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

// ===== Ghi thao tác cho phiên thử từ xa (chỉ bật khi mở link có ?session=1) =====
// Ghi lại trang đã mở và nút đã bấm kèm thời gian, lưu trong trình duyệt của tester.
// Không gửi dữ liệu đi đâu: tester tự bấm "Sao chép kết quả" rồi dán gửi cho người điều phối.
(function () {
  var KEY_ON = "dlv_session_on", KEY_LOG = "dlv_session_log";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (/[?&]session=1/.test(location.search)) set(KEY_ON, "1");
  if (get(KEY_ON) !== "1") return;

  function readLog() { try { return JSON.parse(get(KEY_LOG) || "[]") || []; } catch (e) { return []; } }
  function add(type, text) {
    var log = readLog();
    log.push({ t: Date.now(), page: (location.pathname.split("/").pop() || "index.html") + (location.hash || ""), type: type, text: (text || "").replace(/\s+/g, " ").trim().slice(0, 80) });
    if (log.length > 600) log = log.slice(-600);
    set(KEY_LOG, JSON.stringify(log));
  }
  add("mở trang", document.title);
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("button, a, label, input, textarea") : null;
    if (!el || el.closest("#sessionPanel")) return;
    var txt = el.tagName === "INPUT" ? (el.type + " " + (el.closest("label") ? el.closest("label").innerText : el.value)) : (el.innerText || el.value || el.getAttribute("aria-label") || "");
    add(el.tagName === "TEXTAREA" ? "bấm vào ô nhập" : "bấm", txt);
  }, true);
  document.addEventListener("change", function (e) {
    if (e.target && e.target.tagName === "TEXTAREA" && !e.target.closest("#sessionPanel")) add("sửa nội dung ô nhập", e.target.value);
  }, true);

  window.renderSessionPanel = function (el) {
    if (!el) return;
    el.innerHTML =
      '<div class="card" style="border:2px solid var(--primary)">' +
      '<h2 style="margin-top:0">Thử xong cả 3 phương án? Trả lời 3 câu rồi gửi kết quả</h2>' +
      '<p class="muted">Trang đang ghi lại các nút bạn đã bấm và thời gian, chỉ lưu trên máy của bạn. Bấm "Sao chép kết quả" rồi dán vào Zalo gửi lại cho người điều phối.</p>' +
      '<p><b>1.</b> Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?</p><textarea id="sq1"></textarea>' +
      '<p><b>2.</b> Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?</p><textarea id="sq2"></textarea>' +
      '<p><b>3.</b> Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?</p><textarea id="sq3"></textarea>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary lg" id="sCopy">Sao chép kết quả</button>' +
      '<button class="link-btn" id="sReset">Xoá dữ liệu và thử lại từ đầu</button></div>' +
      '<p class="muted hidden" id="sCopied">Đã sao chép. Dán vào Zalo gửi cho người điều phối nhé.</p>' +
      '<textarea id="sOut" class="hidden" style="min-height:160px;margin-top:8px"></textarea>' +
      "</div>";
    function build() {
      var log = readLog(), t0 = log.length ? log[0].t : Date.now();
      function mmss(t) { var s = Math.round((t - t0) / 1000); return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2); }
      return "KẾT QUẢ PHIÊN THỬ (ghi tự động)\n\n" +
        "Câu 1 (chọn phương án nào, vì sao): " + document.getElementById("sq1").value + "\n" +
        "Câu 2 (tự làm khâu nào, giao AI khâu nào): " + document.getElementById("sq2").value + "\n" +
        "Câu 3 (còn lấn cấn gì): " + document.getElementById("sq3").value + "\n\n" +
        "NHẬT KÝ THAO TÁC (" + log.length + " dòng):\n" +
        log.map(function (x) { return "[" + mmss(x.t) + "] " + x.page + " · " + x.type + (x.text ? ": " + x.text : ""); }).join("\n");
    }
    document.getElementById("sCopy").addEventListener("click", function () {
      var txt = build(), out = document.getElementById("sOut");
      out.value = txt; out.classList.remove("hidden"); out.select();
      try { navigator.clipboard.writeText(txt); } catch (e) { try { document.execCommand("copy"); } catch (e2) {} }
      document.getElementById("sCopied").classList.remove("hidden");
    });
    document.getElementById("sReset").addEventListener("click", function () {
      if (!confirm("Xoá toàn bộ dữ liệu đã ghi và thử lại từ đầu?")) return;
      set(KEY_LOG, "[]"); location.href = "index.html?session=1";
    });
  };
})();
