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

  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shown = new WeakMap();

  /* number that counts up/down to its new value instead of snapping */
  function setNum(el, value, suffix) {
    if (!el) return;
    suffix = suffix || "";
    var from = shown.has(el) ? shown.get(el) : value;
    if (REDUCED || from === value) {
      el.textContent = fmt(value) + suffix;
      shown.set(el, value);
      return;
    }
    if (el.__raf) cancelAnimationFrame(el.__raf);
    var t0 = 0;
    var dur = 560;
    var step = function (now) {
      if (!t0) t0 = now;
      var pr = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - pr, 3);
      el.textContent = fmt(from + (value - from) * e) + suffix;
      if (pr < 1) {
        el.__raf = requestAnimationFrame(step);
      } else {
        el.__raf = 0;
        shown.set(el, value);
      }
    };
    el.__raf = requestAnimationFrame(step);
  }

  function readNum(el, fallback) {
    var v = parseFloat(String(el.value).replace(/[^\d.]/g, ""));
    return isFinite(v) && v > 0 ? v : fallback;
  }

  var QS = new URLSearchParams(location.search);
  var qPrice = parseInt((QS.get("price") || "").replace(/[^\d]/g, ""), 10);

  document.querySelectorAll("[data-calc]").forEach(function (root) {
    if (qPrice > 0) {
      var pin = root.querySelector("[data-price]");
      if (pin) pin.value = fmt(qPrice);
    }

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
      setNum(outM, res.m, "");
      setNum(outL, res.loan, " ج.م");
      setNum(outT, res.m * res.n, " ج.م");
      setNum(outI, res.m * res.n - res.loan, " ج.م");
    }
    var vbox = root.querySelector("[data-verify-box]");
    if (vbox) {
      var syncGate = function () {
        root.classList.toggle("verified", !!vbox.checked);
      };
      vbox.addEventListener("change", function () {
        syncGate();
        if (vbox.checked) update();
      });
      syncGate();
    }

    root.querySelectorAll("input").forEach(function (i) {
      i.addEventListener("input", update);
      i.addEventListener("change", update);
    });
    update();
  });

  /* ---------- units ---------- */
  var UNITS = [
    /* سكني */
    { n: "شاليه سيزر باي", loc: "رأس الحكمة · الساحل الشمالي", area: 110, price: 12000000, type: "سكني", specs: "غرفتين نوم · 2 حمام", img: "chalet", more: ["pool", "living"], pc: 6 },
    { n: "شقة كمبوند رودس R7", loc: "العاصمة الإدارية الجديدة", area: 150, price: 3000000, type: "سكني", specs: "غرفتين نوم · استلام فوري", img: "rhodes", more: ["living", "kitchen"], pc: 5 },
    { n: "شقة في 6 أكتوبر", loc: "الحي السابع · 6 أكتوبر", area: 120, price: 4200000, type: "سكني", specs: "3 غرف · 2 حمام", img: "october", more: ["kitchen", "bedroom"], pc: 4 },
    { n: "فيلا بالشيخ زايد", loc: "الشيخ زايد · الجيزة", area: 320, price: 18500000, type: "سكني", specs: "4 غرف · حديقة خاصة", img: "villa", more: ["pool", "living"], pc: 7 },
    { n: "شقة بإطلالة بحرية", loc: "سموحة · الإسكندرية", area: 180, price: 5100000, type: "سكني", specs: "3 غرف · 3 حمام", img: "alex", more: ["living", "bedroom"], pc: 4 },
    /* إداري */
    { n: "مكتب إداري", loc: "ذا لاين مول · الشيخ زايد", area: 85, price: 5500000, type: "إداري", specs: "تشطيب كامل · 2 مكتب", img: "office", more: ["offint", "cowork"], pc: 4 },
    { n: "مكتب في برج إداري", loc: "التجمع الخامس", area: 120, price: 8900000, type: "إداري", specs: "دور 7 · 3 مكاتب", img: "offtower", more: ["offint", "cowork"], pc: 5 },
    { n: "مكتب متشطب", loc: "الحي الحكومي · العاصمة", area: 95, price: 6300000, type: "إداري", specs: "جاهز للعمل · 2 مكتب", img: "offint", more: ["office", "cowork"], pc: 4 },
    { n: "مكتب كو-وركينج", loc: "وسط البلد · القاهرة", area: 60, price: 4100000, type: "إداري", specs: "8 مقاعد · إنترنت", img: "cowork", more: ["offint", "office"], pc: 4 },
    { n: "مكتب إداري كبير", loc: "مدينة نصر · عباس العقاد", area: 140, price: 7200000, type: "إداري", specs: "4 مكاتب · قاعة", img: "adminplaza", more: ["offint", "office"], pc: 6 },
    /* تجاري */
    { n: "محل تجاري", loc: "التجمع · القاهرة الجديدة", area: 60, price: 7800000, type: "تجاري", specs: "واجهة 6 متر · أرضي", img: "retail", more: ["shopstreet", "mall"], pc: 5 },
    { n: "وحدة داخل مول", loc: "مول أفنيوز · الشيخ زايد", area: 45, price: 6900000, type: "تجاري", specs: "أرضي · واجهة زجاج", img: "mall", more: ["mall2", "retail"], pc: 4 },
    { n: "محل على ناصية", loc: "مصر الجديدة", area: 70, price: 8400000, type: "تجاري", specs: "واجهتين · 5 متر", img: "corner", more: ["shopstreet", "retail"], pc: 4 },
    { n: "معرض تجاري", loc: "طريق الأوتوستراد", area: 160, price: 9600000, type: "تجاري", specs: "معرض · موقف خاص", img: "showroom", more: ["mall2", "retail"], pc: 5 },
    { n: "وحدة بمول كبير", loc: "سيتي ستارز · مدينة نصر", area: 55, price: 11200000, type: "تجاري", specs: "دور أول · تشطيب", img: "mall2", more: ["mall", "retail"], pc: 4 },
    { n: "محل بشارع تجاري", loc: "التجمع الأول", area: 90, price: 7300000, type: "تجاري", specs: "واجهة 8 متر · مخزن", img: "shopstreet", more: ["mall", "corner"], pc: 4 }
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
          var thumbs = u.more
            .map(function (m) {
              return '<img src="assets/units/' + m + '.jpg" alt="" loading="lazy">';
            })
            .join("");
          return (
            '<article class="unit">' +
            '<a class="ph" href="calculator.html?price=' + u.price + '&area=' + u.area + '">' +
            '<img src="assets/units/' + u.img + '.jpg" alt="' + u.n + '" loading="lazy">' +
            '<span class="pcount">' + u.pc + " صور</span></a>" +
            '<div class="thumbs">' + thumbs + "</div>" +
            '<div class="bd">' +
            '<h3 title="' + u.n + '">' + u.n + "</h3>" +
            '<p class="loc">' + u.loc + "</p>" +
            '<ul class="meta"><li>' + u.area + " م²</li><li>" + u.type + "</li><li>" + u.specs + "</li></ul>" +
            '<p class="price">' + fmt(u.price) + " <small>جنيه</small></p>" +
            '<a class="btn sm block" href="calculator.html?price=' + u.price + "&area=" + u.area + '">احسب قسطها</a>' +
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
        "<p>تم استلام طلبك، وحد من فريق تمويل هيكلمك في خلال يومين عمل.</p>" +
        '<span class="ref">' + ref + "</span>" +
        '<p style="margin-top:16px"><a class="btn" href="calculator.html">احسب قسطك أثناء الانتظار</a></p></div>';
      box.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- year ---------- */
  var y = document.getElementById("yr");
  if (y) y.textContent = new Date().getFullYear();
})();
