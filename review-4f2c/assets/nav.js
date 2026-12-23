/* dropdown navigation: hover on desktop, tap-to-expand inline on mobile */
(function () {
  "use strict";
  var items = document.querySelectorAll(".navitem.has-sub");
  if (!items.length) return;

  Array.prototype.forEach.call(items, function (item) {
    var btn = item.querySelector(".navtoggle");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      Array.prototype.forEach.call(items, function (other) {
        if (other !== item) {
          other.classList.remove("open");
          var b = other.querySelector(".navtoggle");
          if (b) b.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".navitem.has-sub")) return;
    Array.prototype.forEach.call(items, function (item) {
      item.classList.remove("open");
      var b = item.querySelector(".navtoggle");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    Array.prototype.forEach.call(items, function (item) { item.classList.remove("open"); });
  });
})();
