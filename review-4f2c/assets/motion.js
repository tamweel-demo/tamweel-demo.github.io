/* Tamweel demo — motion (reveal on scroll, counters, hero words, scroll progress)
   Everything runs on transform/opacity only, one IntersectionObserver, one rAF scroll loop. */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("anim");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* ---------- hero headline: word by word ---------- */
  document.querySelectorAll(".hero h1").forEach(function (h) {
    if (reduce) return;
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", words.join(" "));
    h.innerHTML = words
      .map(function (w, i) {
        return '<span class="w" aria-hidden="true" style="animation-delay:' + (90 + i * 65) + 'ms">' + w + "</span>";
      })
      .join(" ");
    h.classList.add("no-reveal");
  });

  /* ---------- reveal ---------- */
  var GROUPS = [
    ".hero > .wrap > *",
    ".stats .sgrid > *",
    ".nums .num",
    ".grid4 > *",
    ".grid3 > *",
    ".steps > *",
    ".sec-head",
    ".band",
    ".app-strip",
    ".blk > .wrap > .card",
    ".prod-hero > *",
    ".form-card",
    ".doclist > *"
  ];

  var io = hasIO
    ? new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            var el = en.target;
            el.classList.add("in");
            io.unobserve(el);
            window.setTimeout(function () {
              el.style.transitionDelay = "";
            }, 900);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
      )
    : null;

  function tagAll() {
    if (reduce) return;
    var seen = new Map();
    GROUPS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (el.classList.contains("reveal") || el.classList.contains("no-reveal")) return;
        if (el.closest(".phones")) return;
        var p = el.parentNode;
        var k = seen.get(p) || 0;
        seen.set(p, k + 1);
        el.classList.add("reveal");
        el.style.transitionDelay = Math.min(k, 5) * 70 + "ms";
        if (io) io.observe(el);
        else el.classList.add("in");
      });
    });
  }

  /* ---------- number counters ---------- */
  var counters = [];
  function collectCounters() {
    if (reduce) return;
    document.querySelectorAll(".stats b,.num b").forEach(function (el) {
      if (el.dataset.counted) return;
      var m = /^(\d+)(\D*)$/.exec(el.textContent.trim());
      if (!m) return;
      var target = parseInt(m[1], 10);
      var suffix = m[2] || "";
      if (!isFinite(target) || target < 10) return;
      el.dataset.counted = "1";
      el.dataset.target = String(target);
      el.dataset.suffix = suffix;
      el.textContent = "0" + suffix;
      counters.push(el);
    });
  }

  function runCount(el) {
    var target = parseInt(el.dataset.target, 10);
    var suffix = el.dataset.suffix || "";
    var dur = 900 + Math.min(500, target > 999 ? 400 : 0);
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  var cio = hasIO
    ? new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            cio.unobserve(en.target);
            runCount(en.target);
          });
        },
        { rootMargin: "0px 0px -5% 0px", threshold: 0.2 }
      )
    : null;

  function startCounters() {
    collectCounters();
    counters.forEach(function (el) {
      if (el.dataset.started) return;
      el.dataset.started = "1";
      if (cio) cio.observe(el);
      else runCount(el);
    });
  }

  /* ---------- scroll progress + header state ---------- */
  var bar = document.createElement("div");
  bar.id = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var hd = document.querySelector("header.site");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.pageYOffset || doc.scrollTop || 0;
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      if (hd) hd.classList.toggle("scrolled", y > 6);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  /* ---------- boot ---------- */
  function boot() {
    tagAll();
    startCounters();
    onScroll();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* pages that render cards later (units grid) call this */
  window.__animRefresh = function () {
    tagAll();
    startCounters();
  };


  /* numbers band entrance (statband) */
  (function () {
    var bands = document.querySelectorAll(".statband");
    if (!bands.length) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(bands, function (b) { b.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.05 });
    Array.prototype.forEach.call(bands, function (b) { io.observe(b); });
  })();

})();
