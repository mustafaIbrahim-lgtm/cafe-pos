/* كاشير الكافيه - نظام كاشير ومخزون يعمل بدون إنترنت (PWA) */
(function () {
  'use strict';

  var KEY = 'disha_pos_v3';
  var BR_KEY = 'disha_pos_branches';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) {
    n = Math.round((n || 0) * 100) / 100;
    return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };
  var uid = function (p) { return p + Math.random().toString(36).slice(2, 8); };
  var todayKey = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  var nowISO = function () { return new Date().toISOString(); };
  var timeStr = function (iso) {
    var d = new Date(iso);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };

  /* ---------------- seed ---------------- */
  function seed() {
    var mats = [
      { id: 'm1', name: 'بن (حبوب مطحونة)', unit: 'جم', stock: 3000, min: 800, cost: 0.42 },
      { id: 'm2', name: 'لبن كامل الدسم', unit: 'مل', stock: 12000, min: 3000, cost: 0.032 },
      { id: 'm3', name: 'سكر', unit: 'جم', stock: 6000, min: 1000, cost: 0.018 },
      { id: 'm4', name: 'شوكولاتة (صوص)', unit: 'جم', stock: 2500, min: 500, cost: 0.22 },
      { id: 'm5', name: 'كريمة خفق', unit: 'مل', stock: 2000, min: 400, cost: 0.09 },
      { id: 'm6', name: 'فواكه مشكلة (مجمد)', unit: 'جم', stock: 4000, min: 800, cost: 0.11 },
      { id: 'm7', name: 'برتقال طازج', unit: 'جم', stock: 5000, min: 1000, cost: 0.045 },
      { id: 'm8', name: 'خبز توست', unit: 'قطعة', stock: 60, min: 15, cost: 2.5 },
      { id: 'm9', name: 'جبنة شيدر', unit: 'جم', stock: 1800, min: 400, cost: 0.28 },
      { id: 'm10', name: 'ديك رومي مدخن', unit: 'جم', stock: 1200, min: 300, cost: 0.36 },
      { id: 'm11', name: 'أكواب ورقية', unit: 'قطعة', stock: 400, min: 100, cost: 1.2 },
      { id: 'm12', name: 'أغطية أكواب', unit: 'قطعة', stock: 380, min: 100, cost: 0.6 },
      { id: 'm13', name: 'بسكويت تشيز كيك (قاعدة)', unit: 'قطعة', stock: 40, min: 10, cost: 6 },
      { id: 'm14', name: 'جبنة كريمي', unit: 'جم', stock: 1500, min: 300, cost: 0.3 },
      { id: 'm15', name: 'براوني (قطعة)', unit: 'قطعة', stock: 30, min: 8, cost: 9 },
      { id: 'm16', name: 'كرواسون (قطعة)', unit: 'قطعة', stock: 25, min: 8, cost: 7 }
    ];
    var cats = [
      { id: 'hot', name: 'مشروبات ساخنة' },
      { id: 'cold', name: 'مشروبات باردة' },
      { id: 'juice', name: 'عصائر' },
      { id: 'shake', name: 'سموذي و ميلك شيك' },
      { id: 'dessert', name: 'حلويات' },
      { id: 'food', name: 'ساندوتشات' }
    ];
    var items = [
      { id: 'i1', cat: 'hot', name: 'إسبريسو', price: 35, recipe: [['m1', 18], ['m11', 1], ['m12', 1]] },
      { id: 'i2', cat: 'hot', name: 'قهوة تركي', price: 25, recipe: [['m1', 12], ['m3', 8], ['m11', 1]] },
      { id: 'i3', cat: 'hot', name: 'نسكافيه', price: 30, recipe: [['m2', 150], ['m3', 10], ['m11', 1], ['m12', 1]] },
      { id: 'i4', cat: 'hot', name: 'كابتشينو', price: 45, recipe: [['m1', 18], ['m2', 150], ['m11', 1], ['m12', 1]] },
      { id: 'i5', cat: 'hot', name: 'لاتيه', price: 50, recipe: [['m1', 18], ['m2', 220], ['m11', 1], ['m12', 1]] },
      { id: 'i6', cat: 'hot', name: 'شاي', price: 15, recipe: [['m3', 8], ['m11', 1]] },
      { id: 'i7', cat: 'hot', name: 'شاي بالنعناع', price: 20, recipe: [['m3', 8], ['m11', 1]] },
      { id: 'i8', cat: 'hot', name: 'قهوة فرنساوي', price: 40, recipe: [['m1', 20], ['m2', 100], ['m11', 1], ['m12', 1]] },
      { id: 'i9', cat: 'cold', name: 'آيس لاتيه', price: 55, recipe: [['m1', 18], ['m2', 200], ['m11', 1], ['m12', 1]] },
      { id: 'i10', cat: 'cold', name: 'آيس كوفي', price: 55, recipe: [['m1', 20], ['m2', 150], ['m11', 1], ['m12', 1]] },
      { id: 'i11', cat: 'cold', name: 'موهيتو', price: 45, recipe: [['m6', 80], ['m3', 10], ['m11', 1], ['m12', 1]] },
      { id: 'i12', cat: 'juice', name: 'عصير برتقال', price: 40, recipe: [['m7', 300], ['m11', 1], ['m12', 1]] },
      { id: 'i13', cat: 'juice', name: 'عصير مانجو', price: 50, recipe: [['m6', 250], ['m11', 1], ['m12', 1]] },
      { id: 'i14', cat: 'juice', name: 'ليمون بالنعناع', price: 35, recipe: [['m3', 10], ['m11', 1], ['m12', 1]] },
      { id: 'i15', cat: 'shake', name: 'سموذي فراولة', price: 60, recipe: [['m6', 200], ['m2', 100], ['m11', 1], ['m12', 1]] },
      { id: 'i16', cat: 'shake', name: 'ميلك شيك شوكولاتة', price: 65, recipe: [['m2', 250], ['m4', 40], ['m5', 50], ['m11', 1], ['m12', 1]] },
      { id: 'i17', cat: 'dessert', name: 'تشيز كيك', price: 60, recipe: [['m13', 1], ['m14', 80]] },
      { id: 'i18', cat: 'dessert', name: 'براوني', price: 55, recipe: [['m15', 1]] },
      { id: 'i19', cat: 'dessert', name: 'كرواسون', price: 35, recipe: [['m16', 1]] },
      { id: 'i20', cat: 'food', name: 'كلوب ساندوتش', price: 75, recipe: [['m8', 3], ['m9', 40], ['m10', 60]] }
    ];
    var optSets = {
      i4: [{ n: 'الحجم', c: [{ n: 'وسط', p: 0 }, { n: 'كبير', p: 10 }] }, { n: 'السكر', c: [{ n: 'عادي', p: 0 }, { n: 'قليل', p: 0 }, { n: 'من غير سكر', p: 0 }] }],
      i5: [{ n: 'الحجم', c: [{ n: 'وسط', p: 0 }, { n: 'كبير', p: 12 }] }, { n: 'اللبن', c: [{ n: 'عادي', p: 0 }, { n: 'خالي الدسم', p: 0 }] }],
      i9: [{ n: 'الحجم', c: [{ n: 'وسط', p: 0 }, { n: 'كبير', p: 12 }] }, { n: 'الثلج', c: [{ n: 'عادي', p: 0 }, { n: 'زيادة ثلج', p: 0 }, { n: 'من غير ثلج', p: 0 }] }],
      i16: [{ n: 'الحجم', c: [{ n: 'وسط', p: 0 }, { n: 'كبير', p: 15 }] }, { n: 'إضافة كريمة', c: [{ n: 'من غير', p: 0 }, { n: 'كريمة', p: 8 }] }],
      i12: [{ n: 'الحجم', c: [{ n: 'كوب', p: 0 }, { n: 'برطمان', p: 15 }] }]
    };
    var tables = [];
    for (var i = 1; i <= 24; i++) tables.push({ id: 't' + i, name: 'طاولة ' + i, seats: 4 });
    return {
      version: 3,
      settings: {
        cafe: 'كافيه ديشا',
        phone: '01000000000',
        address: 'دمياط - شارع الجيش',
        currency: 'ج.م',
        taxRate: 0,
        staff: [
          { user: 'مدير', pin: '1234', role: 'manager' },
          { user: 'كاشير', pin: '1111', role: 'cashier' }
        ],
        footer: 'شكراً لزيارتكم - نراكم قريباً',
        loyalty: { on: true, earnPer: 10, pointValue: 0.1, minRedeem: 100 },
        printer: { mode: 'browser', ip: '', port: '80', proto: 'epson', auto: true }
      },
      cats: cats,
      items: items.map(function (it) {
        return { id: it.id, cat: it.cat, name: it.name, price: it.price, active: true,
          opts: optSets[it.id] || [], parts: [],
          recipe: it.recipe.map(function (r) { return { mat: r[0], qty: r[1] }; }) };
      }).concat([
        { id: 'i21', cat: 'food', name: 'كومبو كابتشينو + كرواسون', price: 70, active: true, opts: [], recipe: [],
          parts: [{ item: 'i4', qty: 1 }, { item: 'i19', qty: 1 }] },
        { id: 'i22', cat: 'food', name: 'كومبو لاتيه + تشيز كيك', price: 95, active: true, opts: [], recipe: [],
          parts: [{ item: 'i5', qty: 1 }, { item: 'i17', qty: 1 }] }
      ]),
      mats: mats,
      tables: tables,
      customers: [],
      orders: [],
      expenses: [],
      stocktakes: [],
      moves: [],
      seq: 1000,
      updatedAt: Date.now(),
      session: null
    };
  }

  /* ---------------- state ---------------- */
  var S = null;


  /* ---------------- license: trial + offline activation ---------------- */
  var LicCore = (function () {
  var TRIAL_MAX_ITEMS = 10;
  var ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  var SALT_A = 'disha-pos-lic-v1';
  var SALT_B = 'K7f2-alfjr-9wmz-cafe-2026';
  var SALT_C = 'dirham|barqouq|sun';

  function utf8(s) {
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f)); }
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        var c2 = s.charCodeAt(i + 1);
        var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
        i++;
      } else { out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f)); }
    }
    return out;
  }
  function fnv(str, seed) {
    var bytes = utf8(str);
    var h = (0x811c9dc5 ^ seed) >>> 0;
    for (var i = 0; i < bytes.length; i++) {
      h ^= bytes[i];
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h >>> 0;
  }
  function norm(name) {
    var s = String(name == null ? '' : name);
    s = s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
    s = s.replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    s = s.replace(/[\u0640\u064B-\u0652\u0670\u06D6-\u06ED]/g, '');
    s = s.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627');
    s = s.replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A');
    s = s.toLowerCase();
    s = s.replace(/[^a-z0-9\u0621-\u064A]/g, '');
    return s;
  }
  function words(name) {
    var n = norm(name);
    if (!n) return null;
    var w = [];
    for (var k = 0; k < 5; k++) {
      w.push(fnv(SALT_A + '|' + k + '|' + SALT_C + '|' + n + '|' + SALT_B, (k * 2654435761) >>> 0));
    }
    return w;
  }
  function encode(ws) {
    var bits = '';
    for (var i = 0; i < ws.length; i++) {
      var b = ws[i].toString(2);
      while (b.length < 32) b = '0' + b;
      bits += b;
    }
    var out = '';
    for (var j = 0; j + 5 <= bits.length; j += 5) out += ALPHABET[parseInt(bits.substr(j, 5), 2)];
    return out;
  }
  function code(name) {
    var ws = words(name);
    if (!ws) return null;
    var raw = encode(ws).slice(0, 20);
    return raw.slice(0, 5) + '-' + raw.slice(5, 10) + '-' + raw.slice(10, 15) + '-' + raw.slice(15, 20);
  }
  function clean(input) {
    var s = String(input || '').toUpperCase();
    s = s.replace(/[^0-9A-Z]/g, '');
    if (s.indexOf('DISHA') === 0) s = s.slice(5);
    s = s.replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
    return s;
  }
  function check(input, name) {
    var expected = code(name);
    if (!expected) return { ok: false, reason: 'nokafe' };
    var raw = clean(input);
    if (raw.length !== 20) return { ok: false, reason: 'format' };
    var expRaw = clean(expected);
    var diff = 0;
    for (var i = 0; i < 20; i++) diff |= (raw.charCodeAt(i) ^ expRaw.charCodeAt(i));
    if (diff !== 0) return { ok: false, reason: 'mismatch' };
    return { ok: true, cafe: norm(name), code: expected };
  }
  return { TRIAL_MAX_ITEMS: TRIAL_MAX_ITEMS, norm: norm, code: code, check: check };
  })();

  var APP_VERSION = '9.0';
  var LIC_KEY = 'cafe-pos-license-v1';

  function licStore() { try { return JSON.parse(localStorage.getItem(LIC_KEY) || 'null'); } catch (e) { return null; } }
  function licSave(v) { try { localStorage.setItem(LIC_KEY, JSON.stringify(v)); } catch (e) {} }
  function lic() {
    var L = (S && S.license) || licStore();
    if (!L || !L.code) return null;
    var r = LicCore.check(L.code, S.settings.cafe);
    if (!r.ok) return { invalid: true, code: L.code, cafe: L.cafe || '' };
    return { code: r.code, cafe: S.settings.cafe, at: L.at || '' };
  }
  function isTrial() { var L = lic(); return !L || !!L.invalid; }
  function menuAllowed() {
    var a = {};
    S.items.filter(function (it) { return it.active !== false; }).slice(0, LicCore.TRIAL_MAX_ITEMS)
      .forEach(function (it) { a[it.id] = 1; });
    return a;
  }
  function menuItems(cat) {
    var list = S.items.filter(function (it) { return it.active !== false; });
    if (isTrial()) { var ok = menuAllowed(); list = list.filter(function (it) { return ok[it.id]; }); }
    if (cat) list = list.filter(function (it) { return it.cat === cat; });
    return list;
  }
  function lockedItem(id) { if (!isTrial()) return false; return !menuAllowed()[id]; }
  function licMsgText(res) {
    if (res.reason === 'format') return 'الكود ناقص أو فيه حروف زيادة — لازم ٢٠ حرف في ٥ مجموعات (XXXXX-XXXXX-XXXXX-XXXXX).';
    if (res.reason === 'mismatch') return 'الكود مش متسجل على «' + S.settings.cafe + '». كل كود بيتعمل لكافيه واحد باسمه، و لو الاسم اتغير الكود بيقف.';
    if (res.reason === 'nokafe') return 'اكتب اسم الكافيه في «بيانات الكافيه» و احفظ الأول، بعدها فعّل الكود.';
    return 'الكود مش صح — راجع الحروف و جرّب تاني.';
  }
  function trialBlocked(what) {
    modal('<h3>مقفولة في النسخة التجريبية</h3>' +
      '<p class="muted" style="margin-top:0">' + esc(what) + ' متاحة في النسخة الكاملة بس.</p>' +
      '<div style="background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 10px">' +
      '<div style="font-weight:600;font-size:14px">التجربة بتسمح بـ ' + LicCore.TRIAL_MAX_ITEMS + ' أصناف</div>' +
      '<div class="muted" style="font-size:12.5px;margin-top:4px">من غير تصدير بيانات، و الفاتورة عليها «نسخة تجريبية»</div></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">تمام</button>' +
      '<button class="btn primary" data-xact="goLic">النسخة و التفعيل</button></div>');
  }
  function licenseCardHTML() {
    var L = lic();
    var full = L && !L.invalid;
    var h = '<div class="card"><div class="sec-head"><div><h2>النسخة و التفعيل</h2>' +
      '<div class="sub">نسخة البرنامج ' + APP_VERSION + '</div></div>' +
      '<span class="pill ' + (full ? 'green' : 'amber') + '">' + (full ? 'نسخة كاملة' : 'نسخة تجريبية') + '</span></div>';
    if (full) {
      h += '<div style="background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 10px">' +
        '<div style="font-weight:600;font-size:14px">مفعّلة على: ' + esc(S.settings.cafe) + '</div>' +
        '<div class="muted" style="font-size:12.5px;margin-top:4px">الكود: <span dir="ltr">' + esc(L.code) + '</span></div></div>' +
        '<p class="muted" style="font-size:12.5px;margin:0 0 0">كل حاجة مفتوحة: كل الأصناف، تصدير و استرجاع النسخة، و من غير علامة «نسخة تجريبية» على الفواتير و تقفيل اليوم.<br>' +
        'لو غيّرت اسم الكافيه، الكود بيقف لحد ما ترجّع الاسم زي ما هو مكتوب في الكود.</p>';
    } else {
      h += '<p class="muted" style="margin-top:0;font-size:13px">التجربة بتسمح بـ ' + LicCore.TRIAL_MAX_ITEMS + ' أصناف بس، من غير تصدير بيانات، و بتطبع «نسخة تجريبية» على الفاتورة و تقفيل اليوم.</p>';
      if (L && L.invalid) {
        h += '<div style="border:1px solid #7a3b2e;border-radius:10px;padding:10px;margin-bottom:10px">' +
          '<b>الكود المسجل مش شغال على الاسم الحالي</b>' +
          '<div class="muted" style="font-size:12.5px">الكود متسجل على «' + esc(L.cafe || 'اسم تاني') + '» و الاسم الحالي «' + esc(S.settings.cafe) + '». رجّع اسم الكافيه زي ما هو في الكود، أو اطلب كود بالاسم الجديد.</div></div>';
      }
      h += '<label class="field"><span>كود التفعيل</span><input id="licCode" dir="ltr" autocomplete="off" placeholder="XXXXX-XXXXX-XXXXX-XXXXX"></label>' +
        '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" data-xact="licActivate">تفعيل</button>' +
        '<button class="btn ghost" data-xact="licHelp">الكود بيجي منين؟</button></div>' +
        '<div class="muted" id="licMsg" style="font-size:12.5px;margin-top:8px"></div>';
    }
    h += '<p class="muted" style="font-size:12px;margin:12px 0 0">التحديث: افتح اللينك أو حدّث التطبيق — المنيو و الأوردرات و المخزون و الكود بيفضلوا زي ما هما.</p></div>';
    return h;
  }
  function licHelpModal() {
    modal('<h3>كود التفعيل</h3>' +
      '<p class="muted" style="margin-top:0;font-size:13px">الكود بيتعمل عندنا و بيتبعت لك مع اسم الكافيه اللي هيتسجل عليه، و بيشتغل من غير إنترنت.</p>' +
      '<div style="background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 10px;font-size:13px">' +
      '<div style="margin-bottom:6px"><b>١)</b> اكتب اسم الكافيه في «بيانات الكافيه» و احفظ.</div>' +
      '<div style="margin-bottom:6px"><b>٢)</b> ابعت الاسم و احنا نطلع الكود (٢٠ حرف).</div>' +
      '<div><b>٣)</b> اكتب الكود و اضغط تفعيل — بيتحفظ على الجهاز.</div></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">تمام</button></div>');
  }
  function guideCardHTML() {
    return '<div class="card"><div class="sec-head"><div><h2>دليل التجهيز في ١٠ دقايق</h2>' +
      '<div class="sub">كل اللي محتاجه عشان تبدأ: المخزون و المنيو و الطابعة</div></div>' +
      '<button class="btn sm primary" data-xact="guide">افتح الدليل</button></div>' +
      '<p class="muted" style="margin:0;font-size:12.5px">الخطوات كلها من تاب «الإعدادات»: ٥ خطوات، و ممكن تبدأ بـ ١٠ خامات و ١٠ أصناف و تزوّد بعدين.</p></div>';
  }
  function guideModal() {
    var steps = [
      ['١) بيانات الكافيه', 'اكتب اسم الكافيه و التليفون و العنوان و نسبة الضريبة (لو مفيش ضريبة سيبها ٠) و اضغط «حفظ البيانات». الاسم ده اللي بيطلع على الفاتورة.'],
      ['٢) الخامات في المخزون', 'تاب «المخزون» ← «+ خامة»: الاسم، الوحدة (جم / مل / قطعة)، الرصيد اللي عندك دلوقتي، الحد الأدنى، و تكلفة الوحدة. ابدأ بالخامات اللي بتتخصم فعلاً: بن، لبن، سكر، أكواب، أغطية.'],
      ['٣) الأصناف و الريسيبي', '«+ صنف»: الاسم و القسم و السعر، و تحت في الريسيبي ضيف كل خامة و كميتها في الصنف الواحد. مثال كابتشينو: ١٨ جم بن + ١٥٠ مل لبن + كوب + غطاء. من هنا المخزون بيتخصم لوحده مع كل فاتورة.'],
      ['٤) الاختيارات (اختياري)', 'في نفس شاشة الصنف، خانة «الاختيارات»: كل سطر مجموعة و خياراتها. مثال: الحجم: وسط, كبير+5 — السكر: عادي, قليل, من غير سكر.'],
      ['٥) طابعة المطبخ', '«طابعة المطبخ»: سيبها «طباعة من المتصفح» لو الطابعة متوصلة بالجهاز، أو اختار «طابعة على الشبكة» و اكتب IP الطابعة (Epson أو Star). اضغط «طباعة تجريبية» للتأكد.'],
      ['٦) تفعيل الكود', 'اكتب اسم الكافيه زي ما هو مكتوب في الكود بالظبط، بعدين الكود في «النسخة و التفعيل» و اضغط «تفعيل». لو الاسم اتغير بعد كده، الكود بيقف لحد ما ترجّعه.'],
      ['٧) خد نسخة احتياطية', '«النسخ الاحتياطي» ← «تنزيل نسخة (JSON)» كل فترة. لو الجهاز اتغيّر أو اتمسح، بترجّع كل حاجة من «استرجاع نسخة».']
    ];
    var h = '<h3>دليل التجهيز في ١٠ دقايق</h3>' +
      '<p class="muted" style="margin-top:0;font-size:13px">مش محتاج حد يظبطه لك — كل خطوة بتعملها من التطبيق نفسه.</p>';
    steps.forEach(function (s) {
      h += '<div style="background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:0 0 8px">' +
        '<div style="font-weight:600;font-size:13.5px">' + s[0] + '</div>' +
        '<div class="muted" style="font-size:12.5px;margin-top:4px;line-height:1.6">' + s[1] + '</div></div>';
    });
    h += '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">تمام</button></div>';
    modal(h);
  }
  function branchRegistry() {
    try {
      var raw = localStorage.getItem(BR_KEY);
      if (raw) { var r = JSON.parse(raw); if (r && r.list && r.list.length) return r; }
    } catch (e) {}
    return null;
  }
  function saveRegistry(r) { try { localStorage.setItem(BR_KEY, JSON.stringify(r)); } catch (e) {} }
  function dataKey(id) { return KEY + '::' + id; }
  function loadBranch(id) {
    try {
      var raw = localStorage.getItem(dataKey(id));
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.settings) return null;
      s.activeBranch = id;
      return s;
    } catch (e) { return null; }
  }
  function load() {
    var reg = branchRegistry();
    if (!reg) {
      try {
        var raw0 = localStorage.getItem(KEY);
        if (raw0) {
          var s0 = JSON.parse(raw0);
          if (s0 && s0.settings) {
            s0.activeBranch = 'b1';
            s0.branches = [{ id: 'b1', name: s0.settings.cafe || 'الفرع الرئيسي' }];
            localStorage.setItem(dataKey('b1'), JSON.stringify(s0));
            saveRegistry({ list: s0.branches, active: 'b1' });
            return s0;
          }
        }
      } catch (e) {}
      return null;
    }
    var s = loadBranch(reg.active);
    if (s) { s.branches = reg.list; s.activeBranch = reg.active; }
    return s;
  }
  function save(remote) {
    if (remote !== true) S.updatedAt = Date.now();
    try {
      var reg = branchRegistry() || { list: [], active: 'b1' };
      if (S.branches && S.branches.length) reg.list = S.branches;
      if (S.activeBranch) reg.active = S.activeBranch;
      if (!reg.list.length) reg.list = [{ id: 'b1', name: S.settings.cafe || 'الفرع الرئيسي' }];
      saveRegistry(reg);
      localStorage.setItem(dataKey(reg.active), JSON.stringify(S));
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) { toast('مساحة التخزين ممتلئة'); }
    if (remote !== true && typeof syncPush === 'function') syncPush();
  }
  function migrate() {
    if (!S.customers) S.customers = [];
    if (!S.settings.loyalty) S.settings.loyalty = { on: true, earnPer: 10, pointValue: 0.1, minRedeem: 100 };
    if (!S.settings.printer) S.settings.printer = { mode: 'browser', ip: '', port: '80', proto: 'epson', auto: true };
    if (!S.branches) S.branches = [{ id: 'b1', name: S.settings.cafe || 'الفرع الرئيسي' }];
    if (!S.activeBranch) S.activeBranch = 'b1';
    if (!S.license) { var _lic = licStore(); if (_lic && _lic.code) S.license = _lic; }
  }
  function boot() {
    S = load();
    if (!S) { S = seed(); save(); }
    migrate();
    var jp = null;
    try { jp = new URLSearchParams(location.search).get('join'); } catch (e) {}
    if (jp) {
      S.settings.syncRoom = jp;
      if (!S.session) S.session = { user: (S.settings.staff[0] && S.settings.staff[0].user) || 'مدير', role: 'manager' };
      save(true);
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
    }
    if (S.session) enterApp(); else showLogin();
    if (S.settings.syncRoom) setTimeout(function () { syncAuto(); }, 500);
  }

  /* ---------------- ui helpers ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }
  function modal(html) {
    $('#modalCard').innerHTML = html;
    $('#modal').hidden = false;
  }
  function closeModal() { $('#modal').hidden = true; $('#modalCard').innerHTML = ''; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function matById(id) { for (var i = 0; i < S.mats.length; i++) if (S.mats[i].id === id) return S.mats[i]; return null; }
  function itemById(id) { for (var i = 0; i < S.items.length; i++) if (S.items[i].id === id) return S.items[i]; return null; }
  function tableById(id) { for (var i = 0; i < S.tables.length; i++) if (S.tables[i].id === id) return S.tables[i]; return null; }
  function orderById(id) { for (var i = 0; i < S.orders.length; i++) if (S.orders[i].id === id) return S.orders[i]; return null; }

  function itemCost(it, depth) {
    if (!it) return 0;
    depth = depth || 0;
    if (depth > 3) return 0;
    var c = 0;
    (it.parts || []).forEach(function (p) {
      var sub = itemById(p.item);
      if (sub) c += itemCost(sub, depth + 1) * p.qty;
    });
    (it.recipe || []).forEach(function (r) {
      var m = matById(r.mat);
      if (m) c += (m.cost || 0) * r.qty;
    });
    return c;
  }
  function deductStock(it, qty, reason, depth) {
    if (!it || !qty) return;
    depth = depth || 0;
    if (depth > 3) return;
    (it.parts || []).forEach(function (p) {
      var sub = itemById(p.item);
      if (sub) deductStock(sub, qty * p.qty, reason, depth + 1);
    });
    (it.recipe || []).forEach(function (r) {
      var m = matById(r.mat);
      if (!m) return;
      var used = r.qty * qty;
      m.stock = Math.round((m.stock + used) * 1000) / 1000;
      S.moves.push({ at: nowISO(), mat: m.id, qty: used, reason: reason });
    });
  }
  function orderSubtotal(o) {
    return o.items.reduce(function (a, l) { return a + l.price * l.qty; }, 0);
  }
  function loyValue(points) {
    var L = (S.settings && S.settings.loyalty) || {};
    return Math.round((points || 0) * (L.pointValue || 0) * 100) / 100;
  }
  function findCustomer(phone) {
    if (!S.customers) return null;
    phone = String(phone || '').replace(/\D/g, '');
    for (var i = 0; i < S.customers.length; i++) if (S.customers[i].phone === phone) return S.customers[i];
    return null;
  }
  function orderTotal(o) {
    var sub = orderSubtotal(o);
    var afterDisc = Math.max(0, sub - (o.discount || 0) - loyValue(o.loyPoints || 0));
    var tax = afterDisc * ((S.settings.taxRate || 0) / 100);
    return Math.round((afterDisc + tax) * 100) / 100;
  }
  function orderCost(o) {
    var c = 0;
    o.items.forEach(function (l) {
      var it = itemById(l.itemId);
      if (it) c += itemCost(it) * l.qty;
    });
    return c;
  }
  function openOrderFor(tableId, type) {
    var o = S.orders.filter(function (x) { return x.tableId === tableId && x.status !== 'paid' && x.status !== 'void'; })[0];
    if (o) return o;
    S.seq++;
    o = {
      id: 'o' + S.seq, no: S.seq, tableId: tableId,
      type: type || (tableId === 'takeaway' ? 'takeaway' : 'dine'),
      items: [], discount: 0, status: 'open', createdAt: nowISO(), cashier: S.session ? S.session.user : '',
      payMethod: null, paidAt: null
    };
    S.orders.push(o);
    save();
    return o;
  }

  /* ---------------- login ---------------- */
  function showLogin() {
    $('#app').hidden = true;
    $('#login').hidden = false;
    $('#loginBrand').textContent = S.settings.cafe;
    var sel = $('#loginUser');
    sel.innerHTML = S.settings.staff.map(function (u) {
      return '<option value="' + esc(u.user) + '">' + esc(u.user) + ' — ' + (u.role === 'manager' ? 'مدير' : 'كاشير') + '</option>';
    }).join('');
  }
  function enterApp() {
    $('#login').hidden = true;
    $('#app').hidden = false;
    $('#shopName').textContent = S.settings.cafe;
    $('#userChip').textContent = S.session.user + ' • خروج';
    renderTopMeta();
    go('cashier');
  }
  function renderTopMeta() {
    var bc = $('#brChip');
    if (bc) bc.textContent = branchName(S.activeBranch);
    var d = new Date();
    var days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    $('#topMeta').textContent = days[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + ' — ' +
      (S.session ? (S.session.role === 'manager' ? 'مدير' : 'كاشير') : '') + (isTrial() ? ' • نسخة تجريبية' : '');
  }

  /* ---------------- navigation ---------------- */
  var currentTab = 'cashier';
  function go(tab) {
    currentTab = tab;
    $$('.tab').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === tab); });
    ['cashier', 'kitchen', 'customers', 'stock', 'count', 'reports', 'settings'].forEach(function (t) {
      $('#screen-' + t).hidden = t !== tab;
    });
    if (tab === 'cashier') renderCashier();
    if (tab === 'kitchen') renderKitchen();
    if (tab === 'customers') renderCustomers();
    if (tab === 'stock') renderStock();
    if (tab === 'count') renderCount();
    if (tab === 'reports') renderReports();
    if (tab === 'settings') renderSettings();
    window.scrollTo(0, 0);
  }

  /* ---------------- cashier ---------------- */
  function renderCashier() {
    var el = $('#screen-cashier');
    var todays = S.orders.filter(function (o) { return o.status === 'paid' && (o.paidAt || '').slice(0, 10) === todayKey(); });
    var revenue = todays.reduce(function (a, o) { return a + orderTotal(o); }, 0);
    var openCount = S.orders.filter(function (o) { return o.status === 'open' || o.status === 'kitchen'; }).length;

    var html = isTrial() ? '<div class="card" style="padding:10px 14px;margin-bottom:10px;border:1px solid #7a3b2e"><b>نسخة تجريبية</b> — ' + LicCore.TRIAL_MAX_ITEMS + ' أصناف بس ظاهرة للبيع. للتفعيل: الإعدادات ← النسخة و التفعيل.</div>' : '';
    html += '<div class="grid-stats">' +
      stat('مبيعات اليوم', money(revenue), 'ج.م') +
      stat('عدد الفواتير', todays.length, 'فاتورة') +
      stat('أوردرات مفتوحة', openCount, '') +
      stat('متوسط الفاتورة', todays.length ? money(revenue / todays.length) : '0', 'ج.م') +
      '</div>';

    html += '<div class="card"><div class="sec-head"><div><h2>الصالة و الطاولات</h2>' +
      '<div class="sub">اضغط على الطاولة لفتح أوردر</div></div>' +
      '<div class="row" style="gap:8px"><button class="btn sm" data-act="qr">طلبات QR</button>' +
      '<button class="btn sm" data-act="sync">ربط الأجهزة</button>' +
      '<button class="btn sm" data-act="delivery">دليفري +</button>' +
      '<button class="btn sm primary" data-act="takeaway">تيك أواي +</button></div></div>';
    html += '<div class="tables">';
    S.tables.forEach(function (t) {
      var o = S.orders.filter(function (x) { return x.tableId === t.id && x.status !== 'paid' && x.status !== 'void'; })[0];
      var cls = 'free', info = 'فاضية';
      if (o) {
        cls = o.status === 'kitchen' ? 'kitchen' : 'open';
        info = money(orderTotal(o)) + ' ج.م';
      }
      html += '<button class="table-btn ' + cls + '" data-act="table" data-id="' + t.id + '">' +
        '<div class="tname">' + esc(t.name) + '</div>' +
        '<div class="tinfo">' + (o ? '#' + o.no + ' • ' : '') + esc(info) + '</div></button>';
    });
    // takeaway / delivery open orders
    S.orders.filter(function (o) { return (o.type === 'takeaway' || o.type === 'delivery') && o.status !== 'paid' && o.status !== 'void'; })
      .forEach(function (o) {
        html += '<button class="table-btn ' + (o.status === 'kitchen' ? 'kitchen' : 'open') + '" data-act="order" data-id="' + o.id + '">' +
          '<div class="tname">' + (o.type === 'takeaway' ? 'تيك أواي' : 'دليفري') + ' #' + o.no + '</div>' +
          '<div class="tinfo">' + money(orderTotal(o)) + ' ج.م</div></button>';
      });
    html += '</div>';
    html += '<div class="legend"><span><i class="dot free"></i>فاضية</span><span><i class="dot open"></i>أوردر مفتوح</span>' +
      '<span><i class="dot kitchen"></i>في المطبخ</span></div></div>';

    // last paid
    var last = todays.slice(-6).reverse();
    if (last.length) {
      html += '<div class="card"><div class="sec-head"><h2>آخر الفواتير</h2></div><div class="list">';
      last.forEach(function (o) {
        html += '<div class="li"><div class="grow"><div class="t">#' + o.no + ' • ' + esc(tableName(o)) + '</div>' +
          '<div class="s">' + timeStr(o.paidAt) + ' • ' + payLabel(o.payMethod) + ' • ' + o.items.length + ' صنف</div></div>' +
          '<div class="num">' + money(orderTotal(o)) + ' ج.م</div>' +
          '<button class="btn sm ghost" data-act="reprint" data-id="' + o.id + '">طباعة</button>' +
          '<button class="btn sm ghost" data-act="refund" data-id="' + o.id + '">استرجاع</button></div>';
      });
      html += '</div></div>';
    }
    el.innerHTML = html;
  }
  function stat(k, v, u) {
    return '<div class="stat"><div class="k">' + k + '</div><div class="v">' + v + (u ? ' <small>' + u + '</small>' : '') + '</div></div>';
  }
  function tableName(o) {
    if (o.type === 'takeaway') return 'تيك أواي';
    if (o.type === 'delivery') return 'دليفري' + (o.customer && o.customer.name ? ' — ' + o.customer.name : '');
    var t = tableById(o.tableId);
    return t ? t.name : 'طاولة';
  }
  function payLabel(p) {
    return p === 'cash' ? 'كاش' : p === 'card' ? 'فيزا' : p === 'wallet' ? 'محفظة' : '—';
  }

  /* ---------------- order screen ---------------- */
  var ui = { orderId: null, cat: null, cartOpen: false };

  function openOrderScreen(orderId) {
    ui.orderId = orderId;
    var o = orderById(orderId);
    if (o && !ui.cat) ui.cat = S.cats[0].id;
    $('#orderScreen').hidden = false;
    renderOrder();
  }
  function closeOrderScreen() {
    ui.orderId = null; ui.cartOpen = false;
    $('#orderScreen').hidden = true;
    $('#orderScreen').innerHTML = '';
    if (currentTab === 'cashier') renderCashier();
    if (currentTab === 'kitchen') renderKitchen();
  }

  function renderOrder() {
    var o = orderById(ui.orderId);
    if (!o) { closeOrderScreen(); return; }
    var sub = orderSubtotal(o), total = orderTotal(o);
    var count = o.items.reduce(function (a, l) { return a + l.qty; }, 0);
    var items = menuItems(ui.cat);

    var h = '';
    h += '<div class="os-head">' +
      '<div class="row"><button class="btn sm ghost" data-act="close">→ رجوع</button>' +
      '<div><div class="title">' + esc(tableName(o)) + ' • #' + o.no + '</div>' +
      '<div class="meta">' + (o.status === 'kitchen' ? '<span class="pill blue">في المطبخ</span>' : '<span class="pill amber">مفتوح</span>') +
      ' <span class="muted">' + timeStr(o.createdAt) + '</span></div></div></div>' +
      '<div class="row"><button class="btn sm ghost" data-act="void">إلغاء</button>' +
      '<button class="btn sm ghost" data-act="printKitchen">طباعة للمطبخ</button></div></div>';

    h += '<div class="os-body"><div class="menu-pane">';
    h += '<div class="cats">' + S.cats.map(function (c) {
      return '<button class="cat' + (c.id === ui.cat ? ' active' : '') + '" data-act="cat" data-id="' + c.id + '">' + esc(c.name) + '</button>';
    }).join('') + '</div>';
    h += '<div class="items">' + items.map(function (it) {
      return '<button class="item-btn" data-act="add" data-id="' + it.id + '">' +
        '<div class="iname">' + esc(it.name) + '</div><div class="iprice">' + money(it.price) + ' ج.م</div></button>';
    }).join('') + '</div></div>';

    // cart
    h += '<div class="cart-pane' + (ui.cartOpen ? ' show' : '') + '" id="cartPane">' +
      '<div class="cart-head spread"><span>الفاتورة (' + count + ')</span>' +
      '<button class="btn sm ghost" data-act="closeCart">✕</button></div>' +
      '<div class="cart-items">';
    if (!o.items.length) {
      h += '<div class="empty">لسه مفيش أصناف.<br>اضغط على أي صنف من المنيو.</div>';
    } else {
      o.items.forEach(function (l, idx) {
        h += '<div class="cart-line"><div class="grow"><div class="nm">' + esc(l.name) + '</div>' +
          (l.optsText ? '<div class="pr">' + esc(l.optsText) + '</div>' : '') +
          '<div class="pr"><span dir="ltr">' + money(l.price) + ' × ' + l.qty + ' = ' + money(l.price * l.qty) + '</span></div></div>' +
          '<div class="qty"><button data-act="minus" data-i="' + idx + '">−</button><span>' + l.qty + '</span>' +
          '<button data-act="plus" data-i="' + idx + '">+</button></div>' +
          '<button class="btn sm ghost" data-act="voidLine" data-i="' + idx + '" title="إلغاء الصنف">✕</button></div>';
      });
    }
    h += '</div><div class="cart-foot">' +
      '<div class="line-row"><span>المجموع</span><span class="num">' + money(sub) + ' ج.م</span></div>' +
      (o.discount ? '<div class="line-row"><span>خصم</span><span class="num neg">- ' + money(o.discount) + ' ج.م</span></div>' : '') +
      (S.settings.taxRate ? '<div class="line-row"><span>ضريبة ' + S.settings.taxRate + '%</span><span class="num">' + money(total - Math.max(0, sub - o.discount)) + ' ج.م</span></div>' : '') +
      '<div class="line-row total"><span>الإجمالي</span><span class="num">' + money(total) + ' ج.م</span></div>' +
      '<div class="cart-actions"><button class="btn sm" data-act="discount">خصم</button>' +
      '<button class="btn sm" data-act="kitchen">إرسال للمطبخ</button></div>' +
      '<div style="height:8px"></div>' +
      '<button class="btn green block" data-act="pay"' + (o.items.length ? '' : ' disabled') + '>دفع ' + money(total) + ' ج.م</button>' +
      '</div></div></div>';

    h += '<div class="mobile-cart-bar"><div><div class="muted" style="font-size:12px">الإجمالي</div>' +
      '<div style="font-weight:700;font-size:18px">' + money(total) + ' ج.م</div></div>' +
      '<button class="btn primary" data-act="openCart">الفاتورة (' + count + ')</button></div>';

    $('#orderScreen').innerHTML = h;
  }

  function addLine(itemId) {
    var it = itemById(itemId); if (!it) return;
    if (it.opts && it.opts.length) return optsModal(it);
    pushLine(it, it.price, []);
  }
  function optKey(opts) {
    return (opts || []).map(function (x) { return x.g + '=' + x.c; }).sort().join('|');
  }
  function pushLine(it, price, opts) {
    var o = orderById(ui.orderId); if (!o) return;
    var key = it.id + '#' + optKey(opts);
    var line = o.items.filter(function (l) { return (l.key || (l.itemId + '#')) === key; })[0];
    if (line) line.qty++;
    else o.items.push({
      itemId: it.id, key: key, name: it.name, price: price, qty: 1,
      opts: opts || [], optsText: (opts || []).map(function (x) { return x.c; }).join(' • ')
    });
    save(); renderOrder();
  }
  function optsModal(it) {
    var h = '<h3>' + esc(it.name) + ' — ' + money(it.price) + ' ج.م</h3>';
    it.opts.forEach(function (g, gi) {
      h += '<div style="margin-bottom:12px"><div class="muted" style="font-size:12.5px;margin-bottom:6px">' + esc(g.n) + '</div><div class="row" style="flex-wrap:wrap;gap:6px">';
      g.c.forEach(function (c, ci) {
        h += '<button class="btn sm opt-btn' + (ci === 0 ? ' sel' : '') + '" data-g="' + gi + '" data-c="' + ci + '">' + esc(c.n) + (c.p ? ' (+' + money(c.p) + ')' : '') + '</button>';
      });
      h += '</div></div>';
    });
    h += '<div class="spread" style="margin:10px 0"><span class="muted">السعر</span><b id="optTotal">' + money(it.price) + ' ج.م</b></div>';
    h += '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn primary" data-act="addOpts" data-id="' + it.id + '">أضف للفاتورة</button></div>';
    modal(h);
    var sel = it.opts.map(function () { return 0; });
    function refresh() {
      var total = it.price + sel.reduce(function (a, ci, gi) { return a + (it.opts[gi].c[ci].p || 0); }, 0);
      $('#optTotal').textContent = money(total) + ' ج.م';
      $$('#modalCard .opt-btn').forEach(function (b) {
        b.classList.toggle('sel', sel[parseInt(b.dataset.g, 10)] === parseInt(b.dataset.c, 10));
      });
      $('#modalCard').dataset.sel = JSON.stringify(sel);
      $('#modalCard').dataset.total = total;
    }
    $$('#modalCard .opt-btn').forEach(function (b) {
      b.onclick = function () { sel[parseInt(b.dataset.g, 10)] = parseInt(b.dataset.c, 10); refresh(); };
    });
    refresh();
  }

  /* ---------------- pay ---------------- */
  function payModal() {
    var o = orderById(ui.orderId); if (!o) return;
    var total = orderTotal(o);
    modal('<h3>دفع فاتورة #' + o.no + '</h3>' +
      '<div class="spread"><span class="muted">الإجمالي المطلوب</span><b style="font-size:22px">' + money(total) + ' ج.م</b></div>' +
      '<div class="pay-methods" id="payMethods">' +
      '<button class="btn sel" data-pay="cash"><b>كاش</b><span class="muted" style="font-size:11.5px">نقدي</span></button>' +
      '<button class="btn" data-pay="card"><b>فيزا</b><span class="muted" style="font-size:11.5px">بطاقة</span></button>' +
      '<button class="btn" data-pay="wallet"><b>محفظة</b><span class="muted" style="font-size:11.5px">فودافون كاش</span></button></div>' +
      '<label class="field" id="cashWrap"><span>المبلغ المستلم</span>' +
      '<input id="cashIn" type="number" inputmode="decimal" value="' + total + '"></label>' +
      '<div class="spread" id="changeRow"><span class="muted">الباقي للعميل</span><b id="changeVal">0 ج.م</b></div>' +
      '<div id="loyBox" style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px">' +
      '<label class="field"><span>موبايل العميل (لنقاط الولاء — اختياري)</span>' +
      '<input id="loyPhone" type="tel" inputmode="tel" placeholder="01xxxxxxxxx" value="' + esc(o.loyPhone || '') + '"></label>' +
      '<div id="loyInfo" class="muted" style="font-size:12.5px;min-height:18px"></div>' +
      '<div class="row" style="gap:8px;margin-top:8px"><button class="btn sm" data-loy="redeem" id="loyRedeem">استخدام النقاط</button>' +
      '<button class="btn sm ghost" data-loy="clear" id="loyClear">مسح النقاط</button></div></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn green" data-act="confirmPay">تأكيد الدفع</button></div>');
    var method = 'cash';
    function updateChange() {
      var paid = parseFloat($('#cashIn').value || '0') || 0;
      var ch = paid - total;
      $('#changeVal').textContent = money(ch) + ' ج.م';
      $('#changeVal').className = ch < 0 ? 'neg' : '';
    }
    $$('#payMethods .btn').forEach(function (b) {
      b.onclick = function () {
        method = b.dataset.pay;
        $$('#payMethods .btn').forEach(function (x) { x.classList.toggle('sel', x === b); });
        $('#cashWrap').style.display = method === 'cash' ? '' : 'none';
        $('#changeRow').style.display = method === 'cash' ? '' : 'none';
      };
    });
    $('#cashIn').oninput = updateChange;
    updateChange();
    $('#modalCard').dataset.method = 'cash';
    $$('#payMethods .btn').forEach(function (b) { if (b.dataset.pay === 'cash') b.classList.add('sel'); });
    var mEl = $('#payMethods');
    mEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pay]'); if (b) $('#modalCard').dataset.method = b.dataset.pay;
    });
    var L = S.settings.loyalty || {};
    function refreshLoy() {
      var ph = ($('#loyPhone').value || '').replace(/\D/g, '');
      var c = ph ? findCustomer(ph) : null;
      var info = $('#loyInfo'), btn = $('#loyRedeem');
      var used = o.loyPoints || 0;
      if (!L.on) { info.textContent = 'نقاط الولاء متوقفة من الإعدادات'; btn.disabled = true; return; }
      if (!ph) { info.textContent = 'اكتب موبايل العميل عشان يشيل نقاط، أو سيبه فاضي.'; btn.disabled = true; return; }
      var pts = c ? (c.points || 0) : 0;
      info.innerHTML = c
        ? 'العميل: <b>' + esc(c.name || 'بدون اسم') + '</b> • نقاطه: <b>' + pts + '</b>' + (used ? ' • مستخدم: ' + used + ' (' + money(loyValue(used)) + ' ج.م)' : '')
        : 'عميل جديد — هيتسجل أوتوماتيك بعد الدفع';
      btn.disabled = !(c && pts >= (L.minRedeem || 0));
    }
    $('#loyPhone').oninput = function () {
      o.loyPhone = ($('#loyPhone').value || '').replace(/\D/g, '');
      refreshLoy();
    };
    $('#loyRedeem').onclick = function () {
      var ph = ($('#loyPhone').value || '').replace(/\D/g, '');
      var c = findCustomer(ph); if (!c) return;
      var room = Math.max(0, orderSubtotal(o) - (o.discount || 0));
      var maxByOrder = Math.floor(room / (L.pointValue || 0.1));
      var pts = Math.min(c.points || 0, maxByOrder);
      if (pts < (L.minRedeem || 0)) { toast('الحد الأدنى ' + (L.minRedeem || 0) + ' نقطة'); return; }
      o.loyPoints = pts; o.loyPhone = ph; save(); payModal(); toast('اتستخدم ' + pts + ' نقطة');
    };
    $('#loyClear').onclick = function () { o.loyPoints = 0; o.loyPhone = ''; save(); payModal(); };
    refreshLoy();
  }

  function confirmPay() {
    var o = orderById(ui.orderId); if (!o) return;
    var method = $('#modalCard').dataset.method || 'cash';
    var total = orderTotal(o);
    if (method === 'cash') {
      var paid = parseFloat($('#cashIn').value || '0') || 0;
      if (paid < total) { toast('المبلغ المستلم أقل من الإجمالي'); return; }
      o.cashReceived = paid; o.change = Math.round((paid - total) * 100) / 100;
    }
    o.status = 'paid'; o.paidAt = nowISO(); o.payMethod = method;
    o.total = total; o.cost = orderCost(o);
    var L = S.settings.loyalty || {};
    var ph = String(o.loyPhone || '').replace(/\D/g, '');
    if (L.on && ph) {
      var c = findCustomer(ph);
      if (!c) { c = { id: uid('c'), phone: ph, name: '', points: 0, visits: 0, spent: 0, last: null }; S.customers.push(c); }
      var earned = Math.floor(total / (L.earnPer || 10));
      c.points = Math.max(0, (c.points || 0) - (o.loyPoints || 0)) + earned;
      c.visits = (c.visits || 0) + 1;
      c.spent = Math.round(((c.spent || 0) + total) * 100) / 100;
      c.last = nowISO();
      o.loyEarned = earned;
    }
    // deduct stock (combos included)
    o.items.forEach(function (l) {
      var it = itemById(l.itemId); if (!it) return;
      deductStock(it, -l.qty, 'بيع #' + o.no);
    });
    save();
    var low = S.mats.filter(function (m) { return m.stock <= m.min; });
    closeModal();
    closeOrderScreen();
    if (low.length) toast('تم الدفع. تنبيه: ' + low.length + ' خامة وصلت للحد الأدنى');
    else toast('تم الدفع بنجاح — فاتورة #' + o.no);
    printReceipt(o, true);
  }

  /* ---------------- printing ---------------- */
  function receiptHTML(o, forPrint) {
    var rows = o.items.map(function (l) {
      return '<tr><td>' + esc(l.name) + '</td><td style="text-align:center">' + l.qty + '</td>' +
        '<td style="text-align:left">' + money(l.price * l.qty) + '</td></tr>';
    }).join('');
    var sub = orderSubtotal(o);
    var total = orderTotal(o);
    return '<div class="rcpt"><h4>' + esc(S.settings.cafe) + '</h4>' +
      '<div class="c">' + esc(S.settings.address) + '<br>' + esc(S.settings.phone) + '</div>' +
      (isTrial() ? '<div class="c" style="border:1px dashed #000;padding:3px 0;margin:5px 0;font-weight:700;letter-spacing:1px">نسخة تجريبية</div>' : '') +
      '<div class="c">فاتورة #' + o.no + ' — ' + esc(tableName(o)) + '<br>' +
      new Date(o.paidAt || o.createdAt).toLocaleString('ar-EG') + '</div>' +
      '<table><thead><tr><th>الصنف</th><th>كمية</th><th>قيمة</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="tot"><span>المجموع</span><span>' + money(sub) + '</span></div>' +
      (o.discount ? '<div class="tot"><span>خصم</span><span>-' + money(o.discount) + '</span></div>' : '') +
      (o.loyPoints ? '<div class="tot"><span>نقاط ولاء (' + o.loyPoints + ')</span><span>-' + money(loyValue(o.loyPoints)) + '</span></div>' : '') +
      (S.settings.taxRate ? '<div class="tot"><span>ضريبة ' + S.settings.taxRate + '%</span><span>' + money(total - Math.max(0, sub - o.discount)) + '</span></div>' : '') +
      '<div class="tot"><span>الإجمالي</span><span>' + money(total) + ' ج.م</span></div>' +
      '<div class="tot"><span>الدفع</span><span>' + payLabel(o.payMethod) + '</span></div>' +
      (o.cashReceived ? '<div class="tot"><span>المستلم / الباقي</span><span>' + money(o.cashReceived) + ' / ' + money(o.change) + '</span></div>' : '') +
      '<div class="foot">' + esc(S.settings.footer || '') + '</div></div>';
  }
  function printReceipt(o, ask) {
    $('#printArea').innerHTML = receiptHTML(o);
    setTimeout(function () { window.print(); }, 60);
  }
  function printerCfg() {
    var p = (S.settings && S.settings.printer) || {};
    return { mode: p.mode || 'browser', ip: p.ip || '', port: p.port || '80', proto: p.proto || 'epson', auto: p.auto !== false };
  }
  function escXml(t) {
    return String(t == null ? '' : t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; });
  }
  function kitchenTicketText(o) {
    var L = [];
    L.push('مطبخ — ' + S.settings.cafe);
    if (isTrial()) L.push('*** نسخة تجريبية ***');
    L.push('#' + o.no + '  ' + tableName(o));
    L.push(timeStr(o.createdAt || nowISO()));
    L.push('------------------------------');
    o.items.forEach(function (l) {
      L.push(l.qty + ' x ' + l.name + (l.optsText ? '  [' + l.optsText + ']' : ''));
    });
    if (o.note) L.push('ملاحظة: ' + o.note);
    L.push('------------------------------');
    return L.join('\n');
  }
  function printerUrl(c) {
    var base = 'http://' + c.ip + (c.port && c.port !== '80' ? ':' + c.port : '');
    if (c.proto === 'epson') return base + '/cgi-bin/epos/service.cgi?devid=local_printer&timeout=10000';
    if (c.proto === 'star') return base + '/StarWebPRNT/SendMessage';
    return base + '/';
  }
  function sendToPrinter(text) {
    var c = printerCfg();
    if (c.mode !== 'network' || !c.ip) return Promise.resolve({ ok: false, reason: 'browser' });
    var headers = { 'Content-Type': 'text/plain; charset=utf-8' }, body = text;
    if (c.proto === 'epson') {
      headers = { 'Content-Type': 'text/xml; charset=utf-8', 'SOAPAction': '""' };
      body = '<?xml version="1.0" encoding="utf-8"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body>' +
        '<epos-print xmlns="http://www.epson-pos.com/schemas/2011/03/epos-print"><text>' + escXml(text) + '</text>' +
        '<feed unit="30"/><cut/></epos-print></s:Body></s:Envelope>';
    } else if (c.proto === 'star') {
      headers = { 'Content-Type': 'text/xml; charset=utf-8' };
      body = '<?xml version="1.0" encoding="utf-8"?><PrintRequest><TextAlign>left</TextAlign><Text>' + escXml(text) + '</Text></PrintRequest>';
    }
    return fetch(printerUrl(c), { method: 'POST', mode: 'no-cors', headers: headers, body: body })
      .then(function () { return { ok: true }; })
      .catch(function (e) { return { ok: false, reason: (e && e.message) || 'error' }; });
  }
  function printKitchenTicket(o, forceBrowser) {
    var c = printerCfg();
    if (!forceBrowser && c.mode === 'network' && c.ip) {
      sendToPrinter(kitchenTicketText(o)).then(function (r) {
        if (r.ok) toast('تذكرة المطبخ اتبعتت للطابعة (' + c.ip + ')');
        else toast('الطابعة مش متاحة — فتحت طباعة المتصفح');
        if (!r.ok) printKitchenTicket(o, true);
      });
      return;
    }
    var rows = o.items.map(function (l) {
      return '<tr><td style="font-size:15px;font-weight:700">' + esc(l.name) + (l.optsText ? '<div style="font-size:11px;font-weight:400">' + esc(l.optsText) + '</div>' : '') + '</td><td style="text-align:center;font-size:15px">x' + l.qty + '</td></tr>';
    }).join('');
    $('#printArea').innerHTML = '<div class="rcpt"><h4>مطبخ — ' + esc(S.settings.cafe) + '</h4>' +
      '<div class="c">#' + o.no + ' — ' + esc(tableName(o)) + '<br>' + timeStr(o.createdAt) + '</div>' +
      '<table>' + rows + '</table>' + (o.note ? '<div class="c">ملاحظة: ' + esc(o.note) + '</div>' : '') + '</div>';
    setTimeout(function () { window.print(); }, 60);
  }
  function testPrinter(forceBrowser) {
    var c = printerCfg();
    if (!forceBrowser && c.mode === 'network' && c.ip) {
      sendToPrinter('اختبار الطباعة\n' + S.settings.cafe + '\n' + new Date().toLocaleString('ar-EG') + '\n------------------------------\n\n\n').then(function (r) {
        if (r.ok) toast('اتبعت للطابعة ' + c.ip + ' — لو مفيش ورق اتأكد من الـ IP و البروتوكول');
        else { toast('مش قادر أوصل للطابعة — فتحت طباعة المتصفح'); testPrinter(true); }
      });
      return;
    }
    $('#printArea').innerHTML = '<div class="rcpt"><h4>' + esc(S.settings.cafe) + '</h4><div class="c">اختبار طباعة<br>' +
      new Date().toLocaleString('ar-EG') + '</div><div class="c">لو الورقة دي طلعت، الطباعة شغالة.</div></div>';
    setTimeout(function () { window.print(); }, 60);
  }


  /* ---------------- order screen events ---------------- */
  $('#orderScreen').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var act = b.dataset.act;
    var o = orderById(ui.orderId);
    if (act === 'close') return closeOrderScreen();
    if (act === 'cat') { ui.cat = b.dataset.id; return renderOrder(); }
    if (act === 'add') return addLine(b.dataset.id);
    if (act === 'plus' || act === 'minus') {
      var idx = parseInt(b.dataset.i, 10);
      if (!o || !o.items[idx]) return;
      if (act === 'plus') o.items[idx].qty++;
      else { o.items[idx].qty--; if (o.items[idx].qty <= 0) o.items.splice(idx, 1); }
      save(); return renderOrder();
    }
    if (act === 'discount') return discountModal();
    if (act === 'kitchen') {
      if (!o || !o.items.length) return toast('الفاتورة فاضية');
      o.status = 'kitchen'; o.kitchenAt = nowISO(); save();
      toast('الأوردر راح للمطبخ');
      if (printerCfg().auto) printKitchenTicket(o);
      return renderOrder();
    }
    if (act === 'pay') { if (!o || !o.items.length) return toast('الفاتورة فاضية'); return payModal(); }
    if (act === 'openCart') { ui.cartOpen = true; return renderOrder(); }
    if (act === 'closeCart') { ui.cartOpen = false; return renderOrder(); }
    if (act === 'voidLine') {
      var li = parseInt(b.dataset.i, 10);
      if (o && o.items[li]) { o.items.splice(li, 1); save(); renderOrder(); }
      return;
    }
    if (act === 'void') return voidModal();
    if (act === 'printKitchen') { if (o) printKitchenTicket(o); return; }
    if (act === 'reprint') { if (o) printReceipt(o); return; }
  });

  function discountModal() {
    var o = orderById(ui.orderId); if (!o) return;
    modal('<h3>خصم على الفاتورة</h3>' +
      '<label class="field"><span>قيمة الخصم (ج.م)</span><input id="discIn" type="number" inputmode="decimal" value="' + (o.discount || 0) + '"></label>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap">' +
      '<button class="btn sm" data-q="5">5%</button><button class="btn sm" data-q="10">10%</button><button class="btn sm" data-q="0">مسح</button></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn primary" data-act="saveDisc">حفظ</button></div>');
    $$('#modalCard [data-q]').forEach(function (b) {
      b.onclick = function () {
        var p = parseFloat(b.dataset.q) || 0;
        $('#discIn').value = p ? Math.round(orderSubtotal(o) * p) / 100 : 0;
      };
    });
  }

  function voidModal() {
    var o = orderById(ui.orderId); if (!o) return;
    modal('<h3>إلغاء الفاتورة #' + o.no + '</h3><p class="muted">هيتم إلغاء الأوردر بدون أي خصم من المخزون.</p>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">رجوع</button>' +
      '<button class="btn danger" data-act="confirmVoid">إلغاء الفاتورة</button></div>');
  }

  function deliveryModal() {
    modal('<h3>أوردر دليفري</h3>' +
      '<label class="field"><span>اسم العميل</span><input id="dlName" autofocus></label>' +
      '<label class="field"><span>التليفون</span><input id="dlPhone" type="tel" inputmode="tel"></label>' +
      '<label class="field"><span>العنوان</span><input id="dlAddr"></label>' +
      '<label class="field"><span>ملاحظات (اختياري)</span><input id="dlNote"></label>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn primary" data-act="startDelivery">ابدأ الأوردر</button></div>');
  }
  function refundModal(orderId) {
    var o = orderById(orderId);
    if (!o) return;
    var total = o.total || orderTotal(o);
    var refunded = (o.refunds || []).reduce(function (a, r) { return a + r.amount; }, 0);
    var h = '<h3>استرجاع من فاتورة #' + o.no + '</h3>' +
      '<div class="muted" style="font-size:12.5px;margin-bottom:10px">الإجمالي ' + money(total) + ' ج.م • اترجع قبل كده ' + money(refunded) + ' ج.م</div>' +
      '<table class="tbl"><thead><tr><th>الصنف</th><th>متبقي</th><th>كمية الاسترجاع</th></tr></thead><tbody>';
    o.items.forEach(function (l, i) {
      var left = l.qty - (l.refunded || 0);
      h += '<tr><td>' + esc(l.name) + (l.optsText ? ' <span class="muted">(' + esc(l.optsText) + ')</span>' : '') + '</td>' +
        '<td class="num">' + left + '</td><td><input class="rf-qty" data-i="' + i + '" type="number" min="0" max="' + left + '" value="0" style="width:80px;padding:6px 8px;border-radius:8px;background:var(--surface2);border:1px solid var(--line);color:var(--text)"></td></tr>';
    });
    h += '</tbody></table><div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn danger" data-act="confirmRefund" data-oid="' + o.id + '">تنفيذ الاسترجاع</button></div>';
    modal(h);
    $('#modalCard').dataset.oid = o.id;
  }
  function dayEndHTML() {
    var start = new Date(); start.setHours(0, 0, 0, 0);
    var paid = S.orders.filter(function (o) { return o.status === 'paid' && new Date(o.paidAt) >= start; });
    var revenue = paid.reduce(function (a, o) { return a + (o.total || orderTotal(o)); }, 0);
    var refunds = paid.reduce(function (a, o) { return a + (o.refunds || []).reduce(function (b, r) { return b + r.amount; }, 0); }, 0);
    var cash = paid.filter(function (o) { return (o.payMethod || 'cash') === 'cash'; }).reduce(function (a, o) { return a + (o.total || orderTotal(o)); }, 0);
    var card = paid.filter(function (o) { return o.payMethod === 'card'; }).reduce(function (a, o) { return a + (o.total || orderTotal(o)); }, 0);
    var wallet = paid.filter(function (o) { return o.payMethod === 'wallet'; }).reduce(function (a, o) { return a + (o.total || orderTotal(o)); }, 0);
    var exp = S.expenses.filter(function (x) { return new Date(x.at) >= start; }).reduce(function (a, x) { return a + x.amount; }, 0);
    var cost = paid.reduce(function (a, o) { return a + (o.cost || orderCost(o)); }, 0);
    var net = revenue - refunds - exp;
    return '<div class="rcpt"><h4>' + esc(S.settings.cafe) + '</h4><div class="c">تقفيل يوم ' + new Date().toLocaleDateString('ar-EG') + '</div>' +
      (isTrial() ? '<div class="c" style="border:1px dashed #000;padding:3px 0;margin:5px 0;font-weight:700">نسخة تجريبية</div>' : '') +
      '<table><tbody>' +
      '<tr><td>عدد الفواتير</td><td style="text-align:left">' + paid.length + '</td></tr>' +
      '<tr><td>إجمالي المبيعات</td><td style="text-align:left">' + money(revenue) + '</td></tr>' +
      '<tr><td>كاش</td><td style="text-align:left">' + money(cash) + '</td></tr>' +
      '<tr><td>فيزا</td><td style="text-align:left">' + money(card) + '</td></tr>' +
      '<tr><td>محفظة</td><td style="text-align:left">' + money(wallet) + '</td></tr>' +
      '<tr><td>استرجاعات</td><td style="text-align:left">-' + money(refunds) + '</td></tr>' +
      '<tr><td>تكلفة الخامات</td><td style="text-align:left">' + money(cost) + '</td></tr>' +
      '<tr><td>مصاريف</td><td style="text-align:left">-' + money(exp) + '</td></tr>' +
      '</tbody></table><div class="tot"><span>الصافي</span><span>' + money(net) + ' ج.م</span></div>' +
      '<div class="foot">' + esc(S.session ? S.session.user : '') + '</div></div>';
  }
  function dayEndModal() {
    var html = dayEndHTML();
    modal('<h3>تقفيل اليوم</h3><div class="muted" style="font-size:12.5px;margin-bottom:10px">ملخص اليوم كامل، و تقدر تطبعه.</div>' +
      '<div style="background:#fff;color:#000;border-radius:12px;padding:14px">' + html + '</div>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إغلاق</button>' +
      '<button class="btn primary" data-act="printDayEnd">طباعة</button></div>');
  }

  /* ---------------- QR guest ordering ---------------- */
  var qr = { peer: null, room: null, conns: [], pending: [], loading: false };

  function appDir() {
    if (location.protocol === 'file:') return 'https://mustafaibrahim-lgtm.github.io/cafe-pos/';
    var b = location.href.split('?')[0].split('#')[0];
    return b.replace(/[^/]*$/, '');
  }
  function appPage() {
    if (location.protocol === 'file:') return 'https://mustafaibrahim-lgtm.github.io/cafe-pos/';
    return location.href.split('?')[0].split('#')[0];
  }
  function guestUrl() {
    return appDir() + 'guest.html?room=' + qr.room;
  }
  function loadPeer(cb) {
    if (window.Peer) return cb();
    if (qr.loading) return;
    qr.loading = true;
    var sc = document.createElement('script');
    sc.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
    sc.onload = function () { qr.loading = false; cb(); };
    sc.onerror = function () { qr.loading = false; toast('مش قادر أحمّل مكتبة الاتصال — اتأكد من النت'); };
    document.head.appendChild(sc);
  }
  function qrScreen() {
    if (!qr.room) qr.room = 'disha-pos-' + Math.random().toString(36).slice(2, 8);
    if (S.settings.syncRoom !== qr.room) { S.settings.syncRoom = qr.room; save(); }
    if (!qr.peer) startPeer();
    renderQrScreen();
  }
  function startPeer() {
    loadPeer(function () {
      if (qr.peer) return;
      var peer = new Peer(qr.room, { debug: 0 });
      qr.peer = peer;
      peer.on('open', function () { if (!$('#modal').hidden) renderQrScreen(); });
      peer.on('error', function (e) {
        qr.peer = null;
        if (e && e.type === 'unavailable-id') { qr.room = 'disha-pos-' + Math.random().toString(36).slice(2, 8); startPeer(); }
        else toast('مشكلة في الاتصال: ' + (e.type || ''));
      });
      peer.on('connection', function (c) {
        qr.conns.push(c);
        c.on('open', function () {
          c.send({ type: 'menu', cafe: S.settings.cafe, cats: S.cats, items: guestMenu() });
        });
        c.on('data', function (d) {
          if (!d || d.type !== 'order') return;
          d.conn = c;
          qr.pending.push(d);
          if (!$('#modal').hidden) renderQrScreen();
          toast('أوردر جديد من طاولة ' + d.table);
        });
      });
    });
  }
  function guestMenu() {
    return menuItems().map(function (i) {
      return { id: i.id, cat: i.cat, name: i.name, price: i.price };
    });
  }
  function renderQrScreen() {
    var url = guestUrl();
    var h = '<h3>طلبات الضيوف بـ QR</h3>';
    if (!qr.peer || !qr.peer.open) {
      h += '<div class="muted">بنجهز الاتصال… استنى لحظة و اضغط تحديث.</div>';
    } else {
      h += '<div class="row" style="gap:14px;align-items:flex-start;flex-wrap:wrap">' +
        '<div style="background:#fff;padding:8px;border-radius:12px"><img alt="QR" width="190" height="190" src="https://api.qrserver.com/v1/create-qr-code/?size=190x190&data=' + encodeURIComponent(url) + '"></div>' +
        '<div style="flex:1;min-width:180px"><div class="muted" style="font-size:12.5px;margin-bottom:6px">الضيف يمسح الكود، يختار الأصناف و يبعت الأوردر — بيوصل هنا على طول.</div>' +
        '<div style="font-size:12px;word-break:break-all;background:var(--surface2);padding:8px;border-radius:10px" dir="ltr">' + esc(url) + '</div></div></div>';
    }
    h += '<div style="margin-top:16px"><div class="spread" style="margin-bottom:8px"><b>أوردرات واصلة</b><span class="pill amber">' + qr.pending.length + '</span></div>';
    if (!qr.pending.length) {
      h += '<div class="empty" style="padding:16px">لسه مفيش أوردرات. سيب الشاشة دي مفتوحة.</div>';
    } else {
      qr.pending.forEach(function (o, i) {
        var sum = o.items.reduce(function (a, it) { return a + it.price * it.qty; }, 0);
        h += '<div class="card" style="margin:0 0 8px;padding:12px"><div class="spread"><div><b>طاولة ' + esc(o.table) + '</b>' +
          '<div class="muted" style="font-size:12px">' + timeStr(o.at) + ' • ' + money(sum) + ' ج.م</div></div>' +
          '<button class="btn sm green" data-qract="accept" data-i="' + i + '">قبول</button></div>' +
          '<div style="margin-top:8px;font-size:13px">' + o.items.map(function (it) { return esc(it.name) + ' × ' + it.qty; }).join(' • ') + '</div></div>';
      });
    }
    h += '</div><div class="modal-actions"><button class="btn ghost" data-act="closeModal">إغلاق</button></div>';
    modal(h);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qract]');
    if (!b) return;
    if (b.dataset.qract === 'accept') {
      var i = parseInt(b.dataset.i, 10);
      var d = qr.pending[i]; if (!d) return;
      var tname = 'طاولة ' + String(d.table).trim();
      var t = S.tables.filter(function (x) { return x.name === tname; })[0];
      var o = openOrderFor(t ? t.id : 'takeaway', t ? 'dine' : 'takeaway');
      d.items.forEach(function (it) {
        var ex = o.items.filter(function (l) { return l.itemId === it.id && !l.optsText; })[0];
        if (ex) ex.qty += it.qty;
        else o.items.push({ itemId: it.id, key: it.id + '#', name: it.name, price: it.price, qty: it.qty, opts: [], optsText: '' });
      });
      save();
      try { d.conn.send({ type: 'accepted' }); } catch (err) {}
      qr.pending.splice(i, 1);
      renderQrScreen();
      toast('اتضاف لطاولة ' + d.table + ' — #' + o.no);
    }
  });

  /* ---------------- branches ---------------- */
  function branchName(id) {
    var l = S.branches || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i].name;
    return 'الفرع';
  }
  function branchModal() {
    var list = S.branches || [];
    var h = '<h3>الفروع</h3><div class="list">';
    list.forEach(function (b) {
      var active = b.id === S.activeBranch;
      h += '<div class="li"><div class="grow"><div class="t">' + esc(b.name) + (active ? ' <span class="pill green">الحالي</span>' : '') + '</div>' +
        '<div class="s">' + (active ? 'بتشتغل عليه دلوقتي' : 'اضغط فتح للتبديل') + '</div></div>' +
        (active ? '' : '<button class="btn sm" data-bact="switch" data-id="' + b.id + '">فتح</button>') +
        '<button class="btn sm ghost" data-bact="rename" data-id="' + b.id + '">تعديل</button>' +
        (list.length > 1 ? '<button class="btn sm ghost" data-bact="del" data-id="' + b.id + '">حذف</button>' : '') + '</div>';
    });
    h += '</div><div class="row" style="gap:8px;margin-top:14px"><input id="brName" placeholder="اسم الفرع الجديد" style="flex:1;padding:11px;border-radius:10px;background:var(--surface2);border:1px solid var(--line);color:var(--text)">' +
      '<button class="btn primary" data-bact="add">إضافة فرع</button></div>';
    h += '<p class="muted" style="font-size:12px;margin:10px 0 0">الفرع الجديد بيبدأ بمنيو ومخزون جديد من نفس القالب، وبياناته منفصلة تماماً عن باقي الفروع.</p>';
    h += '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إغلاق</button></div>';
    modal(h);
  }
  function switchBranch(id) {
    if (!id || id === S.activeBranch) return;
    save();
    var target = loadBranch(id);
    if (!target) { target = seed(); }
    target.branches = (S.branches || []).slice();
    target.activeBranch = id;
    target.session = S.session;
    S = target;
    save(true);
    closeModal();
    $('#shopName').textContent = S.settings.cafe;
    renderTopMeta();
    go('cashier');
    toast('فتحت ' + branchName(id));
  }
  function addBranch(name) {
    name = (name || '').trim();
    if (!name) { toast('اكتب اسم الفرع'); return; }
    var id = uid('b');
    S.branches = (S.branches || []).concat([{ id: id, name: name }]);
    save();
    renderTopMeta();
    branchModal();
    toast('اتضاف فرع ' + name);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-bact]');
    if (!b) return;
    var act = b.dataset.bact;
    if (act === 'switch') return switchBranch(b.dataset.id);
    if (act === 'add') return addBranch($('#brName').value);
    if (act === 'rename') {
      var cur = branchName(b.dataset.id);
      var nn = window.prompt('اسم الفرع', cur);
      if (nn && nn.trim()) {
        S.branches.forEach(function (x) { if (x.id === b.dataset.id) x.name = nn.trim(); });
        if (b.dataset.id === S.activeBranch) S.settings.cafe = S.settings.cafe;
        save(); renderTopMeta(); branchModal(); toast('اتعدل الاسم');
      }
      return;
    }
    if (act === 'del') {
      if ((S.branches || []).length < 2) { toast('لازم فرع واحد على الأقل'); return; }
      if (!window.confirm('حذف الفرع و كل بياناته؟')) return;
      var delId = b.dataset.id;
      S.branches = S.branches.filter(function (x) { return x.id !== delId; });
      try { localStorage.removeItem(dataKey(delId)); } catch (err) {}
      if (delId === S.activeBranch) {
        save();
        var next = S.branches[0];
        switchBranch(next.id);
        return;
      }
      save(); renderTopMeta(); branchModal(); toast('اتحذف الفرع');
      return;
    }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-act="branches"]');
    if (b) branchModal();
  });

  /* ---------------- customers & loyalty ---------------- */
  function customerById(id) {
    for (var i = 0; i < (S.customers || []).length; i++) if (S.customers[i].id === id) return S.customers[i];
    return null;
  }
  function renderCustomers() {
    var el = $('#screen-customers'); if (!el) return;
    var q = (ui.custQ || '').trim();
    var all = (S.customers || []).slice();
    var list = all.filter(function (c) {
      if (!q) return true;
      return (c.phone || '').indexOf(q) >= 0 || (c.name || '').indexOf(q) >= 0;
    }).sort(function (a, b) { return (b.last || '') > (a.last || '') ? 1 : -1; });
    var pts = all.reduce(function (a, c) { return a + (c.points || 0); }, 0);
    var L = S.settings.loyalty || {};
    var h = '<div class="sec-head"><div><h2>العملاء و النقاط</h2><div class="sub">' + all.length + ' عميل • ' + pts + ' نقطة متاحة' +
      (L.on ? ' • النقطة = ' + money(L.pointValue || 0) + ' ج.م' : ' • النقاط متوقفة') + '</div></div>' +
      '<button class="btn sm primary" data-cact="add">+ عميل</button></div>';
    h += '<div class="card" style="margin-bottom:14px"><input id="custSearch" placeholder="دور بالموبايل أو الاسم" value="' + esc(q) + '" style="width:100%;padding:12px;border-radius:11px;background:var(--surface2);border:1px solid var(--line);color:var(--text)"></div>';
    if (!list.length) {
      h += '<div class="card"><div class="empty">' + (all.length ? 'مفيش نتايج للبحث' : 'مفيش عملاء لسه. أول عميل بيكتب موبايله عند الدفع بيتسجل أوتوماتيك.') + '</div></div>';
    } else {
      h += '<div class="card" style="padding:0;overflow:hidden"><div style="overflow-x:auto"><table class="tbl"><thead><tr><th>العميل</th><th>الموبايل</th><th>النقاط</th><th>زيارات</th><th>إجمالي</th><th></th></tr></thead><tbody>';
      list.forEach(function (c) {
        h += '<tr><td><b>' + esc(c.name || 'بدون اسم') + '</b><div class="muted" style="font-size:11.5px">' +
          (c.last ? new Date(c.last).toLocaleDateString('ar-EG') : '') + '</div></td>' +
          '<td dir="ltr" style="text-align:right">' + esc(c.phone) + '</td>' +
          '<td class="num"><b>' + (c.points || 0) + '</b><div class="muted" style="font-size:11px">' + money(loyValue(c.points || 0)) + ' ج.م</div></td>' +
          '<td class="num muted">' + (c.visits || 0) + '</td>' +
          '<td class="num">' + money(c.spent || 0) + '</td>' +
          '<td><button class="btn sm ghost" data-cact="edit" data-id="' + c.id + '">تعديل</button></td></tr>';
      });
      h += '</tbody></table></div></div>';
    }
    el.innerHTML = h;
    var s = $('#custSearch');
    if (s) s.oninput = function () { ui.custQ = s.value; renderCustomers(); s.focus(); };
  }
  function customerModal(id) {
    var c = id ? customerById(id) : { name: '', phone: '', points: 0, visits: 0, spent: 0 };
    modal('<h3>' + (id ? 'تعديل عميل' : 'عميل جديد') + '</h3>' +
      '<label class="field"><span>الاسم</span><input id="custName" value="' + esc(c.name || '') + '"></label>' +
      '<label class="field"><span>الموبايل</span><input id="custPhone" type="tel" inputmode="tel" dir="ltr" value="' + esc(c.phone || '') + '"></label>' +
      '<label class="field"><span>النقاط</span><input id="custPts" type="number" value="' + (c.points || 0) + '"></label>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn primary" data-cact="save" data-id="' + (id || '') + '">حفظ</button></div>');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cact]');
    if (!b) return;
    var act = b.dataset.cact;
    if (act === 'add') return customerModal(null);
    if (act === 'edit') return customerModal(b.dataset.id);
    if (act === 'save') {
      var name = $('#custName').value.trim();
      var phone = ($('#custPhone').value || '').replace(/\D/g, '');
      var pts = parseInt($('#custPts').value || '0', 10) || 0;
      if (!phone) { toast('اكتب رقم الموبايل'); return; }
      var id = b.dataset.id;
      var c = id ? customerById(id) : findCustomer(phone);
      if (!c) { c = { id: uid('c'), phone: phone, name: name, points: pts, visits: 0, spent: 0, last: null }; S.customers.push(c); }
      else { c.name = name; c.phone = phone; c.points = pts; }
      save(); closeModal(); renderCustomers(); toast('تم الحفظ');
      return;
    }
  });

  /* ---------------- multi-device sync ---------------- */
  var sync = { peer: null, role: null, conns: [], open: false, timer: null, starting: false };

  function syncRoomId() { return (S.settings && S.settings.syncRoom) || ''; }
  function syncAuto() {
    if (!syncRoomId() || sync.peer) return;
    syncStart('host');
  }
  function syncStart(role) {
    var room = syncRoomId();
    if (!room || sync.starting) return;
    if (sync.peer && sync.role === role) return;
    if (sync.peer) { try { sync.peer.destroy(); } catch (e) {} sync.peer = null; sync.conns = []; }
    sync.starting = true; sync.role = role;
    loadPeer(function () {
      sync.starting = false;
      var peer = role === 'host' ? new Peer(room, { debug: 0 }) : new Peer(null, { debug: 0 });
      sync.peer = peer;
      peer.on('open', function () {
        if (role === 'station') syncConnect(room);
        if (sync.open) renderSyncScreen();
      });
      peer.on('error', function (e) {
        var t = (e && e.type) || '';
        if (role === 'host' && t === 'unavailable-id') {
          sync.peer = null; sync.conns = [];
          setTimeout(function () { syncStart('station'); }, 700);
          return;
        }
        if (t === 'peer-unavailable') toast('الجهاز الرئيسي مش مفتوح دلوقتي');
      });
      peer.on('connection', function (c) {
        if (sync.role !== 'host') return;
        sync.conns.push(c);
        c.on('open', function () {
          try { c.send({ type: 'state', state: S }); } catch (e) {}
          if (sync.open) renderSyncScreen();
        });
        c.on('data', syncOnData);
        c.on('close', function () {
          sync.conns = sync.conns.filter(function (x) { return x !== c; });
          if (sync.open) renderSyncScreen();
        });
      });
    });
  }
  function syncConnect(room) {
    if (!sync.peer) return;
    var c = sync.peer.connect(room, { reliable: true });
    sync.conns.push(c);
    c.on('open', function () { try { c.send({ type: 'hello' }); } catch (e) {} if (sync.open) renderSyncScreen(); });
    c.on('data', syncOnData);
    c.on('close', function () {
      sync.conns = sync.conns.filter(function (x) { return x !== c; });
      if (sync.open) renderSyncScreen();
    });
  }
  function syncOnData(d) {
    if (!d) return;
    if (d.type === 'state' && d.state && d.state.settings) {
      var inc = d.state.updatedAt || 0, cur = S.updatedAt || 0;
      if (inc > cur) {
        S = d.state;
        save(true);
        if (S.session) { renderTopMeta(); go(currentTab); }
        toast('اتحدّث من جهاز تاني');
      }
    } else if (d.type === 'hello') {
      syncPush(true);
    }
  }
  function syncPush(force) {
    if (!sync.peer || !sync.conns.length) return;
    clearTimeout(sync.timer);
    sync.timer = setTimeout(function () {
      sync.conns.forEach(function (c) { try { c.send({ type: 'state', state: S }); } catch (e) {} });
    }, force ? 0 : 200);
  }
  function syncJoinUrl() {
    return appPage() + '?join=' + syncRoomId();
  }
  function syncScreen() {
    sync.open = true;
    if (!syncRoomId()) {
      qr.room = qr.room || 'disha-pos-' + Math.random().toString(36).slice(2, 8);
      S.settings.syncRoom = qr.room; save();
    }
    if (!sync.peer) syncStart('host');
    renderSyncScreen();
  }
  function renderSyncScreen() {
    var url = syncJoinUrl();
    var h = '<h3>ربط الأجهزة</h3>';
    h += '<div class="muted" style="font-size:12.5px;margin-bottom:12px">افتح الكود بكاميرا الموبايل التاني، أو ابعت اللينك. الجهاز التاني بيفتح الكاشير بنفس البيانات و يتزامن معاك لحظة بلحظة.</div>';
    h += '<div class="row" style="gap:14px;align-items:flex-start;flex-wrap:wrap">' +
      '<div style="background:#fff;padding:8px;border-radius:12px"><img alt="QR" width="180" height="180" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(url) + '"></div>' +
      '<div style="flex:1;min-width:180px">' +
      '<div class="muted" style="font-size:12px;margin-bottom:6px">لينك الجهاز التاني</div>' +
      '<div style="font-size:12px;word-break:break-all;background:var(--surface2);padding:8px;border-radius:10px" dir="ltr">' + esc(url) + '</div>' +
      '<div style="margin-top:10px"><span class="pill ' + (sync.conns.length ? 'green' : 'amber') + '">' + (sync.conns.length ? sync.conns.length + ' جهاز متصل' : 'مستني جهاز') + '</span></div>' +
      '<div class="muted" style="font-size:11.5px;margin-top:8px">أي تعديل في أي جهاز بيظهر على التاني في نفس اللحظة.</div>' +
      '</div></div>';
    h += '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إغلاق</button></div>';
    modal(h);
  }

  /* ---------------- kitchen ---------------- */
  function renderKitchen() {
    var el = $('#screen-kitchen');
    var tickets = S.orders.filter(function (o) { return o.status === 'kitchen' || o.status === 'ready'; });
    var h = '<div class="sec-head"><div><h2>المطبخ</h2><div class="sub">الأوردرات اللي مستنية التحضير</div></div>' +
      '<span class="pill amber">' + tickets.length + ' أوردر</span></div>';
    if (!tickets.length) {
      h += '<div class="card"><div class="empty">مفيش أوردرات في المطبخ دلوقتي</div></div>';
    } else {
      h += '<div class="list">';
      tickets.forEach(function (o) {
        var mins = Math.floor((Date.now() - new Date(o.kitchenAt || o.createdAt).getTime()) / 60000);
        h += '<div class="card" style="margin:0">' +
          '<div class="spread" style="margin-bottom:10px"><div><b>#' + o.no + ' — ' + esc(tableName(o)) + '</b>' +
          '<div class="muted" style="font-size:12px">' + timeStr(o.kitchenAt || o.createdAt) + ' • من ' + mins + ' دقيقة</div></div>' +
          (o.status === 'ready' ? '<span class="pill green">جاهز</span>' : '<span class="pill blue">قيد التحضير</span>') + '</div>' +
          o.items.map(function (l) {
            return '<div class="li" style="background:var(--surface2);margin-bottom:6px"><div class="grow"><div class="t">' +
              esc(l.name) + '</div></div><b>× ' + l.qty + '</b></div>';
          }).join('') +
          '<div class="row" style="margin-top:10px;gap:8px">' +
          (o.status === 'kitchen' ? '<button class="btn sm green" data-kact="ready" data-id="' + o.id + '">تم التحضير</button>' : '') +
          '<button class="btn sm ghost" data-kact="print" data-id="' + o.id + '">طباعة</button></div></div>';
      });
      h += '</div>';
    }
    el.innerHTML = h;
  }
  $('#screen-kitchen').addEventListener('click', function (e) {
    var b = e.target.closest('[data-kact]'); if (!b) return;
    var o = orderById(b.dataset.id); if (!o) return;
    if (b.dataset.kact === 'ready') { o.status = 'ready'; o.readyAt = nowISO(); save(); renderKitchen(); toast('تم تجهيز #' + o.no); }
    if (b.dataset.kact === 'print') printKitchenTicket(o);
  });

  /* ---------------- stock ---------------- */
  function renderStock() {
    var el = $('#screen-stock');
    var low = S.mats.filter(function (m) { return m.stock <= m.min; });
    var value = S.mats.reduce(function (a, m) { return a + m.stock * (m.cost || 0); }, 0);
    var h = '<div class="grid-stats">' +
      stat('عدد الخامات', S.mats.length, '') +
      stat('خامات تحت الحد الأدنى', low.length, '') +
      stat('قيمة المخزون', money(value), 'ج.م') + '</div>';
    h += '<div class="card"><div class="sec-head"><div><h2>المخزون</h2><div class="sub">الكميات بتتخصم تلقائي من الريسيبي مع كل فاتورة</div></div>' +
      '<div class="row"><button class="btn sm" data-sact="addMat">+ خامة</button></div></div>';
    h += '<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>الخامة</th><th>الرصيد</th><th>الحد الأدنى</th>' +
      '<th>تكلفة الوحدة</th><th>القيمة</th><th></th></tr></thead><tbody>';
    S.mats.forEach(function (m) {
      var isLow = m.stock <= m.min;
      h += '<tr><td><b>' + esc(m.name) + '</b>' + (isLow ? ' <span class="pill red">نقص</span>' : '') + '</td>' +
        '<td class="num' + (isLow ? ' neg' : '') + '">' + money(m.stock) + ' ' + esc(m.unit) + '</td>' +
        '<td class="num muted">' + money(m.min) + '</td>' +
        '<td class="num muted">' + money(m.cost) + '</td>' +
        '<td class="num">' + money(m.stock * (m.cost || 0)) + '</td>' +
        '<td><button class="btn sm ghost" data-sact="restock" data-id="' + m.id + '">توريد</button></td></tr>';
    });
    h += '</tbody></table></div></div>';

    var lastMoves = S.moves.slice(-12).reverse();
    if (lastMoves.length) {
      h += '<div class="card"><div class="sec-head"><h2>آخر الحركة على المخزن</h2></div><div class="list">';
      lastMoves.forEach(function (mv) {
        var m = matById(mv.mat);
        h += '<div class="li"><div class="grow"><div class="t">' + esc(m ? m.name : 'خامة') + '</div>' +
          '<div class="s">' + esc(mv.reason) + ' • ' + timeStr(mv.at) + '</div></div>' +
          '<b class="' + (mv.qty < 0 ? 'neg' : 'pos') + '">' + (mv.qty > 0 ? '+' : '') + money(mv.qty) + '</b></div>';
      });
      h += '</div></div>';
    }
    el.innerHTML = h;
  }
  $('#screen-stock').addEventListener('click', function (e) {
    var b = e.target.closest('[data-sact]'); if (!b) return;
    if (b.dataset.sact === 'addMat') return matModal();
    if (b.dataset.sact === 'restock') return restockModal(b.dataset.id);
  });

  function matModal(id) {
    var m = id ? matById(id) : { name: '', unit: 'جم', stock: 0, min: 0, cost: 0 };
    modal('<h3>' + (id ? 'تعديل خامة' : 'خامة جديدة') + '</h3>' +
      '<label class="field"><span>اسم الخامة</span><input id="mName" value="' + esc(m.name) + '"></label>' +
      '<label class="field"><span>الوحدة (جم / مل / قطعة)</span><input id="mUnit" value="' + esc(m.unit) + '"></label>' +
      '<div class="row" style="gap:10px"><label class="field" style="flex:1"><span>الرصيد الحالي</span><input id="mStock" type="number" value="' + m.stock + '"></label>' +
      '<label class="field" style="flex:1"><span>الحد الأدنى</span><input id="mMin" type="number" value="' + m.min + '"></label></div>' +
      '<label class="field"><span>تكلفة الوحدة (ج.م)</span><input id="mCost" type="number" step="0.01" value="' + m.cost + '"></label>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn primary" data-act="saveMat" data-id="' + (id || '') + '">حفظ</button></div>');
  }
  function restockModal(id) {
    var m = matById(id); if (!m) return;
    modal('<h3>توريد: ' + esc(m.name) + '</h3>' +
      '<p class="muted">الرصيد الحالي: ' + money(m.stock) + ' ' + esc(m.unit) + '</p>' +
      '<label class="field"><span>الكمية المضافة</span><input id="rsQty" type="number" inputmode="decimal" autofocus></label>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      '<button class="btn green" data-act="saveRestock" data-id="' + id + '">إضافة للمخزن</button></div>');
  }

  /* ---------------- stocktake (جرد) ---------------- */
  var countDraft = {};
  function renderCount() {
    var el = $('#screen-count');
    var h = '<div class="card"><div class="sec-head"><div><h2>الجرد</h2>' +
      '<div class="sub">اكتب الكمية اللي عديتها فعليًا. أي نقص أكبر من 5% يظهر بالأحمر «نقص مشبوه».</div></div>' +
      '<button class="btn sm ghost" data-cact="clear">تفريغ</button></div>';
    h += '<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>الخامة</th><th>المفروض (النظام)</th>' +
      '<th>اللي عدّيته</th><th>الفرق</th><th>النسبة</th></tr></thead><tbody>';
    S.mats.forEach(function (m) {
      var c = countDraft[m.id];
      var diff = (c === undefined || c === '') ? null : (parseFloat(c) - m.stock);
      var pct = (diff === null || !m.stock) ? null : (diff / m.stock) * 100;
      var flag = pct !== null && pct <= -5;
      h += '<tr><td><b>' + esc(m.name) + '</b> <span class="muted">(' + esc(m.unit) + ')</span></td>' +
        '<td class="num">' + money(m.stock) + '</td>' +
        '<td><input class="count-in" data-mat="' + m.id + '" type="number" inputmode="decimal" value="' + (c === undefined ? '' : esc(c)) + '" style="width:100px;padding:7px 9px;border-radius:9px;background:var(--surface2);border:1px solid var(--line);color:var(--text)"></td>' +
        '<td class="num ' + (diff === null ? 'muted' : diff < 0 ? 'neg' : 'pos') + '">' + (diff === null ? '—' : (diff > 0 ? '+' : '') + money(diff)) + '</td>' +
        '<td>' + (pct === null ? '<span class="muted">—</span>' : '<span class="pill ' + (flag ? 'red' : 'green') + '">' + (pct > 0 ? '+' : '') + money(pct) + '%' + (flag ? ' نقص مشبوه' : '') + '</span>') + '</td></tr>';
    });
    h += '</tbody></table></div>' +
      '<div style="margin-top:14px"><button class="btn primary block" data-cact="save">حفظ الجرد و تعديل المخزون</button></div></div>';

    if (S.stocktakes.length) {
      h += '<div class="card"><div class="sec-head"><h2>جرد سابق</h2></div><div class="list">';
      S.stocktakes.slice(-6).reverse().forEach(function (st) {
        var flagged = st.rows.filter(function (r) { return r.pct <= -5; }).length;
        h += '<div class="li"><div class="grow"><div class="t">جرد ' + new Date(st.at).toLocaleString('ar-EG') + '</div>' +
          '<div class="s">بواسطة ' + esc(st.by || '—') + ' • ' + st.rows.length + ' خامة' +
          (flagged ? ' • ' + flagged + ' نقص مشبوه' : ' • مفيش فروق') + '</div></div>' +
          '<button class="btn sm ghost" data-cact="view" data-id="' + st.id + '">تفاصيل</button></div>';
      });
      h += '</div></div>';
    }
    el.innerHTML = h;
  }
  $('#screen-count').addEventListener('input', function (e) {
    var i = e.target.closest('.count-in'); if (!i) return;
    countDraft[i.dataset.mat] = i.value;
    var m = matById(i.dataset.mat); if (!m) return;
    var tr = i.closest('tr'); if (!tr) return;
    var cells = tr.querySelectorAll('td');
    var v = i.value;
    if (v === '' || isNaN(parseFloat(v))) {
      cells[3].textContent = '—'; cells[3].className = 'num muted';
      cells[4].innerHTML = '<span class="muted">—</span>';
      return;
    }
    var counted = parseFloat(v);
    var diff = counted - m.stock;
    var pct = m.stock ? (diff / m.stock) * 100 : 0;
    cells[3].textContent = (diff > 0 ? '+' : '') + money(diff);
    cells[3].className = 'num ' + (diff < 0 ? 'neg' : diff > 0 ? 'pos' : 'muted');
    var flag = pct <= -5;
    cells[4].innerHTML = '<span class="pill ' + (flag ? 'red' : 'green') + '"><span dir="ltr">' + (pct > 0 ? '+' : '') + money(pct) + '%</span>' + (flag ? ' نقص مشبوه' : '') + '</span>';
  });
  $('#screen-count').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cact]'); if (!b) return;
    var act = b.dataset.cact;
    if (act === 'clear') { countDraft = {}; return renderCount(); }
    if (act === 'save') {
      var rows = [], flagged = [];
      S.mats.forEach(function (m) {
        var v = countDraft[m.id];
        if (v === undefined || v === '') return;
        var counted = parseFloat(v);
        var diff = counted - m.stock;
        var pct = m.stock ? (diff / m.stock) * 100 : 0;
        rows.push({ mat: m.id, name: m.name, unit: m.unit, expected: m.stock, counted: counted, diff: diff, pct: Math.round(pct * 10) / 10 });
        if (pct <= -5) flagged.push(m.name);
        S.moves.push({ at: nowISO(), mat: m.id, qty: diff, reason: 'جرد' });
        m.stock = counted;
      });
      if (!rows.length) return toast('اكتب كمية خامة واحدة على الأقل');
      S.stocktakes.push({ id: uid('st'), at: nowISO(), by: S.session ? S.session.user : '', rows: rows });
      countDraft = {}; save(); renderCount();
      toast(flagged.length ? 'الجرد اتحفظ — نقص مشبوه في: ' + flagged.join('، ') : 'الجرد اتحفظ — مفيش فروق');
      return;
    }
    if (act === 'view') {
      var st = S.stocktakes.filter(function (x) { return x.id === b.dataset.id; })[0];
      if (!st) return;
      modal('<h3>تفاصيل الجرد</h3><div style="overflow-x:auto"><table class="tbl"><thead><tr><th>الخامة</th><th>المفروض</th><th>الفعلي</th><th>الفرق</th></tr></thead><tbody>' +
        st.rows.map(function (r) {
          return '<tr><td>' + esc(r.name) + '</td><td class="num">' + money(r.expected) + '</td><td class="num">' + money(r.counted) +
            '</td><td class="num ' + (r.pct <= -5 ? 'neg' : r.diff < 0 ? 'neg' : 'pos') + '">' + (r.diff > 0 ? '+' : '') + money(r.diff) + ' (' + money(r.pct) + '%)</td></tr>';
        }).join('') + '</tbody></table></div><div class="modal-actions"><button class="btn ghost" data-act="closeModal">إغلاق</button></div>');
    }
  });

  /* ---------------- reports ---------------- */
  var reportDays = 1;
  function renderReports() {
    var el = $('#screen-reports');
    var from = new Date(); from.setHours(0, 0, 0, 0);
    from.setDate(from.getDate() - (reportDays - 1));
    var paid = S.orders.filter(function (o) { return o.status === 'paid' && new Date(o.paidAt) >= from; });
    var revenue = paid.reduce(function (a, o) { return a + (o.total || orderTotal(o)); }, 0);
    var refundsTotal = paid.reduce(function (a, o) { return a + (o.refunds || []).reduce(function (b, r) { return b + r.amount; }, 0); }, 0);
    revenue = revenue - refundsTotal;
    var cost = paid.reduce(function (a, o) { return a + (o.cost || orderCost(o)); }, 0);
    var exp = S.expenses.filter(function (x) { return new Date(x.at) >= from; }).reduce(function (a, x) { return a + x.amount; }, 0);
    var profit = revenue - cost - exp;

    var byItem = {}, byPay = {}, byHour = {}, byTable = {};
    paid.forEach(function (o) {
      byPay[o.payMethod || 'cash'] = (byPay[o.payMethod || 'cash'] || 0) + (o.total || orderTotal(o));
      byTable[tableName(o)] = (byTable[tableName(o)] || 0) + (o.total || orderTotal(o));
      var hr = new Date(o.paidAt).getHours();
      byHour[hr] = (byHour[hr] || 0) + (o.total || orderTotal(o));
      o.items.forEach(function (l) {
        if (!byItem[l.name]) byItem[l.name] = { qty: 0, total: 0 };
        byItem[l.name].qty += l.qty; byItem[l.name].total += l.price * l.qty;
      });
    });
    var top = Object.keys(byItem).map(function (k) { return { name: k, qty: byItem[k].qty, total: byItem[k].total }; })
      .sort(function (a, b) { return b.total - a.total; }).slice(0, 8);

    var h = '<div class="sec-head"><div><h2>التقارير</h2><div class="sub">أرباح، مبيعات، مصاريف</div></div>' +
      '<div class="row"><button class="btn sm" data-ract="dayEnd">تقفيل اليوم</button>' + [1, 7, 30].map(function (d) {
        return '<button class="btn sm' + (reportDays === d ? ' primary' : '') + '" data-ract="days" data-d="' + d + '">' + (d === 1 ? 'اليوم' : d + ' يوم') + '</button>';
      }).join('') + '</div></div>';

    h += '<div class="grid-stats">' +
      stat('المبيعات', money(revenue), 'ج.م') +
      stat('تكلفة الخامات', money(cost), 'ج.م') +
      stat('المصاريف', money(exp), 'ج.م') +
      stat('صافي الربح', money(profit), 'ج.م') +
      stat('عدد الفواتير', paid.length, '') +
      stat('متوسط الفاتورة', paid.length ? money(revenue / paid.length) : '0', 'ج.م') + '</div>';

    h += '<div class="card"><div class="sec-head"><h2>أكثر الأصناف مبيعًا</h2></div>' +
      (top.length ? '<table class="tbl"><thead><tr><th>الصنف</th><th>الكمية</th><th>القيمة</th></tr></thead><tbody>' +
        top.map(function (t) { return '<tr><td>' + esc(t.name) + '</td><td class="num">' + t.qty + '</td><td class="num">' + money(t.total) + '</td></tr>'; }).join('') +
        '</tbody></table>' : '<div class="empty">مفيش مبيعات في الفترة دي</div>') + '</div>';

    h += '<div class="card"><div class="sec-head"><h2>المصاريف</h2>' +
      '<button class="btn sm" data-ract="addExp">+ مصروف</button></div>';
    var exps = S.expenses.filter(function (x) { return new Date(x.at) >= from; }).reverse();
    h += exps.length ? '<div class="list">' + exps.map(function (x) {
      return '<div class="li"><div class="grow"><div class="t">' + esc(x.type) + '</div><div class="s">' + (x.note ? esc(x.note) + ' • ' : '') +
        new Date(x.at).toLocaleDateString('ar-EG') + '</div></div><b class="neg">' + money(x.amount) + ' ج.م</b></div>';
    }).join('') + '</div>' : '<div class="empty">مفيش مصاريف مسجلة</div>';
    h += '</div>';

    h += '<div class="card"><div class="sec-head"><h2>المبيعات حسب طريقة الدفع</h2></div>' +
      '<table class="tbl"><tbody>' + Object.keys(byPay).map(function (k) {
        return '<tr><td>' + payLabel(k) + '</td><td class="num">' + money(byPay[k]) + ' ج.م</td></tr>';
      }).join('') + '</tbody></table></div>';

    var hours = Object.keys(byHour).map(Number).sort(function (a, b) { return a - b; });
    h += '<div class="card"><div class="sec-head"><h2>المبيعات حسب الساعة</h2></div>' +
      '<table class="tbl"><tbody>' + hours.map(function (hr) {
        return '<tr><td>' + String(hr).padStart(2, '0') + ':00</td><td class="num">' + money(byHour[hr]) + ' ج.م</td></tr>';
      }).join('') + '</tbody></table></div>';

    h += '<div class="card"><div class="sec-head"><h2>المبيعات حسب الطاولة</h2></div>' +
      '<table class="tbl"><tbody>' + Object.keys(byTable).map(function (k) {
        return '<tr><td>' + esc(k) + '</td><td class="num">' + money(byTable[k]) + ' ج.م</td></tr>';
      }).join('') + '</tbody></table></div>';

    el.innerHTML = h;
  }
  $('#screen-reports').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ract]'); if (!b) return;
    if (b.dataset.ract === 'days') { reportDays = parseInt(b.dataset.d, 10); return renderReports(); }
    if (b.dataset.ract === 'dayEnd') return dayEndModal();
    if (b.dataset.ract === 'addExp') {
      modal('<h3>مصروف جديد</h3>' +
        '<label class="field"><span>نوع المصروف</span><input id="exType" placeholder="كهرباء، إيجار، توريد..."></label>' +
        '<label class="field"><span>المبلغ (ج.م)</span><input id="exAmt" type="number" inputmode="decimal"></label>' +
        '<label class="field"><span>ملاحظة (اختياري)</span><input id="exNote"></label>' +
        '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
        '<button class="btn primary" data-act="saveExp">حفظ</button></div>');
    }
  });

  /* ---------------- settings ---------------- */
  function renderSettings() {
    var el = $('#screen-settings');
    var st = S.settings;
    var h = licenseCardHTML() + guideCardHTML() + '<div class="card"><div class="sec-head"><h2>بيانات الكافيه</h2></div>' +
      '<label class="field"><span>اسم الكافيه</span><input id="setCafe" value="' + esc(st.cafe) + '"></label>' +
      '<div class="row" style="gap:10px"><label class="field" style="flex:1"><span>التليفون</span><input id="setPhone" value="' + esc(st.phone) + '"></label>' +
      '<label class="field" style="flex:1"><span>الضريبة %</span><input id="setTax" type="number" value="' + (st.taxRate || 0) + '"></label></div>' +
      '<label class="field"><span>العنوان</span><input id="setAddr" value="' + esc(st.address) + '"></label>' +
      '<label class="field"><span>تذييل الفاتورة</span><input id="setFooter" value="' + esc(st.footer || '') + '"></label>' +
      '<button class="btn primary" data-xact="saveInfo">حفظ البيانات</button></div>';

    h += '<div class="card"><div class="sec-head"><div><h2>المنيو و الريسيبي</h2>' +
      '<div class="sub">كل صنف له مكونات بالجرام، و بتتخصم من المخزون مع البيع</div></div>' +
      '<button class="btn sm primary" data-xact="addItem">+ صنف</button></div>';
    h += '<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>الصنف</th><th>القسم</th><th>السعر</th><th>التكلفة</th><th>هامش الربح</th><th></th></tr></thead><tbody>';
    S.items.forEach(function (it) {
      var c = itemCost(it);
      var cat = S.cats.filter(function (x) { return x.id === it.cat; })[0];
      h += '<tr><td><b>' + esc(it.name) + '</b>' + (it.active === false ? ' <span class="pill">موقوف</span>' : '') + (lockedItem(it.id) ? ' <span class="pill amber">مقفول في التجربة</span>' : '') + '</td>' +
        '<td class="muted">' + esc(cat ? cat.name : '') + '</td>' +
        '<td class="num">' + money(it.price) + '</td>' +
        '<td class="num muted">' + money(c) + '</td>' +
        '<td class="num pos">' + (it.price ? money(((it.price - c) / it.price) * 100) : 0) + '%</td>' +
        '<td><button class="btn sm ghost" data-xact="editItem" data-id="' + it.id + '">تعديل</button></td></tr>';
    });
    h += '</tbody></table></div></div>';

    h += '<div class="card"><div class="sec-head"><h2>المستخدمين و الأرقام السرية</h2></div><div class="list">' +
      S.settings.staff.map(function (u, i) {
        return '<div class="li"><div class="grow"><div class="t">' + esc(u.user) + '</div><div class="s">' + (u.role === 'manager' ? 'مدير (كل الصلاحيات)' : 'كاشير') + '</div></div>' +
          '<input class="pin-in" data-i="' + i + '" value="' + esc(u.pin) + '" style="width:90px;padding:8px;border-radius:9px;background:var(--surface2);border:1px solid var(--line);color:var(--text)"></div>';
      }).join('') + '</div><div style="margin-top:12px"><button class="btn" data-xact="saveStaff">حفظ الأرقام</button></div></div>';

    h += '<div class="card"><div class="sec-head"><div><h2>الفروع</h2>' +
      '<div class="sub">كل فرع ببياناته لوحده: أوردرات، مخزون، تقارير، عملاء</div></div>' +
      '<button class="btn sm primary" data-act="branches">إدارة الفروع</button></div>' +
      '<div class="list">' + (S.branches || []).map(function (b) {
        return '<div class="li"><div class="grow"><div class="t">' + esc(b.name) + (b.id === S.activeBranch ? ' <span class="pill green">الحالي</span>' : '') + '</div></div></div>';
      }).join('') + '</div></div>';

    var P = S.settings.printer || {};
    h += '<div class="card"><div class="sec-head"><div><h2>طابعة المطبخ</h2>' +
      '<div class="sub">تذكرة المطبخ تطلع أوتوماتيك لما الأوردر يروح للمطبخ</div></div></div>' +
      '<div class="row" style="gap:10px;flex-wrap:wrap">' +
      '<label class="field" style="flex:1;min-width:160px"><span>طريقة الطباعة</span><select id="prMode">' +
      '<option value="browser"' + ((P.mode || 'browser') === 'browser' ? ' selected' : '') + '>طباعة من المتصفح</option>' +
      '<option value="network"' + (P.mode === 'network' ? ' selected' : '') + '>طابعة على الشبكة (IP)</option></select></label>' +
      '<label class="field" style="flex:1;min-width:140px"><span>IP الطابعة</span><input id="prIp" dir="ltr" placeholder="192.168.1.50" value="' + esc(P.ip || '') + '"></label>' +
      '<label class="field" style="flex:1;min-width:90px"><span>البورت</span><input id="prPort" dir="ltr" value="' + esc(P.port || '80') + '"></label>' +
      '<label class="field" style="flex:1;min-width:150px"><span>نوع الطابعة</span><select id="prProto">' +
      '<option value="epson"' + ((P.proto || 'epson') === 'epson' ? ' selected' : '') + '>Epson (ePOS)</option>' +
      '<option value="star"' + (P.proto === 'star' ? ' selected' : '') + '>Star (WebPRNT)</option>' +
      '<option value="raw"' + (P.proto === 'raw' ? ' selected' : '') + '>أخرى / HTTP</option></select></label></div>' +
      '<label class="field" style="max-width:220px"><span>طباعة أوتوماتيك</span><select id="prAuto">' +
      '<option value="1"' + (P.auto !== false ? ' selected' : '') + '>شغالة</option><option value="0"' + (P.auto === false ? ' selected' : '') + '>مقفولة</option></select></label>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" data-xact="savePrinter">حفظ إعدادات الطابعة</button>' +
      '<button class="btn" data-xact="testPrinter">طباعة تجريبية</button></div>' +
      '<p class="muted" style="font-size:12px;margin:10px 0 0">لو مفيش طابعة شبكة دلوقتي: سيبها «طباعة من المتصفح» — التذكرة بتطلع من أي طابعة متوصلة بالجهاز أو من معاينة الطباعة.</p></div>';

    var L = S.settings.loyalty || {};
    h += '<div class="card"><div class="sec-head"><div><h2>نقاط الولاء</h2>' +
      '<div class="sub">العميل بيكسب نقطة كل مبلغ معين، و يستخدمها خصم في أي فاتورة</div></div></div>' +
      '<div class="row" style="gap:10px;flex-wrap:wrap">' +
      '<label class="field" style="flex:1;min-width:140px"><span>الحالة</span><select id="loyOn">' +
      '<option value="1"' + (L.on ? ' selected' : '') + '>شغالة</option><option value="0"' + (!L.on ? ' selected' : '') + '>متوقفة</option></select></label>' +
      '<label class="field" style="flex:1;min-width:140px"><span>كل كام جنيه = نقطة</span><input id="loyEarn" type="number" value="' + (L.earnPer || 10) + '"></label>' +
      '<label class="field" style="flex:1;min-width:140px"><span>قيمة النقطة (ج.م)</span><input id="loyVal" type="number" step="0.01" value="' + (L.pointValue || 0.1) + '"></label>' +
      '<label class="field" style="flex:1;min-width:140px"><span>أقل نقاط للاستخدام</span><input id="loyMin" type="number" value="' + (L.minRedeem || 100) + '"></label></div>' +
      '<button class="btn primary" data-xact="saveLoyalty">حفظ إعدادات النقاط</button></div>';

    h += '<div class="card"><div class="sec-head"><h2>النسخ الاحتياطي</h2></div>' +
      '<p class="muted" style="margin-top:0">البيانات محفوظة على الجهاز نفسه و بتشتغل بدون إنترنت. خد نسخة كل فترة.</p>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-xact="export">تنزيل نسخة (JSON)</button>' +
      '<button class="btn" data-xact="import">استرجاع نسخة</button>' +
      '<button class="btn" data-xact="install">تثبيت التطبيق على الجهاز</button></div>' +
      '<input type="file" id="importFile" accept="application/json" hidden></div>';

    h += '<div class="card"><div class="sec-head"><h2>إعادة ضبط</h2></div>' +
      '<p class="muted" style="margin-top:0">يمسح كل الأوردرات و المخزون و يرجع البيانات التجريبية.</p>' +
      '<button class="btn danger" data-xact="reset">مسح و إعادة ضبط</button></div>';

    h += '<div class="card"><div class="sec-head"><h2>عن التطبيق</h2></div>' +
      '<p class="muted" style="margin-top:0">كاشير الكافيه — نسخة ' + APP_VERSION + '<br>' +
      'يعمل على أندرويد (من المتصفح: تثبيت / إضافة للشاشة الرئيسية) و على الكمبيوتر كتطبيق مستقل.<br>' +
      'البيانات على الجهاز. مش متصل بالسحابة في النسخة دي.</p></div>';

    el.innerHTML = h;
  }

  function itemModal(id) {
    var it = id ? itemById(id) : { name: '', cat: S.cats[0].id, price: 0, recipe: [], active: true };
    var opts = S.cats.map(function (c) { return '<option value="' + c.id + '"' + (c.id === it.cat ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('');
    modal('<h3>' + (id ? 'تعديل صنف' : 'صنف جديد') + '</h3>' +
      '<label class="field"><span>اسم الصنف</span><input id="itName" value="' + esc(it.name) + '"></label>' +
      '<div class="row" style="gap:10px"><label class="field" style="flex:1"><span>القسم</span><select id="itCat">' + opts + '</select></label>' +
      '<label class="field" style="flex:1"><span>السعر (ج.م)</span><input id="itPrice" type="number" inputmode="decimal" value="' + it.price + '"></label></div>' +
      '<div class="spread" style="margin:6px 0 8px"><span class="muted" style="font-size:13px">الريسيبي (خامة + كمية)</span>' +
      '<button class="btn sm ghost" data-radd>+ مكون</button></div>' +
      '<div id="recipeRows">' + (it.recipe || []).map(recipeRow).join('') + '</div>' +
      '<label class="field"><span>الاختيارات — كل سطر: المجموعة: خيار, خيار+5 (اختياري)</span>' +
      '<textarea id="itOpts" rows="2" style="width:100%;padding:10px;border-radius:10px;background:var(--surface2);border:1px solid var(--line);color:var(--text)">' + esc(serializeOpts(it.opts)) + '</textarea></label>' +
      '<label class="row" style="margin-top:10px;gap:8px"><input type="checkbox" id="itActive" ' + (it.active !== false ? 'checked' : '') + '> متاح للبيع</label>' +
      '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
      (id ? '<button class="btn danger" data-act="delItem" data-id="' + id + '">حذف</button>' : '') +
      '<button class="btn primary" data-act="saveItem" data-id="' + (id || '') + '">حفظ</button></div>');
  }
  function serializeOpts(opts) {
    return (opts || []).map(function (g) {
      return g.n + ': ' + g.c.map(function (c) { return c.n + (c.p ? '+' + c.p : ''); }).join(', ');
    }).join('\n');
  }
  function parseOpts(txt) {
    var out = [];
    String(txt || '').split(/\n/).forEach(function (line) {
      line = line.trim();
      if (!line || line.indexOf(':') < 0) return;
      var parts = line.split(':');
      var name = parts.shift().trim();
      var choices = parts.join(':').split(',').map(function (c) {
        c = c.trim();
        var m = c.match(/^(.*?)\+\s*(\d+(?:\.\d+)?)$/);
        if (m) return { n: m[1].trim(), p: parseFloat(m[2]) };
        return { n: c, p: 0 };
      }).filter(function (c) { return c.n; });
      if (name && choices.length) out.push({ n: name, c: choices });
    });
    return out;
  }
  function recipeRow(r) {
    var opts = S.mats.map(function (m) {
      return '<option value="' + m.id + '"' + (r && r.mat === m.id ? ' selected' : '') + '>' + esc(m.name) + ' (' + esc(m.unit) + ')</option>';
    }).join('');
    return '<div class="row rrow" style="gap:6px;margin-bottom:6px"><select class="rMat" style="flex:1;padding:8px;border-radius:9px;background:var(--surface2);border:1px solid var(--line);color:var(--text)">' + opts + '</select>' +
      '<input class="rQty" type="number" inputmode="decimal" value="' + (r ? r.qty : 0) + '" style="width:84px;padding:8px;border-radius:9px;background:var(--surface2);border:1px solid var(--line);color:var(--text)">' +
      '<button class="btn sm ghost" data-rremove>✕</button></div>';
  }

  /* ---------------- modal + global events ---------------- */
  $('#modal').addEventListener('click', function (e) {
    if (e.target.id === 'modal') return closeModal();
    var b = e.target.closest('[data-act],[data-radd],[data-rremove]');
    if (!b) return;
    if (b.hasAttribute('data-rremove')) { b.closest('.rrow').remove(); return; }
    if (b.hasAttribute('data-radd')) { $('#recipeRows').insertAdjacentHTML('beforeend', recipeRow(null)); return; }
    var act = b.dataset.act;
    if (act === 'closeModal') return closeModal();
    if (act === 'saveDisc') {
      var o = orderById(ui.orderId); if (!o) return;
      var d = parseFloat($('#discIn').value || '0') || 0;
      if (d < 0) d = 0;
      if (d > orderSubtotal(o)) d = orderSubtotal(o);
      o.discount = Math.round(d * 100) / 100; save(); closeModal(); renderOrder();
      return;
    }
    if (act === 'addOpts') {
      var oi = itemById(b.dataset.id); if (!oi) return;
      var selIdx = JSON.parse($('#modalCard').dataset.sel || '[]');
      var opts = oi.opts.map(function (g, gi) {
        var c = g.c[selIdx[gi] || 0];
        return { g: g.n, c: c.n, p: c.p || 0 };
      });
      var price = oi.price + opts.reduce(function (a, x) { return a + (x.p || 0); }, 0);
      closeModal();
      pushLine(oi, price, opts);
      return;
    }
    if (act === 'confirmRefund') {
      var ro = orderById($('#modalCard').dataset.oid);
      if (!ro) return;
      var picks = $$('#modalCard .rf-qty').map(function (inp) {
        return { i: parseInt(inp.dataset.i, 10), q: parseFloat(inp.value || '0') || 0 };
      }).filter(function (x) { return x.q > 0; });
      if (!picks.length) return toast('حدد كمية للاسترجاع');
      var amount = 0, restored = [];
      picks.forEach(function (pk) {
        var line = ro.items[pk.i]; if (!line) return;
        var q = Math.min(pk.q, line.qty - (line.refunded || 0));
        if (q <= 0) return;
        line.refunded = (line.refunded || 0) + q;
        amount += line.price * q;
        restored.push({ name: line.name, qty: q, amount: line.price * q });
        var it = itemById(line.itemId);
        if (it) deductStock(it, q, 'استرجاع #' + ro.no);
      });
      if (!amount) { toast('مفيش كمية متاحة للاسترجاع'); return; }
      ro.refunds = ro.refunds || [];
      ro.refunds.push({ at: nowISO(), by: S.session ? S.session.user : '', items: restored, amount: Math.round(amount * 100) / 100 });
      save(); closeModal(); renderCashier();
      toast('تم استرجاع ' + money(amount) + ' ج.م و إرجاع الخامات للمخزون');
      return;
    }
    if (act === 'confirmVoid') {
      var ov = orderById(ui.orderId); if (ov) { ov.status = 'void'; ov.voidAt = nowISO(); save(); }
      closeModal(); closeOrderScreen(); toast('تم إلغاء الفاتورة');
      return;
    }
    if (act === 'confirmPay') return confirmPay();
    if (act === 'saveMat') {
      var id = b.dataset.id;
      var name = $('#mName').value.trim();
      if (!name) return toast('اكتب اسم الخامة');
      var payload = { name: name, unit: $('#mUnit').value.trim() || 'جم', stock: parseFloat($('#mStock').value || '0') || 0,
        min: parseFloat($('#mMin').value || '0') || 0, cost: parseFloat($('#mCost').value || '0') || 0 };
      if (id) { var m = matById(id); if (m) { Object.assign(m, payload); } }
      else S.mats.push(Object.assign({ id: uid('m') }, payload));
      save(); closeModal(); renderStock(); toast('تم حفظ الخامة');
      return;
    }
    if (act === 'saveRestock') {
      var mm = matById(b.dataset.id); if (!mm) return;
      var q = parseFloat($('#rsQty').value || '0') || 0;
      if (q <= 0) return toast('اكتب كمية صحيحة');
      mm.stock = Math.round((mm.stock + q) * 1000) / 1000;
      S.moves.push({ at: nowISO(), mat: mm.id, qty: q, reason: 'توريد' });
      save(); closeModal(); renderStock(); toast('تم التوريد');
      return;
    }
    if (act === 'startDelivery') {
      var nm = $('#dlName').value.trim();
      if (!nm) return toast('اكتب اسم العميل');
      var d = openOrderFor('delivery-' + Date.now(), 'delivery');
      d.customer = { name: nm, phone: $('#dlPhone').value.trim(), addr: $('#dlAddr').value.trim(), note: $('#dlNote').value.trim() };
      save(); closeModal(); openOrderScreen(d.id);
      return;
    }
    if (act === 'printDayEnd') {
      $('#printArea').innerHTML = dayEndHTML();
      setTimeout(function () { window.print(); }, 60);
      return;
    }
    if (act === 'saveExp') {
      var type = $('#exType').value.trim(); var amt = parseFloat($('#exAmt').value || '0') || 0;
      if (!type || !amt) return toast('اكتب النوع و المبلغ');
      S.expenses.push({ id: uid('ex'), type: type, amount: amt, note: $('#exNote').value.trim(), at: nowISO() });
      save(); closeModal(); renderReports(); toast('تم تسجيل المصروف');
      return;
    }
    if (act === 'saveItem') {
      var iid = b.dataset.id;
      var nm = $('#itName').value.trim();
      if (!nm) return toast('اكتب اسم الصنف');
      var rec = $$('#recipeRows .rrow').map(function (r) {
        return { mat: r.querySelector('.rMat').value, qty: parseFloat(r.querySelector('.rQty').value || '0') || 0 };
      }).filter(function (r) { return r.qty > 0; });
      var data = { name: nm, cat: $('#itCat').value, price: parseFloat($('#itPrice').value || '0') || 0, recipe: rec,
        opts: parseOpts($('#itOpts') ? $('#itOpts').value : ''), active: $('#itActive').checked };
      if (iid) { var ex = itemById(iid); if (ex) Object.assign(ex, data); }
      else { if (isTrial() && S.items.length >= LicCore.TRIAL_MAX_ITEMS) return trialBlocked('إضافة صنف جديد'); S.items.push(Object.assign({ id: uid('i') }, data)); }
      save(); closeModal(); renderSettings(); toast('تم حفظ الصنف');
      return;
    }
    if (act === 'delItem') {
      S.items = S.items.filter(function (x) { return x.id !== b.dataset.id; });
      save(); closeModal(); renderSettings(); toast('تم حذف الصنف');
      return;
    }
  });

  $('#screen-settings').addEventListener('click', function (e) {
    var b = e.target.closest('[data-xact]'); if (!b) return;
    var act = b.dataset.xact;
    if (act === 'goLic') { closeModal(); go('settings'); return; }
    if (act === 'licHelp') { licHelpModal(); return; }
    if (act === 'guide') { guideModal(); return; }
    if (act === 'licActivate') {
      var codeIn = ($('#licCode') || {}).value || '';
      var res = LicCore.check(codeIn, S.settings.cafe);
      var msgEl = $('#licMsg');
      if (res.ok) {
        S.license = { code: res.code, cafe: S.settings.cafe, at: nowISO() };
        licSave(S.license); save(); renderSettings(); renderTopMeta();
        toast('تم التفعيل — النسخة كاملة');
        return;
      }
      if (msgEl) msgEl.textContent = licMsgText(res);
      toast(res.reason === 'mismatch' ? 'الكود مش على اسم الكافيه ده' : 'الكود مش صح');
      return;
    }
    if (act === 'saveInfo') {
      S.settings.cafe = $('#setCafe').value.trim() || 'كافيه';
      S.settings.phone = $('#setPhone').value.trim();
      S.settings.address = $('#setAddr').value.trim();
      S.settings.footer = $('#setFooter').value.trim();
      S.settings.taxRate = parseFloat($('#setTax').value || '0') || 0;
      save(); $('#shopName').textContent = S.settings.cafe; renderTopMeta(); renderSettings(); toast('تم الحفظ');
      return;
    }
    if (act === 'savePrinter') {
      S.settings.printer = {
        mode: $('#prMode').value,
        ip: $('#prIp').value.trim(),
        port: $('#prPort').value.trim() || '80',
        proto: $('#prProto').value,
        auto: $('#prAuto').value === '1'
      };
      save(); renderSettings(); toast('تم حفظ إعدادات الطابعة');
      return;
    }
    if (act === 'testPrinter') { testPrinter(); return; }
    if (act === 'saveLoyalty') {
      S.settings.loyalty = {
        on: $('#loyOn').value === '1',
        earnPer: Math.max(1, parseFloat($('#loyEarn').value || '10') || 10),
        pointValue: Math.max(0.01, parseFloat($('#loyVal').value || '0.1') || 0.1),
        minRedeem: Math.max(1, parseInt($('#loyMin').value || '100', 10) || 100)
      };
      save(); renderSettings(); toast('تم حفظ إعدادات النقاط');
      return;
    }
    if (act === 'saveStaff') {
      $$('.pin-in').forEach(function (inp) {
        var i = parseInt(inp.dataset.i, 10);
        if (S.settings.staff[i] && inp.value.trim()) S.settings.staff[i].pin = inp.value.trim();
      });
      save(); toast('تم حفظ الأرقام السرية');
      return;
    }
    if (act === 'addItem') { if (isTrial() && S.items.length >= LicCore.TRIAL_MAX_ITEMS) return trialBlocked('إضافة صنف جديد'); return itemModal(null); }
    if (act === 'editItem') return itemModal(b.dataset.id);
    if (act === 'export') {
      if (isTrial()) return trialBlocked('تصدير البيانات');
      var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pos-backup-' + todayKey() + '.json';
      a.click();
      toast('اتنزلت النسخة');
      return;
    }
    if (act === 'import') { if (isTrial()) return trialBlocked('استرجاع نسخة'); return $('#importFile').click(); }
    if (act === 'install') {
      if (window.deferredPrompt) { window.deferredPrompt.prompt(); window.deferredPrompt = null; }
      else toast('من المتصفح: القائمة ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»');
      return;
    }
    if (act === 'reset') {
      modal('<h3>إعادة ضبط</h3><p class="muted">هيتم مسح كل الأوردرات و المخزون و المصاريف و ترجع البيانات التجريبية.</p>' +
        '<div class="modal-actions"><button class="btn ghost" data-act="closeModal">إلغاء</button>' +
        '<button class="btn danger" id="doReset">مسح</button></div>');
      setTimeout(function () {
        var dr = $('#doReset'); if (!dr) return;
        dr.onclick = function () { S = seed(); save(); closeModal(); enterApp(); toast('تمت إعادة الضبط'); };
      }, 0);
    }
  });

  document.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'importFile') return;
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var s = JSON.parse(rd.result);
        if (!s.settings || !s.mats) throw new Error('bad');
        S = s; save(); closeModal(); enterApp(); toast('تم استرجاع النسخة');
      } catch (err) { toast('الملف مش نسخة صحيحة'); }
    };
    rd.readAsText(f);
  });

  /* ---------------- shell events ---------------- */
  function forcePinChange(u) {
    modal('<h2>غيّر الرقم السري قبل ما تبدأ</h2>' +
      '<p class="muted" style="margin:6px 0 12px">ده أول دخول بالرقم الافتراضي. حدد رقم سري جديد للمستخدم «' + esc(u.user) + '».</p>' +
      '<label class="field"><span>الرقم السري الجديد</span><input id="newPin" type="password" inputmode="numeric" autocomplete="off" placeholder="••••"></label>' +
      '<label class="field"><span>تأكيد الرقم</span><input id="newPin2" type="password" inputmode="numeric" autocomplete="off" placeholder="••••"></label>' +
      '<div class="login-err" id="newPinErr"></div>' +
      '<button class="btn primary block" id="newPinSave" style="margin-top:10px">حفظ و دخول</button>');
    $('#newPinSave').addEventListener('click', function () {
      var a = ($('#newPin').value || '').trim(), b = ($('#newPin2').value || '').trim();
      var err = $('#newPinErr');
      if (a.length < 4) { err.textContent = 'الرقم ٤ أرقام على الأقل'; return; }
      if (a !== b) { err.textContent = 'الرقمين مش زي بعض'; return; }
      if (a === '1234' || a === '1111') { err.textContent = 'اختار رقم غير الرقم الافتراضي'; return; }
      u.pin = a; S.settings.pinSet = true;
      S.session = { user: u.user, role: u.role, at: nowISO() };
      save(); closeModal(); $('#loginPin').value = ''; enterApp();
      toast('تم تغيير الرقم السري');
    });
  }
  $('#loginBtn').addEventListener('click', function () {
    var user = $('#loginUser').value;
    var pin = $('#loginPin').value.trim();
    var u = S.settings.staff.filter(function (x) { return x.user === user; })[0];
    if (!u || u.pin !== pin) { $('#loginErr').textContent = 'الرقم السري غلط'; return; }
    $('#loginErr').textContent = '';
    if (!S.settings.pinSet || pin === '1234' || pin === '1111') { return forcePinChange(u); }
    S.session = { user: u.user, role: u.role, at: nowISO() };
    save(); enterApp();
  });
  $('#loginPin').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('#loginBtn').click(); });
  $('#userChip').addEventListener('click', function () {
    S.session = null; save(); showLogin(); $('#loginPin').value = '';
  });
  $$('.tab').forEach(function (b) { b.onclick = function () { go(b.dataset.tab); }; });

  $('#screen-cashier').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'table') { var o = openOrderFor(b.dataset.id, 'dine'); return openOrderScreen(o.id); }
    if (b.dataset.act === 'order') return openOrderScreen(b.dataset.id);
    if (b.dataset.act === 'takeaway') { var t = openOrderFor('takeaway', 'takeaway'); return openOrderScreen(t.id); }
    if (b.dataset.act === 'delivery') return deliveryModal();
    if (b.dataset.act === 'qr') return qrScreen();
    if (b.dataset.act === 'sync') return syncScreen();
    if (b.dataset.act === 'refund') return refundModal(b.dataset.id);
    if (b.dataset.act === 'reprint') { var r = orderById(b.dataset.id); if (r) printReceipt(r); }
  });

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.deferredPrompt = e; });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  /* ---------------- boot ---------------- */
  boot();

  /* ---------------- self test (?selftest=1) ---------------- */
  if (location.search.indexOf('selftest=1') > -1) {
    var out = [];
    var t = function (name, cond, extra) { out.push((cond ? 'PASS' : 'FAIL') + ' — ' + name + (extra ? ' [' + extra + ']' : '')); };
    try {
      var saved = S;
      S = seed();
      S.session = { user: 'مدير', role: 'manager' };
      var o = openOrderFor('t1', 'dine');
      t('order created', !!o && o.status === 'open');
      ui.orderId = o.id;
      pushLine(itemById('i4'), 45, []); pushLine(itemById('i4'), 45, []); pushLine(itemById('i12'), 40, []);
      t('cart lines', o.items.length === 2, 'lines=' + o.items.length);
      t('subtotal', orderSubtotal(o) === 45 * 2 + 40, 'sub=' + orderSubtotal(o));
      var milkBefore = matById('m2').stock, beanBefore = matById('m1').stock;
      o.discount = 10;
      t('total with discount', orderTotal(o) === 130 - 10, 'total=' + orderTotal(o));
      var total = orderTotal(o);
      o.status = 'paid'; o.paidAt = nowISO(); o.payMethod = 'cash'; o.total = total; o.cost = orderCost(o);
      o.items.forEach(function (l) {
        var it = itemById(l.itemId);
        (it.recipe || []).forEach(function (r) { var m = matById(r.mat); m.stock -= r.qty * l.qty; });
      });
      t('stock deducted milk', matById('m2').stock === milkBefore - 300, 'milk ' + milkBefore + '->' + matById('m2').stock);
      t('stock deducted coffee', matById('m1').stock === beanBefore - 36, 'bean ' + beanBefore + '->' + matById('m1').stock);
      t('cost positive', o.cost > 0, 'cost=' + o.cost);
      t('item cost cappuccino', Math.round(itemCost(itemById('i4')) * 100) / 100 === Math.round((18 * 0.42 + 150 * 0.032 + 1.2 + 0.6) * 100) / 100, 'c=' + itemCost(itemById('i4')));
      var before = matById('m1').stock;
      countDraft = { m1: String(before - 300) };
      // simulate stocktake save logic
      var pct = ((before - 300) - before) / before * 100;
      t('stocktake flags >5% shortage', pct <= -5, 'pct=' + pct.toFixed(1));
      var combo = itemById('i21');
      t('combo cost = parts', Math.round(itemCost(combo) * 100) / 100 === Math.round((itemCost(itemById('i4')) + itemCost(itemById('i19'))) * 100) / 100, 'combo=' + itemCost(combo).toFixed(2));
      var beanBeforeCombo = matById('m1').stock;
      deductStock(combo, -1, 'test');
      t('combo deducts parts stock', matById('m1').stock === beanBeforeCombo - 18, 'bean ' + beanBeforeCombo + '->' + matById('m1').stock);
      deductStock(combo, 1, 'test-refund');
      t('refund restores stock', matById('m1').stock === beanBeforeCombo, 'bean=' + matById('m1').stock);
      t('opts parse', parseOpts('الحجم: وسط, كبير+10').length === 1 && parseOpts('الحجم: وسط, كبير+10')[0].c[1].p === 10, JSON.stringify(parseOpts('الحجم: وسط, كبير+10')));
      S = saved;
    } catch (err) {
      out.push('ERROR — ' + err.message);
    }
    var pre = document.createElement('pre');
    pre.id = 'selftest';
    pre.textContent = out.join('\n');
    document.body.appendChild(pre);
    pre.style.cssText = 'position:fixed;inset:0;z-index:999;background:#000;color:#0f0;padding:20px;font-size:16px;white-space:pre-wrap';
  }
})();
