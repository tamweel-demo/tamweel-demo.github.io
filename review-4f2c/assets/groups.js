/* build 78: approved-projects block data + render.
   Moved out of projects.html into its own file: the page ships a CSP (script-src 'self')
   that blocks inline <script>, which is why the block rendered empty with 0 counters. */
var APPROVED_URL = "https://tamweel-mortgage.com/ar/%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D8%AA%D9%85%D8%AF%D8%A9/";
/* build 97: stable slug per developer, shared with the home logo marquee (logobar.js)
   so a logo tap can open this page on the right card. */
var SLUG = {"طلعت مصطفى": "tmg", "عامر جروب": "amer", "مباني ادريس": "edris", "أوراسكوم": "orascom", "بالم هيلز": "palmhills", "صبور": "sabbour", "سوديك": "sodic"};
var LOGOS = {"بالم هيلز": {"f": "official-palmhills.png", "plate": "light"}, "اعمار": {"f": "emaar-misr.svg", "plate": "dark"}, "طلعت مصطفى": {"f": "official-tmg.png", "plate": "light"}, "كليوباترا جروب": {"f": "official-cleopatra.png", "plate": "light"}, "دره": {"f": "dorra.png", "plate": "light"}, "ماونتن فيو": {"f": "mountain-view.png", "plate": "light"}, "سوديك": {"f": "official-sodic.png", "plate": "light"}, "الصفا": {"f": "elsafwa.png", "plate": "light"}, "مرسيليا": {"f": "marseilia.png", "plate": "dark"}, "عامر جروب": {"f": "official-amer.png", "plate": "light"}, "الكرمة": {"f": "alkarma.jpg", "plate": "light"}, "أزاد": {"f": "azad.png", "plate": "light"}, "دريم لاند": {"f": "bahgat.png", "plate": "light"}, "جاردن سيتي للاستثمار": {"f": "gardencity.png", "plate": "light"}, "الجزيرة": {"f": "guezira.png", "plate": "light"}, "أي جي أي": {"f": "igi.png", "plate": "light"}, "مباني ادريس": {"f": "mabanyedris.png", "plate": "light"}, "ميراد": {"f": "mirad.png", "plate": "light"}, "ترافكو": {"f": "travco.png", "plate": "light"}, "صبور": {"f": "official-sabbour.png", "plate": "light"}, "سوان ليك": {"f": "hassan-allam.svg", "plate": "light"}, "نيو جيزه": {"f": "newgiza.png", "plate": "dark"}, "أوراسكوم": {"f": "official-orascom.png", "plate": "light"}, "مطاوع جروب": {"f": "mg-developments.png", "plate": "light"}, "رامو": {"f": "ramo-group.png", "plate": "light"}};
var GROUPS = [{"c": "طلعت مصطفى", "p": ["الرحاب", "مدينتى", "سيليا", "الماي فير", "الربوة"]}, {"c": "عامر جروب", "p": ["بورتو أكتوبر", "بورتو بيراميدز", "بورتو ريزيدينس", "بورتو سعيد", "بورتو كايرو ميديكال سنتر", "بورتو مارينا", "بورتو نيو كايرو", "بورتو السخنة", "بورتو مطروح", "جولف بورتو السخنة", "جولف بورتو مارينا", "بورتو ثاوث بيتش", "توب ناينتي", "مشروع ( مييتنج بوينت )"]}, {"c": "مباني ادريس", "p": ["جرين 5"]}, {"c": "أوراسكوم", "p": ["الجونة", "مارينا أبو تيج"]}, {"c": "بالم هيلز", "p": ["بالم باركس", "بالم هيلز- قطامية اكستنشن", "بالم هيلز- قطامية", "جولف اكستنشن", "جولف بالم هيلز", "فيليدج جاردنز قطامية", "هاسيندا باي"]}, {"c": "صبور", "p": ["داره جاردنز"]}, {"c": "سوديك", "p": ["بيفرلي هيلز", "فورتي ويست", "أكتوبر بلازا", "اليجريا", "ويست تاون", "بوليجون", "ايست تاون", "فيليت"]}];

