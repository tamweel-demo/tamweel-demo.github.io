/* build 78: approved-projects block data + render.
   Moved out of projects.html into its own file: the page ships a CSP (script-src 'self')
   that blocks inline <script>, which is why the block rendered empty with 0 counters. */
var APPROVED_URL = "https://tamweel-mortgage.com/ar/%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D8%AA%D9%85%D8%AF%D8%A9/";
var LOGOS = {"بالم هيلز": {"f": "official-palmhills.png", "plate": "light"}, "اعمار": {"f": "emaar-misr.svg", "plate": "dark"}, "طلعت مصطفى": {"f": "official-tmg.png", "plate": "light"}, "كليوباترا جروب": {"f": "official-cleopatra.png", "plate": "light"}, "دره": {"f": "dorra.png", "plate": "light"}, "ماونتن فيو": {"f": "mountain-view.png", "plate": "light"}, "سوديك": {"f": "official-sodic.png", "plate": "light"}, "الصفا": {"f": "elsafwa.png", "plate": "light"}, "مرسيليا": {"f": "marseilia.png", "plate": "dark"}, "عامر جروب": {"f": "official-amer.png", "plate": "light"}, "الكرمة": {"f": "alkarma.jpg", "plate": "light"}, "أزاد": {"f": "azad.png", "plate": "light"}, "دريم لاند": {"f": "bahgat.png", "plate": "light"}, "جاردن سيتي للاستثمار": {"f": "gardencity.png", "plate": "light"}, "الجزيرة": {"f": "guezira.png", "plate": "light"}, "أي جي أي": {"f": "igi.png", "plate": "light"}, "مباني ادريس": {"f": "mabanyedris.png", "plate": "light"}, "ميراد": {"f": "mirad.png", "plate": "light"}, "ترافكو": {"f": "travco.png", "plate": "light"}, "صبور": {"f": "official-sabbour.png", "plate": "light"}, "سوان ليك": {"f": "hassan-allam.svg", "plate": "light"}, "نيو جيزه": {"f": "newgiza.png", "plate": "dark"}, "أوراسكوم": {"f": "official-orascom.png", "plate": "light"}, "مطاوع جروب": {"f": "mg-developments.png", "plate": "light"}, "رامو": {"f": "ramo-group.png", "plate": "light"}};
var GROUPS = [{"c": "أركو", "p": ["رويال ميدوز", "ميدوز بارك", "كمبوند لوريف"]}, {"c": "طلعت مصطفى", "p": ["الرحاب", "مدينتى", "سيليا", "الماي فير", "الربوة"]}, {"c": "الجزيرة", "p": ["الجزيرة جرين بارك", "جزيرة بلازا"]}, {"c": "الشروق", "p": ["لاجونا باي"]}, {"c": "عامر جروب", "p": ["بورتو أكتوبر", "بورتو بيراميدز", "بورتو ريزيدينس", "بورتو سعيد", "بورتو كايرو ميديكال سنتر", "بورتو مارينا", "بورتو نيو كايرو", "بورتو السخنة", "بورتو مطروح", "جولف بورتو السخنة", "جولف بورتو مارينا", "بورتو ثاوث بيتش", "توب ناينتي", "مشروع ( مييتنج بوينت )"]}, {"c": "أرك", "p": ["أماروس"]}, {"c": "أسوار", "p": ["اسوارريزيدينسيز"]}, {"c": "أزاد", "p": ["أزاد"]}, {"c": "بنا للاستثمار", "p": ["كريك"]}, {"c": "كليوباترا جروب", "p": ["كليوباترا بلازا"]}, {"c": "دجلة للاستثمار", "p": ["دجلة فيو"]}, {"c": "دره", "p": ["كورت يارد", "كابيتال بيزنس بارك"]}, {"c": "دريم لاند", "p": ["دريم لاند"]}, {"c": "اعمار", "p": ["أب تاون كايرو", "مراسي", "ميفيدا"]}, {"c": "الباتيو", "p": ["الباتيو", "الباتيو 3"]}, {"c": "الصفا", "p": ["الصفوة 1", "الصفوة 2"]}, {"c": "جاردن سيتي للاستثمار", "p": ["بيل اير"]}, {"c": "أي جي أي", "p": ["جاردنيا بارك", "حي الأشجار"]}, {"c": "جبال", "p": ["جبال", "ماربل 1", "عود", "رويال", "السرايا 1", "السرايا 2"]}, {"c": "الكرمة", "p": ["الكرمة", "الكرمة 4"]}, {"c": "مباني ادريس", "p": ["جرين 5"]}, {"c": "مرسيليا", "p": ["مرسيليا بيتش 4"]}, {"c": "ميراد", "p": ["مودرن", "فيلاريا"]}, {"c": "ميكساتا", "p": ["كمبوند الحي الأسباني"]}, {"c": "مطاوع جروب", "p": ["بلو بلو"]}, {"c": "ماونتن فيو", "p": ["ماونتن فيو- أكتوبر بارك"]}, {"c": "نيو جيزه", "p": ["نيو جيزة-ايفوري هيلز", "سيشل"]}, {"c": "أفق", "p": ["زايد ديونز كومبلكس"]}, {"c": "وان واي", "p": ["واتر واي"]}, {"c": "أوراسكوم", "p": ["الجونة", "مارينا أبو تيج"]}, {"c": "بالم هيلز", "p": ["بالم باركس", "بالم هيلز- قطامية اكستنشن", "بالم هيلز- قطامية", "جولف اكستنشن", "جولف بالم هيلز", "فيليدج جاردنز قطامية", "هاسيندا باي"]}, {"c": "رامكو", "p": ["ستيلا دي ماري"]}, {"c": "رامو", "p": ["كمبوند وادي الربيع"]}, {"c": "رويال جاردنز", "p": ["كازا"]}, {"c": "صبور", "p": ["داره جاردنز"]}, {"c": "سوديك", "p": ["بيفرلي هيلز", "فورتي ويست", "أكتوبر بلازا", "اليجريا", "ويست تاون", "بوليجون", "ايست تاون", "فيليت"]}, {"c": "صن ويست هيلز", "p": ["سيتي فيو", "سولايه"]}, {"c": "سوان ليك", "p": ["سوان ليك- أكتوبر", "سوان ليك – الجونة"]}, {"c": "ترافكو", "p": ["الماظة باي ريزورت"]}, {"c": "بنك الإسكان و التعمير", "p": ["منتجع بالما"]}, {"c": "شركة الإسكان و التعمير", "p": ["لو رواه", "الباتيو الزهراء", "لاسيرينا", "ليك فيو", "لافيردي", "ماكسيم كونتري كلوب", "هايد بارك", "رويال سيتي", "كمبوند تيامو سيتي", "سما زايد", "ديفينا جاردنز", "سيلفر بالم", "سوق المعز المركزي", "لا تيرا", "ريم ريزيدينس", "تلال السخنة", "بيرل بيراميدز", "قطامية ديونز", "البارون", "قطامية هايتس", "وان قطامية", "جولف سيتي", "اوركيديا ريزورت", "منتجع أريج السخنة", "هيفين هيلز", "بالميرا", "بارادايز قطامية", "واتر واي 5a", "مارينا سيتي", "وايت باي", "جاليريا", "تطوير مصر", "رويال لاجون", "حياة ريزيدنس", "بلومار هيلز", "ستون بارك", "بيراميدز هايتس", "أمواج", "قطامية جاردنز", "سيزار", "لينه سبرينجز", "تافيرا- راس سدر", "برومينيد ريزيدنس", "تاج سلطان", "زهراء المعادي (الجوهرة)", "أشجار دارنا", "سيزر باي ريزورت", "الروضة ريزورت", "ميد تاون", "أزهى – السخنة", "الفردوس", "كونكورد جاردنز", "ناينتي أفنيو", "كاريبيان ريزورت", "تقسيم ستيلا مصر الجديدة", "ذا قيو", "كوباوند المنصورية جاردن", "ليان ريزيدنس", "معادى جراند سيتى", "منتجع موسى كوست", "Auto Ville/ The Strip", "المركز العالمى ( دانا مول )", "اميجو", "بارك فيو", "كمبوند كايرو فيستفال", "كمبوند ميراج ريزيدنس", "مشروع linx", "مشروع ابراج امون", "مشروع مدينه عباد الرحمن", "منتجع مارينا فلاورز", "مودرن تاورز", "رويال مكسيم", "قرية سى فيو السياحية", "كمبوند الما", "كمبوند هاسيندا وايت", "معادى جيت"]}];

