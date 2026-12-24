(function(){document.documentElement.classList.add("js");})();
/* Tamweel journey preview — shared site logic (no network calls at all) */
(function () {
  "use strict";

  var KEY = "tw-preview-v1";
  var RATE = 21; // نسبة افتراضية للنموذج فقط

  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
  function num(v, d) {
    var x = parseFloat(String(v).replace(/[^\d.]/g, ""));
    return isFinite(x) && x > 0 ? x : d;
  }

  function pay(price, dpPct, years, ratePct) {
    var loan = price * (1 - dpPct / 100);
    var n = Math.max(1, Math.round(years * 12));
    var r = ratePct / 100 / 12;
    var m = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
    return { loan: loan, n: n, m: m, total: m * n, interest: m * n - loan };
  }

  function schedule(loan, n, ratePct) {
    var r = ratePct / 100 / 12, bal = loan, m = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
    var rows = [];
    for (var i = 1; i <= n; i++) {
      var int = bal * r, pr = m - int;
      bal = Math.max(0, bal - pr);
      rows.push({ i: i, m: m, int: int, pr: pr, bal: bal });
    }
    return rows;
  }

  window.TW = { fmt: fmt, num: num, pay: pay, schedule: schedule, RATE: RATE, KEY: KEY };

  /* mobile nav — delegated on document so the toggle keeps working after the page comes
     back from the back/forward cache (build 90: on iOS the drawer could stay "open" off-screen
     and swallow taps, so the menu looked dead until a full reload). */
  function navClose() {
    var h = document.querySelector("header.site");
    if (h) h.classList.remove("open");
    var b = document.querySelector(".burger");
    if (b) b.setAttribute("aria-expanded", "false");
  }
  document.addEventListener("click", function (e) {
    var burger = e.target && e.target.closest ? e.target.closest(".burger") : null;
    if (!burger) return;
    var h = document.querySelector("header.site");
    if (!h) return;
    var open = h.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  window.addEventListener("pageshow", function () { navClose(); });
  window.addEventListener("pagehide", function () { navClose(); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") navClose();
  });

  /* any inline mini calculator: [data-calc] */
  document.querySelectorAll("[data-calc]").forEach(function (root) {
    var price = root.querySelector("[data-price]");
    var dp = root.querySelector("[data-dp]");
    var years = root.querySelector("[data-years]");
    var rateEl = root.querySelector("[data-rate]");
    var outM = root.querySelector("[data-out-monthly]");
    var outL = root.querySelector("[data-out-loan]");
    var outT = root.querySelector("[data-out-total]");
    var outI = root.querySelector("[data-out-interest]");
    function update() {
      var res = pay(num(price && price.value, 2500000), Math.min(90, num(dp && dp.value, 20)), num(years && years.value, 12), rateEl ? num(rateEl.value, RATE) : RATE);
      if (outM) outM.textContent = fmt(res.m);
      if (outL) outL.textContent = fmt(res.loan) + " ج.م";
      if (outT) outT.textContent = fmt(res.total) + " ج.م";
      if (outI) outI.textContent = fmt(res.interest) + " ج.م";
    }
    root.querySelectorAll("input").forEach(function (i) {
      i.addEventListener("input", update);
      i.addEventListener("change", update);
    });
    update();
  });

  /* product fact-sheet examples: [data-ex] with data-price / data-dp / data-years */
  document.querySelectorAll("[data-ex]").forEach(function (el) {
    var p = parseFloat(el.getAttribute("data-price")),
      d = parseFloat(el.getAttribute("data-dp")),
      y = parseFloat(el.getAttribute("data-years")),
      rate = parseFloat(el.getAttribute("data-rate") || RATE);
    var res = pay(p, d, y, rate);
    el.innerHTML = "وحدة بـ <b>" + fmt(p) + " ج.م</b>، مقدم <b>" + d + "%</b> (" + fmt(p * d / 100) + " ج.م)، على <b>" + y + " سنة</b> بنسبة " + rate + "% تناقصي &larr; القسط الشهري <b>" + fmt(res.m) + " ج.م</b>، وإجمالي المدفوع <b>" + fmt(res.total) + " ج.م</b>.";
  });

  /* projects filter */
  var projGrid = document.getElementById("proj-grid");
  if (projGrid) {
    var cards = Array.prototype.slice.call(projGrid.querySelectorAll("[data-dev]"));
    var dev = document.getElementById("f-dev"),
      area = document.getElementById("f-area"),
      type = document.getElementById("f-type"),
      sort = document.getElementById("f-sort"),
      count = document.getElementById("proj-count");
    function apply() {
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (!dev.value || c.getAttribute("data-dev") === dev.value) &&
          (!area.value || c.getAttribute("data-area") === area.value) &&
          (!type.value || c.getAttribute("data-type") === type.value);
        c.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      if (count) count.textContent = shown;
    }
    if (sort) {
      sort.addEventListener("change", function () {
        var list = cards.slice().sort(function (a, b) {
          var av = parseFloat(a.getAttribute("data-price")), bv = parseFloat(b.getAttribute("data-price"));
          return sort.value === "asc" ? av - bv : bv - av;
        });
        list.forEach(function (c) { projGrid.appendChild(c); });
      });
    }
    [dev, area, type].forEach(function (s) { if (s) s.addEventListener("change", apply); });
    apply();
  }

  /* ---------- calculator page ---------- */
  var calcPage = document.getElementById("calc-page");
  if (calcPage) {
    var cPrice = document.getElementById("c-price"),
      cDp = document.getElementById("c-dp"),
      cYears = document.getElementById("c-years"),
      cRate = document.getElementById("c-rate"),
      sCount = document.getElementById("s-count"),
      sMonthly = document.getElementById("s-monthly"),
      sYearly = document.getElementById("s-yearly"),
      sTerm = document.getElementById("s-term");

    var qs = new URLSearchParams(location.search);
    if (qs.get("price")) cPrice.value = fmt(parseFloat(qs.get("price")));
    if (qs.get("dp")) cDp.value = qs.get("dp");
    if (qs.get("years")) cYears.value = qs.get("years");

    function render() {
      var p = num(cPrice.value, 2500000),
        d = Math.min(90, num(cDp.value, 20)),
        y = num(cYears.value, 12),
        rt = num(cRate.value, RATE);
      var res = pay(p, d, y, rt);
      document.getElementById("r-monthly").textContent = fmt(res.m);
      document.getElementById("r-loan").textContent = fmt(res.loan) + " ج.م";
      document.getElementById("r-dp").textContent = fmt(p * d / 100) + " ج.م";
      document.getElementById("r-total").textContent = fmt(res.total) + " ج.م";
      document.getElementById("r-interest").textContent = fmt(res.interest) + " ج.م";
      document.getElementById("r-months").textContent = res.n;
      if (sCount) sCount.textContent = res.n + " قسط";
      if (sMonthly) sMonthly.textContent = fmt(res.m) + " ج.م";
      if (sYearly) sYearly.textContent = fmt(res.m * 12) + " ج.م";
      if (sTerm) sTerm.textContent = y + " سنة";
      var link = document.getElementById("calc-cta");
      link.setAttribute("href", "apply.html?price=" + Math.round(p) + "&dp=" + d + "&years=" + y + "&monthly=" + Math.round(res.m) + "&loan=" + Math.round(res.loan));
      document.getElementById("calc-note").textContent = "الخطة دي محفوظة في الطلب اللي هتقدمه: نفس السعر ونفس المقدم ونفس المدة.";
    }
    [cPrice, cDp, cYears, cRate].forEach(function (i) {
      i.addEventListener("input", render);
      i.addEventListener("change", render);
    });
    render();

    document.getElementById("print-plan").addEventListener("click", function () { window.print(); });
  }

  /* ---------- apply page ---------- */
  var applyPage = document.getElementById("apply-page");
  if (applyPage) {
    var qs2 = new URLSearchParams(location.search);
    var price = parseFloat(qs2.get("price") || "2500000");
    var dp = parseFloat(qs2.get("dp") || "20");
    var years = parseFloat(qs2.get("years") || "12");
    var monthly = parseFloat(qs2.get("monthly") || "0");
    if (!monthly) monthly = pay(price, dp, years, RATE).m;
    document.getElementById("ap-summary").innerHTML =
      "السعر <b>" + fmt(price) + " ج.م</b> · المقدم <b>" + dp + "%</b> · المدة <b>" + years + " سنة</b> · القسط التقديري <b>" + fmt(monthly) + " ج.م</b>";
    document.getElementById("ap-price").value = fmt(price);
    document.getElementById("ap-dp").value = dp;
    document.getElementById("ap-years").value = years;

    var DOCS = {
      employee: [
        ["بطاقة الرقم القومي (وش وضهر)", "الاسم والعنوان والرقم القومي"],
        ["إفادة مفردات مرتب أو تحويل الراتب", "آخر 3 شهور"],
        ["كشف حساب بنكي", "آخر 3 شهور"],
        ["إثبات محل السكن", "عقد إيجار أو ملكية أو فاتورة مرافق"],
        ["عرض سعر الوحدة من المطور", "أو صورة العقد الابتدائي"]
      ],
      business: [
        ["بطاقة الرقم القومي (وش وضهر)", "الاسم والعنوان والرقم القومي"],
        ["السجل التجاري والبطاقة الضريبية", "ساري"],
        ["كشف حساب بنكي للشركة", "آخر 6 شهور"],
        ["إقرار ضريبي أو إقرار دخل", "آخر سنة"],
        ["عرض سعر الوحدة من المطور", "أو صورة العقد الابتدائي"]
      ],
      company: [
        ["السجل التجاري والبطاقة الضريبية", "ساري"],
        ["محضر تأسيس الشركة وآخر تعديل", "صورة معتمدة"],
        ["كشوف حساب بنكية", "آخر 6 شهور"],
        ["القوائم المالية", "آخر سنتين"],
        ["إثبات سداد الضرائب", "آخر سنة"],
        ["عرض سعر الوحدة أو محفظة وحدات", "من المطور"]
      ]
    };

    var segBtns = document.querySelectorAll("#doc-seg button");
    var docList = document.getElementById("doc-list");
    function paintDocs(kind) {
      docList.innerHTML = DOCS[kind].map(function (d, i) {
        return "<li class='doc' data-i='" + i + "'><div><b>" + d[0] + "</b><span>" + d[1] + "</span></div>" +
          "<button class='btn ghost sm' data-up>ارفع صورة</button><span class='tag' data-st>مطلوب</span></li>";
      }).join("");
    }
    segBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        segBtns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        paintDocs(b.getAttribute("data-kind"));
        updateCount();
      });
    });
    paintDocs("employee");

    docList.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-up]");
      if (!btn) return;
      var li = btn.closest(".doc");
      var st = li.querySelector("[data-st]");
      if (li.getAttribute("data-done") === "1") return;
      li.setAttribute("data-done", "1");
      btn.textContent = "تم الرفع";
      btn.disabled = true;
      st.className = "tag live";
      st.textContent = "مرفوع (تجريبي)";
      updateCount();
    });

    function updateCount() {
      var all = docList.querySelectorAll(".doc").length;
      var done = docList.querySelectorAll(".doc[data-done='1']").length;
      document.getElementById("doc-count").textContent = done + " من " + all + " مرفوع";
      var bar = document.getElementById("doc-bar");
      if (bar) bar.style.width = Math.round((done / all) * 100) + "%";
    }
    updateCount();

    var form = document.getElementById("ap-form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("ap-name");
      var phone = document.getElementById("ap-phone");
      var ok = true;
      [name, phone].forEach(function (f) {
        var bad = !f.value.trim() || (f === phone && f.value.replace(/\D/g, "").length < 8);
        f.closest(".field").classList.toggle("bad", bad);
        if (bad) ok = false;
      });
      if (!ok) return;
      var ref = "TW-" + Math.floor(100000 + Math.random() * 899999);
      var data = {
        ref: ref,
        name: name.value.trim(),
        price: price, dp: dp, years: years, monthly: monthly,
        docsDone: docList.querySelectorAll(".doc[data-done='1']").length,
        docsAll: docList.querySelectorAll(".doc").length,
        kind: (document.querySelector("#doc-seg button[aria-pressed='true']") || {}).getAttribute ? document.querySelector("#doc-seg button[aria-pressed='true']").getAttribute("data-kind") : "employee",
        ts: new Date().toISOString()
      };
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (err) {}
      document.getElementById("ap-form-wrap").style.display = "none";
      var g = document.getElementById("ap-form-wrap").parentElement;
      if (g && g.classList.contains("grid2")) g.style.gridTemplateColumns = "1fr";
      var done = document.getElementById("ap-done");
      done.style.display = "block";
      document.getElementById("ap-ref").textContent = ref;
      document.getElementById("ap-app-link").setAttribute("href", "app.html#/journey?ref=" + ref);
      done.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }


  /* numbers band entrance */
  (function () {
    var bands = document.querySelectorAll(".statband");
    if (!bands.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      bands.forEach(function (b) { b.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.25 });
    bands.forEach(function (b) { io.observe(b); });
  })();



  /* reveal on scroll for [data-rv] */
  (function () {
    var els = document.querySelectorAll("[data-rv]");
    if (!els.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(els, function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    Array.prototype.forEach.call(els, function (e) { io.observe(e); });
  })();

})();

/* bust the 10-minute GitHub Pages HTML cache: version internal page links */
(function () {
  var V = "42";
  Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
    var h = a.getAttribute("href");
    if (!h || /^(https?:|mailto:|tel:|#)/.test(h)) return;
    if (!/\.html(\?|#|$)/.test(h)) return;
    if (/[?&]v=/.test(h)) return;
    var parts = h.split("#");
    var base = parts[0], hash = parts[1] ? "#" + parts[1] : "";
    /* keep an existing query string intact: projects.html?proj=X must stay a valid query */
    a.setAttribute("href", base + (base.indexOf("?") > -1 ? "&" : "?") + "v=" + V + hash);
  });
})();

/* products carousel */
(function () {
  var track = document.getElementById("pslides");
  if (!track) return;
  var slides = [].slice.call(track.querySelectorAll(".prod"));
  var dots = document.getElementById("p-dots");
  var prev = document.getElementById("p-prev"), next = document.getElementById("p-next");
  if (dots) {
    dots.innerHTML = slides.map(function (s, i) {
      return '<button class="pdot' + (i === 0 ? " on" : "") + '" type="button" aria-label="المنتج ' + (i + 1) + '"></button>';
    }).join("");
  }
  var dotEls = dots ? [].slice.call(dots.children) : [];
  var pInstant = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* build 95: endless loop — past the last product wraps to the first, before the first wraps
     to the last, same as the team carousel. */
  function go(i) {
    var n = slides.length;
    i = ((i % n) + n) % n;
    if (pInstant) {
      var was = track.style.scrollBehavior;
      track.style.scrollBehavior = "auto";
      slides[i].scrollIntoView({ block: "nearest", inline: "center" });
      track.style.scrollBehavior = was;
    } else {
      slides[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    dotEls.forEach(function (d, k) { d.classList.toggle("on", k === i); });
  }
  function current() {
    var mid = track.getBoundingClientRect().left + track.clientWidth / 2;
    var best = 0, bestD = Infinity;
    slides.forEach(function (s, i) {
      var r = s.getBoundingClientRect();
      var d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }
  if (next) next.addEventListener("click", function () { go(current() + 1); });
  if (prev) prev.addEventListener("click", function () { go(current() - 1); });
  dotEls.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") go(current() + 1);
    if (e.key === "ArrowRight") go(current() - 1);
  });
})();

/* build 56: one job card expanded at a time */
(function () {
  var ds = [].slice.call(document.querySelectorAll("details.jmore"));
  if (!ds.length) return;
  ds.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      ds.forEach(function (o) { if (o !== d && o.open) o.open = false; });
    });
  });
})();

/* build 93: «فريقنا» carousel on phones — arrows, dots and native swipe, same behaviour
   as the products carousel. Above 560px the section stays the four-up grid. */
(function () {
  var track = document.getElementById("team-track");
  if (!track) return;
  var slides = [].slice.call(track.querySelectorAll(".tcard"));
  if (!slides.length) return;
  var prev = document.getElementById("t-prev"), next = document.getElementById("t-next");
  var dots = document.getElementById("t-dots");
  if (dots) {
    dots.innerHTML = slides.map(function (s, i) {
      return '<button class="pdot' + (i === 0 ? " on" : "") + '" type="button" aria-label="العضو ' + (i + 1) + '"></button>';
    }).join("");
  }
  var dotEls = dots ? [].slice.call(dots.children) : [];
  function setDot(i) { dotEls.forEach(function (d, k) { d.classList.toggle("on", k === i); }); }
  function current() {
    var mid = track.getBoundingClientRect().left + track.clientWidth / 2;
    var best = 0, bestD = Infinity;
    slides.forEach(function (s, i) {
      var r = s.getBoundingClientRect();
      var d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }
  var instant = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var animating = false, animTimer = null;
  /* build 95: endless loop — next on the last member wraps to the first, previous on the
     first wraps to the last, so there are no dead ends. */
  function go(i) {
    var n = slides.length;
    i = ((i % n) + n) % n;
    animating = true;
    clearTimeout(animTimer);
    animTimer = setTimeout(function () { animating = false; }, 700);
    if (instant) {
      /* the track carries CSS scroll-behavior:smooth, which "auto" would honour — force a jump */
      var was = track.style.scrollBehavior;
      track.style.scrollBehavior = "auto";
      slides[i].scrollIntoView({ block: "nearest", inline: "center" });
      track.style.scrollBehavior = was;
    } else {
      slides[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    setDot(i);
  }
  if (next) next.addEventListener("click", function () { go(current() + 1); });
  if (prev) prev.addEventListener("click", function () { go(current() - 1); });
  dotEls.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
  var timer = null;
  track.addEventListener("scroll", function () {
    if (animating) return;
    clearTimeout(timer);
    timer = setTimeout(function () { setDot(current()); }, 90);
  });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") go(current() + 1);
    if (e.key === "ArrowRight") go(current() - 1);
  });
})();
