/* developer logo marquee — local data only */
window.LOGOBAR = [{"f": "official-palmhills.png", "a": "بالم هيلز", "p": "light"}, {"f": "emaar-misr.svg", "a": "اعمار", "p": "dark"}, {"f": "official-tmg.png", "a": "طلعت مصطفى", "p": "light"}, {"f": "official-cleopatra.png", "a": "كليوباترا جروب", "p": "light"}, {"f": "dorra.png", "a": "دره", "p": "light"}, {"f": "mountain-view.png", "a": "ماونتن فيو", "p": "light"}, {"f": "official-sodic.png", "a": "سوديك", "p": "light"}, {"f": "elsafwa.png", "a": "الصفا", "p": "light"}, {"f": "marseilia.png", "a": "مرسيليا", "p": "dark"}, {"f": "official-amer.png", "a": "عامر جروب", "p": "light"}, {"f": "alkarma.jpg", "a": "الكرمة", "p": "light"}, {"f": "azad.png", "a": "أزاد", "p": "light"}, {"f": "bahgat.png", "a": "دريم لاند", "p": "light"}, {"f": "gardencity.png", "a": "جاردن سيتي للاستثمار", "p": "light"}, {"f": "guezira.png", "a": "الجزيرة", "p": "light"}, {"f": "igi.png", "a": "أي جي أي", "p": "light"}, {"f": "mabanyedris.png", "a": "مباني ادريس", "p": "light"}, {"f": "mirad.png", "a": "ميراد", "p": "light"}, {"f": "travco.png", "a": "ترافكو", "p": "light"}, {"f": "official-sabbour.png", "a": "صبور", "p": "light"}, {"f": "hassan-allam.svg", "a": "سوان ليك", "p": "light"}, {"f": "newgiza.png", "a": "نيو جيزه", "p": "dark"}, {"f": "official-orascom.png", "a": "أوراسكوم", "p": "light"}];

(function () {
  "use strict";
  var hosts = document.querySelectorAll("[data-logobar]");
  if (!hosts.length) return;
  var APPROVED = "https://tamweel-mortgage.com/ar/%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A%D8%B9-%D8%A7%D9%84%D9%85%D8%B9%D8%AA%D9%85%D8%AF%D8%A9/";
  var html = window.LOGOBAR.map(function (o) {
    return '<span class="lgitem" data-plate="' + o.p + '"><a href="' + APPROVED +
           '" target="_blank" rel="noopener" title="مشاريع ' + o.a + ' في صفحة المشاريع المعتمدة">' +
           '<img src="assets/logos/' + o.f + '" alt="' + o.a + '" loading="lazy" decoding="async"></a></span>';
  }).join("");
  for (var i = 0; i < hosts.length; i++) {
    var track = hosts[i].querySelector(".logotrack");
    if (track) track.innerHTML = html + html;
  }
})();