(function () {
  "use strict";
  var host = document.getElementById("groups");
  if (!host) return;
  var q = document.getElementById("q") || { value: "" };
  var sort = document.getElementById("sort") || { value: "site", addEventListener: function () {} };
  var list = GROUPS.slice();
  /* build 88: six companies per page, then a pager in the same style as the units page */
  var PAGE = 6;
  var page = 1;
  var pagerEl = document.getElementById("groups-pager");

  function renderPager(pages) {
    if (!pagerEl) return;
    if (pages <= 1) { pagerEl.hidden = true; pagerEl.innerHTML = ""; return; }
    pagerEl.hidden = false;
    var html = '<button type="button" data-page="' + (page - 1) + '"' + (page === 1 ? " disabled" : "") + ' aria-label="الصفحة السابقة">السابق</button>';
    for (var n = 1; n <= pages; n++) {
      html += '<button type="button" data-page="' + n + '"' + (n === page ? ' aria-current="page"' : "") + ' aria-label="صفحة ' + n + '">' + n + "</button>";
    }
    html += '<button type="button" data-page="' + (page + 1) + '"' + (page === pages ? " disabled" : "") + ' aria-label="الصفحة التالية">التالي</button>';
    pagerEl.innerHTML = html;
  }

  function initials(name) {
    var w = name.replace(/[()،,]/g, " ").split(/\s+/).filter(Boolean);
    return (w[0] || "").slice(0, 1) + (w[1] ? w[1].slice(0, 1) : "");
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  /* build 81: Arabic count wording — 1 مشروع معتمد, 2 مشروعان معتمدان, 3-10 مشاريع معتمدة, 11+ مشروع معتمد */
  function projCount(n) {
    if (n === 2) return "مشروعان معتمدان";
    if (n >= 3 && n <= 10) return n + " مشاريع معتمدة";
    return n + " مشروع معتمد";
  }

  function render(keepPage) {
    var term = (q.value || "").trim();
    var items = list.filter(function (g) {
      if (!term) return true;
      if (g.c.indexOf(term) > -1) return true;
      return g.p.some(function (p) { return p.indexOf(term) > -1; });
    });
    if (sort.value === "az") items.sort(function (a, b) { return a.c.localeCompare(b.c, "ar"); });
    else if (sort.value === "count") items.sort(function (a, b) { return b.p.length - a.p.length; });

    var devEl = document.getElementById("count-dev");
    var projEl = document.getElementById("count-proj");
    if (devEl) devEl.textContent = items.length;
    if (projEl) projEl.textContent = items.reduce(function (s, g) { return s + g.p.length; }, 0);

    var pages = Math.max(1, Math.ceil(items.length / PAGE));
    if (!keepPage) page = 1;
    if (page > pages) page = pages;
    if (page < 1) page = 1;
    var slice = items.slice((page - 1) * PAGE, page * PAGE);

    host.innerHTML = slice.map(function (g) {
      var many = g.p.length > 12;
      var chips = g.p.map(function (p) {
        return '<a class="pchip" href="projects.html?proj=' + encodeURIComponent(p) + '#units" title="' + esc(p) + '">' + esc(p) + "</a>";
      }).join("");
      var mark = LOGOS[g.c]
        ? '<div class="dlogo has" data-plate="' + LOGOS[g.c].plate + '"><img src="assets/logos/' + LOGOS[g.c].f +
          '" alt="' + esc(g.c) + '" title="' + esc(g.c) + '" loading="lazy" decoding="async"></div>'
        : '<div class="dlogo" aria-hidden="true"><span>' + esc(initials(g.c)) + "</span><i>لوجو</i></div>";
      return '<section class="dgroup" id="dev-' + (SLUG[g.c] || "") + '">' +
        '<div class="dhead">' +
          '<a class="dlogolink" href="' + APPROVED_URL + '" target="_blank" rel="noopener" ' +
            'title="مشاريع ' + esc(g.c) + ' في صفحة المشاريع المعتمدة" aria-label="مشاريع ' + esc(g.c) + ' في صفحة المشاريع المعتمدة">' + mark + "</a>" +
          '<div class="dmeta"><h3>' + esc(g.c) + '</h3><span class="tiny">' +
            projCount(g.p.length) + "</span></div>" +
        "</div>" +
        '<div class="pchips tall">' + chips + "</div>" +
        '<button class="more2" type="button">عرض المزيد</button>' +
      "</section>";
    }).join("");

    renderPager(pages);

    /* build 91: one row of chips by default. If the whole set fits in that row the card needs
       no toggle at all, so measure and drop it. */
    host.querySelectorAll(".dgroup").forEach(function (card) {
      var box = card.querySelector(".pchips");
      var btn = card.querySelector(".more2");
      if (!box || !btn) return;
      if (box.scrollHeight <= box.clientHeight + 2) {
        box.classList.remove("tall");
        btn.parentNode.removeChild(btn);
      }
    });

    host.querySelectorAll(".more2").forEach(function (b) {
      b.addEventListener("click", function () {
        var box = b.previousElementSibling;
        var open = box.classList.toggle("tall");
        b.textContent = open ? "عرض المزيد" : "عرض أقل";
      });
    });
  }

  if (pagerEl) pagerEl.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button[data-page]") : null;
    if (!btn || btn.disabled) return;
    var n = parseInt(btn.getAttribute("data-page"), 10);
    if (!n || n === page) return;
    page = n;
    render(true);
    var sec = document.getElementById("approved");
    var top = (sec ? sec.getBoundingClientRect().top : 0) + window.pageYOffset - 84;
    window.scrollTo({ top: top > 0 ? top : 0, behavior: "smooth" });
  });

  render();

  /* build 97: projects.html#dev-<slug> opens the developer's page and scrolls to the card
     (7 developers over 6 per page, so سوديك sits on page 2). */
  function openHash() {
    var m = /^#dev-([a-z0-9-]+)$/.exec(location.hash || "");
    if (!m) return;
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (SLUG[list[i].c] === m[1]) { idx = i; break; }
    if (idx < 0) return;
    page = Math.floor(idx / PAGE) + 1;
    render(true);
    var card = document.getElementById("dev-" + m[1]);
    if (!card) return;
    card.classList.add("devhit");
    window.setTimeout(function () { card.classList.remove("devhit"); }, 2800);
    var top = card.getBoundingClientRect().top + window.pageYOffset - 96;
    window.scrollTo({ top: top > 0 ? top : 0 });
  }
  openHash();
  window.addEventListener("hashchange", openHash);

  if (q.addEventListener) q.addEventListener("input", function () { render(); });
  if (sort.addEventListener) sort.addEventListener("change", function () { render(); });
})();
