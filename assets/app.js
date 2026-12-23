/* Tamweel demo site — vanilla JS */
(function () {
  "use strict";

  var fmt = function (n) {
    return Math.round(n).toLocaleString("en-US");
  };

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      var h = document.querySelector("header.site");
      var open = h.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- calculator ---------- */
  function monthly(price, dpPct, years, ratePct) {
    var loan = price * (1 - dpPct / 100);
    var n = Math.max(1, Math.round(years * 12));
    var r = ratePct / 100 / 12;
    var m = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
    return { loan: loan, n: n, m: m };
  }

  function readNum(el, fallback) {
    var v = parseFloat(String(el.value).replace(/[^\d.]/g, ""));
    return isFinite(v) && v > 0 ? v : fallback;
  }

  document.querySelectorAll("[data-calc]").forEach(function (root) {
    var price = root.querySelector("[data-price]");
    var dp = root.querySelector("[data-dp]");
    var years = root.querySelector("[data-years]");
    var rate = root.querySelector("[data-rate]");
    var outM = root.querySelector("[data-out-monthly]");
    var outL = root.querySelector("[data-out-loan]");
    var outT = root.querySelector("[data-out-total]");
    var outI = root.querySelector("[data-out-interest]");

    function update() {
      var p = readNum(price, 3000000);
      var d = dp ? Math.min(90, readNum(dp, 20)) : 20;
      var y = readNum(years, 15);
      var rt = rate ? readNum(rate, 20) : 20;
      var res = monthly(p, d, y, rt);
      if (outM) outM.textContent = fmt(res.m);
      if (outL) outL.textContent = fmt(res.loan) + " ج.م";
      if (outT) outT.textContent = fmt(res.m * res.n) + " ج.م";
      if (outI) outI.textContent = fmt(res.m * res.n - res.loan) + " ج.م";
    }
    root.querySelectorAll("input").forEach(function (i) {
      i.addEventListener("input", update);
      i.addEventListener("change", update);
    });
    update();
  });

  /* ---------- units ---------- */
  var UNITS = [
    { t: "شاليه في سيزر باي، رأس الحكمة", loc: "الساحل الشمالي", type: "سكني", area: 110, price: 12000000, specs: "غرفتين نوم · حمامين · بحري", tag: "منشورة على موقع تمويل" },
    { t: "شقة في كمبوند رودس R7", loc: "العاصمة الإدارية الجديدة", type: "سكني", area: 150, price: 3000000, specs: "غرفتين نوم · كاش", tag: "منشورة على موقع تمويل" },
    { t: "شقة 120 م²", loc: "6 أكتوبر", type: "سكني", area: 120, price: 4200000, specs: "3 غرف · 2 حمام", tag: "مثال" },
    { t: "مكتب إداري 85 م²", loc: "الشيخ زايد", type: "إداري", area: 85, price: 5500000, specs: "تشطيب كامل · 2 مكتب", tag: "مثال" },
    { t: "محل تجاري 60 م²", loc: "القاهرة الجديدة", type: "تجاري", area: 60, price: 7800000, specs: "واجهة 6 متر · أرضي", tag: "مثال" },
    { t: "شقة 180 م²", loc: "الإسكندرية", type: "سكني", area: 180, price: 5100000, specs: "3 غرف · 3 حمام", tag: "مثال" }
  ];

  var grid = document.getElementById("units-grid");
  if (grid) {
    var chips = document.querySelectorAll("[data-filter]");
    var limit = parseInt(grid.getAttribute("data-limit") || "0", 10);
    var render = function (f) {
      var list = UNITS.filter(function (u) {
        return f === "الكل" || u.type === f;
      });
      if (limit) list = list.slice(0, limit);
      grid.innerHTML = list
        .map(function (u) {
          return (
            '<article class="unit">' +
            '<div class="ph" aria-hidden="true"><span class="tag">' + u.tag + "</span>" +
            '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>' +
            "</div>" +
            '<div class="bd"><h3>' + u.t + "</h3>" +
            '<p class="loc">' + u.loc + " · " + u.area + " م²</p>" +
            '<p class="specs">' + u.specs + "</p>" +
            '<p class="price">' + fmt(u.price) + " <small>جنيه</small></p>" +
            '<a class="btn ghost sm" href="calculator.html">احسب قسطها</a>' +
            "</div></article>"
          );
        })
        .join("");
    };
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        c.setAttribute("aria-pressed", "true");
        render(c.getAttribute("data-filter"));
        if (window.__animRefresh) window.__animRefresh();
      });
    });
    render("الكل");
    if (window.__animRefresh) window.__animRefresh();
  }

  /* ---------- pre-approval form ---------- */
  var form = document.getElementById("preapproval");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = false;
      var need = form.querySelectorAll("[required]");
      need.forEach(function (input) {
        var f = input.closest(".field");
        var ok = input.type === "checkbox" ? input.checked : String(input.value).trim() !== "";
        if (input.name === "mobile") ok = ok && /^01[0125]\d{8}$/.test(input.value.replace(/\s/g, ""));
        if (f) f.classList.toggle("bad", !ok);
        if (!ok) bad = true;
      });
      if (bad) {
        var first = form.querySelector(".field.bad input");
        if (first) first.focus();
        return;
      }
      var ref = "TM-2026-" + String(Math.floor(1000 + Math.random() * 8999));
      var name = (form.querySelector('[name="name"]').value || "").trim().split(" ")[0];
      var box = document.getElementById("form-wrap");
      box.innerHTML =
        '<div class="success" role="status"><h3>وصلنا طلبك يا ' + name + "</h3>" +
        "<p>ده نموذج تجريبي، مفيش بيانات اتبعتت لأي حد. في النسخة النهائية الطلب بيروح لفرع تمويل المختار، وحد من الفريق بيكلمك في خلال يومين عمل.</p>" +
        '<span class="ref">' + ref + "</span>" +
        '<p style="margin-top:16px"><a class="btn" href="calculator.html">احسب قسطك أثناء الانتظار</a></p></div>';
      box.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- year ---------- */
  var y = document.getElementById("yr");
  if (y) y.textContent = new Date().getFullYear();
})();
