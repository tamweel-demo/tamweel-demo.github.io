/* units directory with real search filters — local sample data only */
(function () {
  "use strict";
  var grid = document.getElementById("units-grid");
  if (!grid) return;

  var fmt = function (n) { return Number(n).toLocaleString("en-US"); };

  /* sample inventory: every value here is illustrative, not a real listing */
  var UNITS = [
    { n: "شاليه سيزر باي", city: "الساحل الشمالي", proj: "سيزر باي", dev: "مرسيليا", area: 110, price: 12000000, type: "سكني", rooms: 2, baths: 2, yrs: 7, specs: "غرفتين نوم · 2 حمام", img: "chalet", more: ["pool", "living"], pc: 6 },
    { n: "شقة كمبوند رودس R7", city: "العاصمة الإدارية", proj: "كمبوند رودس", dev: "سوديك", area: 150, price: 3000000, type: "سكني", rooms: 2, baths: 1, yrs: 10, specs: "غرفتين نوم · استلام فوري", img: "rhodes", more: ["living", "kitchen"], pc: 5 },
    { n: "شقة في 6 أكتوبر", city: "6 أكتوبر", proj: "الحي السابع", dev: "مباني ادريس", area: 120, price: 4200000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف · 2 حمام", img: "october", more: ["kitchen", "bedroom"], pc: 4 },
    { n: "فيلا بالشيخ زايد", city: "الشيخ زايد", proj: "فيلا حديقة", dev: "الصفا", area: 320, price: 18500000, type: "سكني", rooms: 4, baths: 3, yrs: 15, specs: "4 غرف · حديقة خاصة", img: "villa", more: ["pool", "living"], pc: 7 },
    { n: "شقة بإطلالة بحرية", city: "الإسكندرية", proj: "سموحة", dev: "ترافكو", area: 180, price: 5100000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف · 3 حمام", img: "alex", more: ["living", "bedroom"], pc: 4 },
    { n: "مكتب إداري", city: "الشيخ زايد", proj: "ذا لاين مول", dev: "ميراد", area: 85, price: 5500000, type: "إداري", rooms: 0, baths: 1, yrs: 7, specs: "تشطيب كامل · 2 مكتب", img: "office", more: ["offint", "cowork"], pc: 4 },
    { n: "مكتب في برج إداري", city: "التجمع الخامس", proj: "برج إداري", dev: "أوراسكوم", area: 120, price: 8900000, type: "إداري", rooms: 0, baths: 2, yrs: 10, specs: "دور 7 · 3 مكاتب", img: "offtower", more: ["offint", "cowork"], pc: 5 },
    { n: "مكتب متشطب", city: "العاصمة الإدارية", proj: "الحي الحكومي", dev: "سوديك", area: 95, price: 6300000, type: "إداري", rooms: 0, baths: 1, yrs: 7, specs: "جاهز للعمل · 2 مكتب", img: "offint", more: ["office", "cowork"], pc: 4 },
    { n: "مكتب كو-وركينج", city: "القاهرة", proj: "وسط البلد", dev: "جاردن سيتي للاستثمار", area: 60, price: 4100000, type: "إداري", rooms: 0, baths: 1, yrs: 5, specs: "8 مقاعد · إنترنت", img: "cowork", more: ["offint", "office"], pc: 4 },
    { n: "مكتب إداري كبير", city: "مدينة نصر", proj: "عباس العقاد", dev: "الجزيرة", area: 140, price: 7200000, type: "إداري", rooms: 0, baths: 2, yrs: 7, specs: "4 مكاتب · قاعة", img: "adminplaza", more: ["offint", "office"], pc: 6 },
    { n: "محل تجاري", city: "القاهرة الجديدة", proj: "التجمع", dev: "طلعت مصطفى", area: 60, price: 7800000, type: "تجاري", rooms: 0, baths: 1, yrs: 7, specs: "واجهة 6 متر · أرضي", img: "retail", more: ["shopstreet", "mall"], pc: 5 },
    { n: "وحدة داخل مول", city: "الشيخ زايد", proj: "مول أفنيوز", dev: "ماونتن فيو", area: 45, price: 6900000, type: "تجاري", rooms: 0, baths: 1, yrs: 5, specs: "أرضي · واجهة زجاج", img: "mall", more: ["mall2", "retail"], pc: 4 },
    { n: "محل على ناصية", city: "مصر الجديدة", proj: "مصر الجديدة", dev: "الكرمة", area: 70, price: 8400000, type: "تجاري", rooms: 0, baths: 1, yrs: 7, specs: "واجهتين · 5 متر", img: "corner", more: ["shopstreet", "retail"], pc: 4 },
    { n: "معرض تجاري", city: "القاهرة", proj: "الأوتوستراد", dev: "صبور", area: 160, price: 9600000, type: "تجاري", rooms: 0, baths: 1, yrs: 10, specs: "معرض · موقف خاص", img: "showroom", more: ["mall2", "retail"], pc: 5 },
    { n: "وحدة بمول كبير", city: "مدينة نصر", proj: "سيتي ستارز", dev: "عامر جروب", area: 55, price: 11200000, type: "تجاري", rooms: 0, baths: 1, yrs: 7, specs: "دور أول · تشطيب", img: "mall2", more: ["mall", "retail"], pc: 4 },
    { n: "محل بشارع تجاري", city: "القاهرة الجديدة", proj: "التجمع الأول", dev: "بالم هيلز", area: 90, price: 7300000, type: "تجاري", rooms: 0, baths: 1, yrs: 7, specs: "واجهة 8 متر · مخزن", img: "shopstreet", more: ["mall", "corner"], pc: 4 }
  ];

  /* build 91: one sample unit per approved project so every project chip on the projects page
     can open the units list filtered to that project. Same illustrative data as the inventory above. */
  var APPROVED_UNITS = [
    { n: "شقة في الرحاب", city: "القاهرة الجديدة", proj: "الرحاب", dev: "طلعت مصطفى", area: 130, price: 4300000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "october", more: ["living", "kitchen"], pc: 4 },
    { n: "شقة في مدينتى", city: "القاهرة الجديدة", proj: "مدينتى", dev: "طلعت مصطفى", area: 145, price: 5100000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["living", "bedroom"], pc: 4 },
    { n: "شقة في سيليا", city: "القاهرة الجديدة", proj: "سيليا", dev: "طلعت مصطفى", area: 120, price: 3900000, type: "سكني", rooms: 2, baths: 2, yrs: 7, specs: "غرفتين غرف · 2 حمام", img: "october", more: ["kitchen", "living"], pc: 4 },
    { n: "شقة في الماي فير", city: "القاهرة الجديدة", proj: "الماي فير", dev: "طلعت مصطفى", area: 160, price: 6200000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "villa", more: ["pool", "living"], pc: 4 },
    { n: "شقة في الربوة", city: "القاهرة الجديدة", proj: "الربوة", dev: "طلعت مصطفى", area: 135, price: 4700000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["kitchen", "bedroom"], pc: 4 },
    { n: "شقة في بورتو أكتوبر", city: "6 أكتوبر", proj: "بورتو أكتوبر", dev: "عامر جروب", area: 115, price: 3400000, type: "سكني", rooms: 2, baths: 2, yrs: 10, specs: "غرفتين غرف · 2 حمام", img: "october", more: ["living", "kitchen"], pc: 4 },
    { n: "شقة في بورتو بيراميدز", city: "6 أكتوبر", proj: "بورتو بيراميدز", dev: "عامر جروب", area: 125, price: 3600000, type: "سكني", rooms: 2, baths: 2, yrs: 10, specs: "غرفتين غرف · 2 حمام", img: "compound2", more: ["kitchen", "living"], pc: 4 },
    { n: "شقة في بورتو ريزيدينس", city: "6 أكتوبر", proj: "بورتو ريزيدينس", dev: "عامر جروب", area: 140, price: 4200000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "october", more: ["living", "bedroom"], pc: 4 },
    { n: "شقة في بورتو سعيد", city: "القاهرة الجديدة", proj: "بورتو سعيد", dev: "عامر جروب", area: 130, price: 4800000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["kitchen", "living"], pc: 4 },
    { n: "مكتب في بورتو كايرو ميديكال سنتر", city: "القاهرة الجديدة", proj: "بورتو كايرو ميديكال سنتر", dev: "عامر جروب", area: 75, price: 5900000, type: "إداري", rooms: 0, baths: 2, yrs: 7, specs: "تشطيب كامل · 2 مكتب", img: "offint", more: ["office", "cowork"], pc: 4 },
    { n: "شقة في بورتو مارينا", city: "الساحل الشمالي", proj: "بورتو مارينا", dev: "عامر جروب", area: 105, price: 8600000, type: "سكني", rooms: 2, baths: 2, yrs: 7, specs: "غرفتين غرف · 2 حمام", img: "chalet", more: ["pool", "living"], pc: 4 },
    { n: "شقة في بورتو نيو كايرو", city: "القاهرة الجديدة", proj: "بورتو نيو كايرو", dev: "عامر جروب", area: 135, price: 4900000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["living", "kitchen"], pc: 4 },
    { n: "شقة في بورتو السخنة", city: "العين السخنة", proj: "بورتو السخنة", dev: "عامر جروب", area: 110, price: 5200000, type: "سكني", rooms: 2, baths: 2, yrs: 7, specs: "غرفتين غرف · 2 حمام", img: "sokhna", more: ["pool", "living"], pc: 4 },
    { n: "شقة في بورتو مطروح", city: "مرسى مطروح", proj: "بورتو مطروح", dev: "عامر جروب", area: 100, price: 4600000, type: "سكني", rooms: 2, baths: 1, yrs: 7, specs: "غرفتين غرف · 1 حمام", img: "chalet", more: ["pool", "bedroom"], pc: 4 },
    { n: "شقة في جولف بورتو السخنة", city: "العين السخنة", proj: "جولف بورتو السخنة", dev: "عامر جروب", area: 150, price: 7100000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "sokhna", more: ["pool", "living"], pc: 4 },
    { n: "شقة في جولف بورتو مارينا", city: "الساحل الشمالي", proj: "جولف بورتو مارينا", dev: "عامر جروب", area: 140, price: 9400000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "chalet", more: ["pool", "living"], pc: 4 },
    { n: "شقة في بورتو ثاوث بيتش", city: "العين السخنة", proj: "بورتو ثاوث بيتش", dev: "عامر جروب", area: 95, price: 4300000, type: "سكني", rooms: 2, baths: 1, yrs: 7, specs: "غرفتين غرف · 1 حمام", img: "sokhna", more: ["pool", "bedroom"], pc: 4 },
    { n: "شقة في توب ناينتي", city: "القاهرة الجديدة", proj: "توب ناينتي", dev: "عامر جروب", area: 155, price: 6800000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "compound2", more: ["living", "bedroom"], pc: 4 },
    { n: "مكتب في مشروع ( مييتنج بوينت )", city: "القاهرة الجديدة", proj: "مشروع ( مييتنج بوينت )", dev: "عامر جروب", area: 90, price: 6400000, type: "إداري", rooms: 0, baths: 2, yrs: 7, specs: "تشطيب كامل · 2 مكتب", img: "offtower", more: ["office", "cowork"], pc: 4 },
    { n: "شقة في جرين 5", city: "6 أكتوبر", proj: "جرين 5", dev: "مباني ادريس", area: 125, price: 3600000, type: "سكني", rooms: 2, baths: 2, yrs: 10, specs: "غرفتين غرف · 2 حمام", img: "october", more: ["kitchen", "living"], pc: 4 },
    { n: "شقة في الجونة", city: "الغردقة", proj: "الجونة", dev: "أوراسكوم", area: 120, price: 5400000, type: "سكني", rooms: 2, baths: 2, yrs: 7, specs: "غرفتين غرف · 2 حمام", img: "sokhna", more: ["pool", "living"], pc: 4 },
    { n: "شقة في مارينا أبو تيج", city: "الغردقة", proj: "مارينا أبو تيج", dev: "أوراسكوم", area: 135, price: 6100000, type: "سكني", rooms: 3, baths: 2, yrs: 7, specs: "3 غرف غرف · 2 حمام", img: "chalet", more: ["pool", "bedroom"], pc: 4 },
    { n: "شقة في بالم باركس", city: "القاهرة الجديدة", proj: "بالم باركس", dev: "بالم هيلز", area: 140, price: 5200000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["living", "kitchen"], pc: 4 },
    { n: "شقة في بالم هيلز- قطامية اكستنشن", city: "القاهرة الجديدة", proj: "بالم هيلز- قطامية اكستنشن", dev: "بالم هيلز", area: 150, price: 5800000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "villa", more: ["pool", "living"], pc: 4 },
    { n: "شقة في بالم هيلز- قطامية", city: "القاهرة الجديدة", proj: "بالم هيلز- قطامية", dev: "بالم هيلز", area: 160, price: 6500000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "compound2", more: ["living", "bedroom"], pc: 4 },
    { n: "شقة في جولف اكستنشن", city: "القاهرة الجديدة", proj: "جولف اكستنشن", dev: "بالم هيلز", area: 145, price: 5600000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "october", more: ["kitchen", "living"], pc: 4 },
    { n: "شقة في جولف بالم هيلز", city: "القاهرة الجديدة", proj: "جولف بالم هيلز", dev: "بالم هيلز", area: 175, price: 7400000, type: "سكني", rooms: 4, baths: 3, yrs: 10, specs: "4 غرف غرف · 3 حمام", img: "villa", more: ["pool", "living"], pc: 4 },
    { n: "شقة في فيليدج جاردنز قطامية", city: "القاهرة الجديدة", proj: "فيليدج جاردنز قطامية", dev: "بالم هيلز", area: 130, price: 5000000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["kitchen", "bedroom"], pc: 4 },
    { n: "شقة في هاسيندا باي", city: "الساحل الشمالي", proj: "هاسيندا باي", dev: "بالم هيلز", area: 115, price: 7900000, type: "سكني", rooms: 2, baths: 2, yrs: 7, specs: "غرفتين غرف · 2 حمام", img: "chalet", more: ["pool", "living"], pc: 4 },
    { n: "شقة في داره جاردنز", city: "القاهرة الجديدة", proj: "داره جاردنز", dev: "صبور", area: 140, price: 5400000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["living", "kitchen"], pc: 4 },
    { n: "شقة في بيفرلي هيلز", city: "6 أكتوبر", proj: "بيفرلي هيلز", dev: "سوديك", area: 150, price: 5900000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "villa", more: ["pool", "living"], pc: 4 },
    { n: "شقة في فورتي ويست", city: "6 أكتوبر", proj: "فورتي ويست", dev: "سوديك", area: 135, price: 5100000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "october", more: ["living", "kitchen"], pc: 4 },
    { n: "محل في أكتوبر بلازا", city: "6 أكتوبر", proj: "أكتوبر بلازا", dev: "سوديك", area: 70, price: 8300000, type: "تجاري", rooms: 0, baths: 1, yrs: 7, specs: "واجهة على الشارع · أرضي", img: "retail", more: ["shopstreet", "mall"], pc: 4 },
    { n: "شقة في اليجريا", city: "6 أكتوبر", proj: "اليجريا", dev: "سوديك", area: 125, price: 4600000, type: "سكني", rooms: 2, baths: 2, yrs: 10, specs: "غرفتين غرف · 2 حمام", img: "compound2", more: ["kitchen", "living"], pc: 4 },
    { n: "شقة في ويست تاون", city: "6 أكتوبر", proj: "ويست تاون", dev: "سوديك", area: 145, price: 5500000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "october", more: ["living", "bedroom"], pc: 4 },
    { n: "شقة في بوليجون", city: "القاهرة الجديدة", proj: "بوليجون", dev: "سوديك", area: 140, price: 5300000, type: "سكني", rooms: 3, baths: 2, yrs: 10, specs: "3 غرف غرف · 2 حمام", img: "compound2", more: ["kitchen", "living"], pc: 4 },
    { n: "شقة في ايست تاون", city: "القاهرة الجديدة", proj: "ايست تاون", dev: "سوديك", area: 155, price: 6000000, type: "سكني", rooms: 3, baths: 3, yrs: 10, specs: "3 غرف غرف · 3 حمام", img: "october", more: ["living", "bedroom"], pc: 4 },
    { n: "شقة في فيليت", city: "القاهرة الجديدة", proj: "فيليت", dev: "سوديك", area: 165, price: 7000000, type: "سكني", rooms: 4, baths: 3, yrs: 10, specs: "4 غرف غرف · 3 حمام", img: "villa", more: ["pool", "living"], pc: 4 }
  ];
  UNITS = UNITS.concat(APPROVED_UNITS);

  var F = { type: "الكل", city: "", proj: "", dev: "", rooms: "", baths: "", areaMin: "", areaMax: "", priceMin: "", priceMax: "", yrs: "", sort: "def" };
  var countEl = document.getElementById("units-count");
  var emptyEl = document.getElementById("units-empty");

  var uniq = function (k) {
    var seen = {}, out = [];
    UNITS.forEach(function (u) { if (!seen[u[k]]) { seen[u[k]] = 1; out.push(u[k]); } });
    return out;
  };

  var fill = function (sel, label, values) {
    if (!sel) return;
    sel.innerHTML = '<option value="">' + label + "</option>" +
      values.map(function (v) { return '<option value="' + v + '">' + v + "</option>"; }).join("");
  };
  fill(document.getElementById("f-city"), "كل المدن", uniq("city"));
  fill(document.getElementById("f-proj"), "كل المشاريع", uniq("proj"));
  fill(document.getElementById("f-dev"), "كل المطورين", uniq("dev"));

  var num = function (v) { var n = parseFloat(String(v).replace(/[^\d.]/g, "")); return isNaN(n) ? null : n; };

  var match = function (u) {
    if (F.type !== "الكل" && u.type !== F.type) return false;
    if (F.city && u.city !== F.city) return false;
    if (F.proj && u.proj !== F.proj) return false;
    if (F.dev && u.dev !== F.dev) return false;
    if (F.rooms) {
      if (F.rooms === "4+") { if (u.rooms < 4) return false; }
      else if (u.rooms !== parseInt(F.rooms, 10)) return false;
    }
    if (F.baths) {
      if (F.baths === "3+") { if (u.baths < 3) return false; }
      else if (u.baths !== parseInt(F.baths, 10)) return false;
    }
    var aMin = num(F.areaMin), aMax = num(F.areaMax);
    if (aMin !== null && u.area < aMin) return false;
    if (aMax !== null && u.area > aMax) return false;
    var pMin = num(F.priceMin), pMax = num(F.priceMax);
    if (pMin !== null && u.price < pMin) return false;
    if (pMax !== null && u.price > pMax) return false;
    if (F.yrs && u.yrs < parseInt(F.yrs, 10)) return false;
    return true;
  };

  var sorters = {
    def: null,
    cheap: function (a, b) { return a.price - b.price; },
    rich: function (a, b) { return b.price - a.price; },
    big: function (a, b) { return b.area - a.area; }
  };

  var PAGE = 10;
  var page = 1;
  var pagerEl = document.getElementById("units-pager");

  var renderPager = function (pages) {
    if (!pagerEl) return;
    if (pages <= 1) { pagerEl.hidden = true; pagerEl.innerHTML = ""; return; }
    pagerEl.hidden = false;
    var html = '<button type="button" data-page="' + (page - 1) + '"' + (page === 1 ? " disabled" : "") + ' aria-label="الصفحة السابقة">السابق</button>';
    for (var p = 1; p <= pages; p++) {
      html += '<button type="button" data-page="' + p + '"' + (p === page ? ' aria-current="page"' : "") + ' aria-label="صفحة ' + p + '">' + p + "</button>";
    }
    html += '<button type="button" data-page="' + (page + 1) + '"' + (page === pages ? " disabled" : "") + ' aria-label="الصفحة التالية">التالي</button>';
    pagerEl.innerHTML = html;
  };

  var render = function (keepPage) {
    var list = UNITS.filter(match);
    if (sorters[F.sort]) list = list.slice().sort(sorters[F.sort]);
    var pages = Math.max(1, Math.ceil(list.length / PAGE));
    if (!keepPage) page = 1;
    if (page > pages) page = pages;
    if (page < 1) page = 1;
    if (countEl) countEl.textContent = list.length ? "عدد النتائج: " + list.length + " وحدة" : "مفيش نتائج مطابقة";
    if (emptyEl) emptyEl.hidden = list.length > 0;
    var slice = list.slice((page - 1) * PAGE, page * PAGE);
    grid.innerHTML = slice.map(function (u) {
      var thumbs = u.more.map(function (m) {
        return '<img src="assets/units/' + m + '.jpg" alt="" loading="lazy">';
      }).join("");
      return '<article class="unit">' +
        '<a class="ph" href="calculator.html?price=' + u.price + '&area=' + u.area + '">' +
        '<img src="assets/units/' + u.img + '.jpg" alt="' + u.n + '" loading="lazy">' +
        '<span class="pcount">' + u.pc + " صور</span></a>" +
        '<div class="thumbs">' + thumbs + "</div>" +
        '<div class="bd">' +
        '<h3 title="' + u.n + '">' + u.n + "</h3>" +
        '<p class="loc">' + u.city + " · " + u.proj + "</p>" +
        '<ul class="meta"><li>' + u.area + " م²</li><li>" + u.type + "</li><li>" + u.specs + "</li><li>حتى " + u.yrs + " سنة</li></ul>" +
        '<p class="price">' + fmt(u.price) + " <small>جنيه</small></p>" +
        '<a class="btn sm block" href="calculator.html?price=' + u.price + "&area=" + u.area + '">احسب قسطها</a>' +
        "</div></article>";
    }).join("");
    renderPager(pages);
    if (window.__animRefresh) window.__animRefresh();
  };

  if (pagerEl) pagerEl.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button[data-page]") : null;
    if (!btn || btn.disabled) return;
    var p = parseInt(btn.getAttribute("data-page"), 10);
    if (!p || p === page) return;
    page = p;
    render(true);
    var sec = document.getElementById("units");
    var top = (sec ? sec.getBoundingClientRect().top : 0) + window.pageYOffset - 84;
    window.scrollTo({ top: top > 0 ? top : 0, behavior: "smooth" });
  });

  /* type chips keep working on top of the filters */
  var chips = document.querySelectorAll("[data-filter]");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      chips.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      c.setAttribute("aria-pressed", "true");
      F.type = c.getAttribute("data-filter");
      render();
    });
  });

  var bind = function (id, key, ev) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(ev || "change", function () { F[key] = el.value; render(); });
    if (ev === "input") el.addEventListener("change", function () { F[key] = el.value; render(); });
  };
  bind("f-type", "type"); bind("f-city", "city"); bind("f-proj", "proj"); bind("f-dev", "dev");
  bind("f-rooms", "rooms"); bind("f-baths", "baths"); bind("f-yrs", "yrs");
  bind("f-sort", "sort");
  bind("f-area-min", "areaMin", "input"); bind("f-area-max", "areaMax", "input");
  bind("f-price-min", "priceMin", "input"); bind("f-price-max", "priceMax", "input");

  var reset = document.getElementById("f-reset");
  if (reset) reset.addEventListener("click", function () {
    Object.keys(F).forEach(function (k) { F[k] = k === "type" ? "الكل" : (k === "sort" ? "def" : ""); });
    ["f-type", "f-city", "f-proj", "f-dev", "f-rooms", "f-baths", "f-yrs"].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.value = "";
    });
    ["f-area-min", "f-area-max", "f-price-min", "f-price-max"].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.value = "";
    });
    var s = document.getElementById("f-sort"); if (s) s.value = "def";
    chips.forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-filter") === "الكل" ? "true" : "false"); });
    render();
  });

  /* build 91: the project chips on the projects page deep-link here as
     projects.html?proj=<project>#units — pre-select the filters from the query string. */
  var applyParams = function () {
    if (!window.URLSearchParams) return;
    var qs = new URLSearchParams(location.search);
    var set = function (key, id) {
      var v = qs.get(key);
      if (!v) return;
      F[key] = v;
      var el = document.getElementById(id);
      if (el) el.value = v;
    };
    set("proj", "f-proj");
    set("dev", "f-dev");
    set("city", "f-city");
    set("type", "f-type");
    var sel = document.getElementById("f-type");
    if (sel && F.type) {
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-filter") === F.type ? "true" : "false"); });
    }
  };

  /* deep links from the nav: projects.html#sakan / #edari / #tegari */
  var applyHash = function () {
    var h = (location.hash || "").replace("#", "");
    var map = { sakan: "سكني", edari: "إداري", tegari: "تجاري" };
    if (map[h]) {
      F.type = map[h];
      var sel = document.getElementById("f-type");
      if (sel) sel.value = map[h];
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-filter") === map[h] ? "true" : "false"); });
      render();
    }
  };
  window.addEventListener("hashchange", applyHash);
  applyParams();
  applyHash();
  render();
})();
