/* developer logo marquee — local data only.
   build 98: the seven approved developers, each logo trimmed of its own empty margin and
   sized to a common optical weight (--h is the height that gives every logo a similar area),
   and the hand-scroll no longer snaps back. */
window.LOGOBAR = [
  {"f": "u-palmhills.png", "a": "بالم هيلز", "p": "light", "s": "palmhills", "h": 63},
  {"f": "u-tmg.png", "a": "طلعت مصطفى", "p": "light", "s": "tmg", "h": 51},
  {"f": "u-sodic.png", "a": "سوديك", "p": "light", "s": "sodic", "h": 50},
  {"f": "u-amer.png", "a": "عامر جروب", "p": "light", "s": "amer", "h": 64},
  {"f": "u-mabanyedris.png", "a": "مباني ادريس", "p": "light", "s": "edris", "h": 57},
  {"f": "u-sabbour.png", "a": "صبور", "p": "light", "s": "sabbour", "h": 62},
  {"f": "u-orascom.png", "a": "أوراسكوم", "p": "light", "s": "orascom", "h": 46}
];

(function () {
  "use strict";
  var hosts = document.querySelectorAll("[data-logobar]");
  if (!hosts.length) return;
  var html = window.LOGOBAR.map(function (o) {
    return '<span class="lgitem" data-plate="' + o.p + '"><a href="projects.html#dev-' + o.s +
           '" title="مشاريع ' + o.a + ' في صفحة المشاريع المعتمدة">' +
           '<img src="assets/logos/' + o.f + '" style="--h:' + o.h + '" alt="' + o.a +
           '" loading="lazy" decoding="async"></a></span>';
  }).join("");
  for (var i = 0; i < hosts.length; i++) {
    var track0 = hosts[i].querySelector(".logotrack");
    if (track0) track0.innerHTML = html + html;
  }

  /* The band keeps its gentle auto-scroll; hovering pauses it and lets the visitor push the
     logos along by hand — wheel, trackpad or drag — faster than the auto pace, with a short
     glide after the release and no jump back to where it was. The content is duplicated, so
     the offset wraps at half the track; that half is re-measured as the logos load, which is
     what used to make the hand movement jump back to an earlier position. */
  Array.prototype.forEach.call(hosts, function (bar) {
    var track = bar.querySelector(".logotrack");
    if (!track) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var SPEED = 34;      /* px per second of auto-scroll */
    var MANUAL = 1.8;    /* hand movement counts more than the auto pace */
    var half = 0, offset = 0, paused = false, dragging = false, lastX = 0, last = 0;
    var vel = 0, moved = 0, lastMoveT = 0, suppressClick = false;

    function wrap() { if (half > 1) offset = ((offset % half) + half) % half; }
    function paint() { track.style.transform = "translateX(" + offset + "px)"; }
    function measure() {
      var w = track.scrollWidth / 2;
      if (w > 1) half = w;
      wrap();
      paint();
    }

    track.style.animation = "none";
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    window.setTimeout(measure, 250);
    window.setTimeout(measure, 1200);
    var imgs = track.querySelectorAll("img");
    for (var k = 0; k < imgs.length; k++) {
      if (!imgs[k].complete) {
        imgs[k].addEventListener("load", measure);
        imgs[k].addEventListener("error", measure);
      }
    }
    if (window.ResizeObserver) { new window.ResizeObserver(measure).observe(track); }

    function tick() {
      var now = Date.now();
      if (!last) last = now;
      var dt = Math.min(120, now - last) / 1000;
      last = now;
      if (reduce) return;
      if (Math.abs(vel) > 4) {
        offset += vel * dt;
        vel *= Math.pow(0.02, dt);
        wrap();
        paint();
      } else if (!paused && !dragging) {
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
      vel = 0;
      offset += d * MANUAL;
      wrap();
      paint();
    }, { passive: false });

    bar.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      moved = 0;
      vel = 0;
      lastX = e.clientX;
      lastMoveT = Date.now();
      paused = true;
      if (bar.setPointerCapture) { try { bar.setPointerCapture(e.pointerId); } catch (err) {} }
    });

    bar.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      lastX = e.clientX;
      if (!dx) return;
      moved += Math.abs(dx);
      var t = Date.now();
      var dtm = Math.max(8, t - lastMoveT) / 1000;
      lastMoveT = t;
      offset += dx * MANUAL;
      wrap();
      paint();
      vel = Math.max(-2400, Math.min(2400, (dx * MANUAL) / dtm));
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      paused = false;
      if (moved > 8) {
        suppressClick = true;
        window.setTimeout(function () { suppressClick = false; }, 350);
      }
    }
    bar.addEventListener("pointerup", endDrag);
    bar.addEventListener("pointercancel", endDrag);
    bar.addEventListener("pointerleave", endDrag);

    /* a drag that ends on top of a logo must not open the developer page */
    bar.addEventListener("click", function (e) {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }, true);
  });
})();
