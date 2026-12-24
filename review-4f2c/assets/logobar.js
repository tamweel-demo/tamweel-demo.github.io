/* developer logo marquee — local data only */
/* build 97: the band carries only the 7 approved developers, and each logo opens the
   approved-projects page on that developer's card. */
window.LOGOBAR = [{"f": "official-palmhills.png", "a": "بالم هيلز", "p": "light", "s": "palmhills"}, {"f": "official-tmg.png", "a": "طلعت مصطفى", "p": "light", "s": "tmg"}, {"f": "official-sodic.png", "a": "سوديك", "p": "light", "s": "sodic"}, {"f": "official-amer.png", "a": "عامر جروب", "p": "light", "s": "amer"}, {"f": "mabanyedris.png", "a": "مباني ادريس", "p": "light", "s": "edris"}, {"f": "official-sabbour.png", "a": "صبور", "p": "light", "s": "sabbour"}, {"f": "official-orascom.png", "a": "أوراسكوم", "p": "light", "s": "orascom"}];

(function () {
  "use strict";
  var hosts = document.querySelectorAll("[data-logobar]");
  if (!hosts.length) return;
  var html = window.LOGOBAR.map(function (o) {
    return '<span class="lgitem" data-plate="' + o.p + '"><a href="projects.html#dev-' + o.s +
           '" title="مشاريع ' + o.a + ' في صفحة المشاريع المعتمدة">' +
           '<img src="assets/logos/' + o.f + '" alt="' + o.a + '" loading="lazy" decoding="async"></a></span>';
  }).join("");
  for (var i = 0; i < hosts.length; i++) {
    var track = hosts[i].querySelector(".logotrack");
    if (track) track.innerHTML = html + html;
  }

  /* build 96: the band keeps its gentle auto-scroll, but hovering pauses it and lets the
     visitor push the logos along by hand — trackpad, mouse wheel or drag — faster than the
     auto pace. The content is duplicated, so the offset simply wraps at half the track. */
  Array.prototype.forEach.call(hosts, function (bar) {
    var track = bar.querySelector(".logotrack");
    if (!track) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var SPEED = 22;      /* px per second, close to the old 78s loop */
    var MANUAL = 1.8;    /* hand movement counts more than the auto pace */
    var half = 0, offset = 0, paused = false, dragging = false, lastX = 0, last = 0;

    function measure() {
      half = track.scrollWidth / 2;
      if (!half) half = 1;
    }
    function wrap() {
      if (!half) return;
      offset = ((offset % half) + half) % half;
    }
    function paint() {
      track.style.transform = "translateX(" + offset + "px)";
    }
    track.style.animation = "none";
    measure();
    window.addEventListener("resize", function () { measure(); paint(); });

    function tick() {
      var now = Date.now();
      if (!last) last = now;
      var dt = Math.min(120, now - last) / 1000;
      last = now;
      if (!reduce && !paused && !dragging) {
        offset += SPEED * dt;
        wrap();
        paint();
      }
    }
    window.setInterval(tick, 30);

    bar.addEventListener("mouseenter", function () { paused = true; });
    bar.addEventListener("mouseleave", function () { paused = false; });
    bar.addEventListener("focusin", function () { paused = true; });
    bar.addEventListener("focusout", function () { paused = false; });

    bar.addEventListener("wheel", function (e) {
      var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      e.preventDefault();
      paused = true;
      offset += d * MANUAL;
      wrap();
      paint();
    }, { passive: false });

    bar.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      lastX = e.clientX;
      paused = true;
      if (bar.setPointerCapture) { try { bar.setPointerCapture(e.pointerId); } catch (err) {} }
    });
    bar.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      lastX = e.clientX;
      offset += dx * MANUAL;
      wrap();
      paint();
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      paused = false;
    }
    bar.addEventListener("pointerup", endDrag);
    bar.addEventListener("pointercancel", endDrag);
    bar.addEventListener("pointerleave", endDrag);
  });
})();