(function () {
  "use strict";
  var host = document.getElementById("groups");
  if (!host) return;
  var q = document.getElementById("q") || { value: "" };
  var sort = document.getElementById("sort") || { value: "site", addEventListener: function () {} };
  var list = GROUPS.slice();

  function initials(name) {
    var w = name.replace(/[()،,]/g, " ").split(/\s+/).filter(Boolean);
    return (w[0] || "").slice(0, 1) + (w[1] ? w[1].slice(0, 1) : "");
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  function render() {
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

    host.innerHTML = items.map(function (g) {
      var many = g.p.length > 12;
      var chips = g.p.map(function (p) {
        return '<a class="pchip" href="calculator.html">' + esc(p) + "</a>";
      }).join("");
      var mark = LOGOS[g.c]
        ? '<div class="dlogo has" data-plate="' + LOGOS[g.c].plate + '"><img src="assets/logos/' + LOGOS[g.c].f +
          '" alt="' + esc(g.c) + '" title="' + esc(g.c) + '" loading="lazy" decoding="async"></div>'
        : '<div class="dlogo" aria-hidden="true"><span>' + esc(initials(g.c)) + "</span><i>لوجو</i></div>";
      return '<section class="dgroup">' +
        '<div class="dhead">' +
          '<a class="dlogolink" href="' + APPROVED_URL + '" target="_blank" rel="noopener" ' +
            'title="مشاريع ' + esc(g.c) + ' في صفحة المشاريع المعتمدة" aria-label="مشاريع ' + esc(g.c) + ' في صفحة المشاريع المعتمدة">' + mark + "</a>" +
          '<div class="dmeta"><h3' + (LOGOS[g.c] ? ' class="sr"' : "") + ">" + esc(g.c) + '</h3><span class="tiny">' +
            g.p.length + " مشروع معتمد</span></div>" +
        "</div>" +
        '<div class="pchips' + (many ? " tall" : "") + '">' + chips + "</div>" +
        (many ? '<button class="more2" type="button">اعرض كل المشاريع (' + g.p.length + ")</button>" : "") +
      "</section>";
    }).join("");

    host.querySelectorAll(".more2").forEach(function (b) {
      b.addEventListener("click", function () {
        var box = b.previousElementSibling;
        box.classList.toggle("tall");
        b.textContent = box.classList.contains("tall") ? b.textContent : "اعرض أقل";
      });
    });
  }

  render();
  if (q.addEventListener) q.addEventListener("input", render);
  if (sort.addEventListener) sort.addEventListener("change", render);
})();
