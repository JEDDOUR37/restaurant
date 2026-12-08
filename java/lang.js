/* ============================================================
   lang.js — gestion des langues (FR / EN / AR) pour TOUTES les pages
   Usage dans chaque page :
     1) <select id="langSelect" class="langsel"></select>      (f nav, ayna bghiti)
     2) <script src="lang.js"></script>                         (qbl l'script dial l'page)
     3) 3la kol nass: <h2 data-i18n="menu_title">La carte</h2>
        3la placeholder: <input data-i18n-ph="ph_name" placeholder="Smitek">
     4) f JS: tr("cle")  wla  tr("cle", {name: "Yahya"})
   Page login: 3d l'lugha b  localStorage.setItem("lang", "ar")  (nfs LANG_KEY)
   ============================================================ */
const LANG_KEY = "lang";

const LANGS = {
  fr: { label: "Français", dir: "ltr" },
  en: { label: "English",  dir: "ltr" },
  ar: { label: "العربية",   dir: "rtl" }
};

const I18N = {
  /* ---------------------------- FRANÇAIS ---------------------------- */
  fr: {
    nav_intro: "Intro", nav_menu: "Carte & commande", nav_resa: "Réservation", nav_contact: "Contact",
    cart: "🛒 Panier",
    hero_sub: "8 cuisines du monde, une seule table.", hero_btn: "Chouf l'menu",
    menu_title: "La carte",
    resa_title: "Réservation de table", resa_btn: "7jez",
    ph_name: "Smitek", ph_phone: "Tilifoun", ph_addr: "3nwan dial livraison",
    p1: "1 personne", p2: "2 personnes", p3: "3 personnes", p4: "4 personnes", p5: "5 personnes", p6: "6 personnes", p8: "8 personnes",
    occ_none: "Occasion (optionnel)", occ_anniversaire: "🎂 Anniversaire", occ_romantique: "🌹 Dîner romantique",
    occ_fiancailles: "💍 Fiançailles", occ_famille: "👨‍👩‍👧 Famille", occ_business: "💼 Business",
    note_anniversaire: "🎂 Gâteau d'anniversaire offert + décoration de table!",
    note_romantique: "🌹 Table décorée avec bougies",
    note_fiancailles: "💍 Dessert offert pour célébrer",
    note_famille: "Nous préparons une grande table pour vous",
    note_business: "Table calme, loin du bruit",
    contact_title: "Contact", hours: "Horaires : 12h – 23h (à modifier)", address: "Adresse : à ajouter", phone_line: "Téléphone : à ajouter",
    cart_title: "Panier", promo_ph: "Code promo", subtotal: "Sous-total", discount: "Réduction", total: "Total",
    order_btn: "📲 Commander sur WhatsApp",
    add: "Ajouter", story: "L9issa", chef: "Chef machhour",
    cart_empty: "Panier khawi 🍽️", add_first: "Zid chi plat l'panier 9bl.",
    promo_ok: "✅ Code appliqué", promo_bad: "❌ Code invalide",
    order_thanks: "Merci {name}! Commande #{id} ({total} DH). Kmel f WhatsApp.",
    resa_thanks: "Merci {name}! Tabla l {pers} nhar {date} f {time} tsjlat ✅",
    drinks_typ: "🍹 Boissons typiques", drinks_cls: "🥤 Boissons classiques", drinks_jus: "🧃 Jus",
    al_gluten: "gluten", "al_lait": "lait", "al_œufs": "œufs", al_poisson: "poisson", "al_fruits à coque": "fruits à coque",
    al_arachides: "arachides", al_soja: "soja", "al_crustacés": "crustacés", "al_sésame": "sésame", "al_céleri": "céleri",
    c_maroc: "Maroc", c_italie: "Italie", c_france: "France", c_chine: "Chine", c_japon: "Japon", c_turquie: "Turquie", c_inde: "Inde", c_mexique: "Mexique",
    s_maroc: "La table des mille et une saveurs", s_italie: "La dolce vita dans l'assiette", s_france: "L'art de la grande cuisine",
    s_chine: "Mille ans de saveurs", s_japon: "La précision du goût", s_turquie: "Entre Orient et Occident",
    s_inde: "Un festival d'épices", s_mexique: "Fiesta dans l'assiette"
  },

  /* ----------------------------- ENGLISH ----------------------------- */
  en: {
    nav_intro: "Intro", nav_menu: "Menu & order", nav_resa: "Reservation", nav_contact: "Contact",
    cart: "🛒 Cart",
    hero_sub: "8 world cuisines, one table.", hero_btn: "See the menu",
    menu_title: "The menu",
    resa_title: "Table reservation", resa_btn: "Book",
    ph_name: "Your name", ph_phone: "Phone", ph_addr: "Delivery address",
    p1: "1 person", p2: "2 people", p3: "3 people", p4: "4 people", p5: "5 people", p6: "6 people", p8: "8 people",
    occ_none: "Occasion (optional)", occ_anniversaire: "🎂 Birthday", occ_romantique: "🌹 Romantic dinner",
    occ_fiancailles: "💍 Engagement", occ_famille: "👨‍👩‍👧 Family", occ_business: "💼 Business",
    note_anniversaire: "🎂 Free birthday cake + table decoration!",
    note_romantique: "🌹 Table decorated with candles",
    note_fiancailles: "💍 Free dessert to celebrate",
    note_famille: "We will prepare a large table for you",
    note_business: "Quiet table, away from the noise",
    contact_title: "Contact", hours: "Hours: 12:00 – 23:00 (to edit)", address: "Address: to be added", phone_line: "Phone: to be added",
    cart_title: "Cart", promo_ph: "Promo code", subtotal: "Subtotal", discount: "Discount", total: "Total",
    order_btn: "📲 Order on WhatsApp",
    add: "Add", story: "The story", chef: "Famous chef",
    cart_empty: "Your cart is empty 🍽️", add_first: "Add a dish to your cart first.",
    promo_ok: "✅ Code applied", promo_bad: "❌ Invalid code",
    order_thanks: "Thank you {name}! Order #{id} ({total} DH). Finish it on WhatsApp.",
    resa_thanks: "Thank you {name}! Table for {pers} on {date} at {time} saved ✅",
    drinks_typ: "🍹 Typical drinks", drinks_cls: "🥤 Soft drinks", drinks_jus: "🧃 Juices",
    al_gluten: "gluten", "al_lait": "milk", "al_œufs": "eggs", al_poisson: "fish", "al_fruits à coque": "tree nuts",
    al_arachides: "peanuts", al_soja: "soy", "al_crustacés": "shellfish", "al_sésame": "sesame", "al_céleri": "celery",
    c_maroc: "Morocco", c_italie: "Italy", c_france: "France", c_chine: "China", c_japon: "Japan", c_turquie: "Turkey", c_inde: "India", c_mexique: "Mexico",
    s_maroc: "The table of a thousand and one flavors", s_italie: "La dolce vita on your plate", s_france: "The art of fine cooking",
    s_chine: "A thousand years of flavors", s_japon: "The precision of taste", s_turquie: "Between East and West",
    s_inde: "A festival of spices", s_mexique: "Fiesta on a plate"
  },

  /* ------------------------------ العربية ------------------------------ */
  ar: {
    nav_intro: "الرئيسية", nav_menu: "القائمة والطلب", nav_resa: "الحجز", nav_contact: "اتصل بنا",
    cart: "🛒 السلة",
    hero_sub: "8 مطابخ من العالم على مائدة واحدة.", hero_btn: "شاهد القائمة",
    menu_title: "القائمة",
    resa_title: "حجز طاولة", resa_btn: "احجز",
    ph_name: "الاسم", ph_phone: "الهاتف", ph_addr: "عنوان التوصيل",
    p1: "شخص واحد", p2: "شخصان", p3: "3 أشخاص", p4: "4 أشخاص", p5: "5 أشخاص", p6: "6 أشخاص", p8: "8 أشخاص",
    occ_none: "المناسبة (اختياري)", occ_anniversaire: "🎂 عيد ميلاد", occ_romantique: "🌹 عشاء رومانسي",
    occ_fiancailles: "💍 خطوبة", occ_famille: "👨‍👩‍👧 عائلة", occ_business: "💼 عمل",
    note_anniversaire: "🎂 كعكة عيد ميلاد مجانية + تزيين الطاولة!",
    note_romantique: "🌹 طاولة مزينة بالشموع",
    note_fiancailles: "💍 حلوى مجانية للاحتفال",
    note_famille: "سنجهز لكم طاولة كبيرة",
    note_business: "طاولة هادئة بعيدة عن الضجيج",
    contact_title: "اتصل بنا", hours: "أوقات العمل: 12:00 – 23:00 (قابلة للتعديل)", address: "العنوان: سيُضاف", phone_line: "الهاتف: سيُضاف",
    cart_title: "السلة", promo_ph: "رمز الخصم", subtotal: "المجموع الفرعي", discount: "التخفيض", total: "المجموع",
    order_btn: "📲 اطلب عبر واتساب",
    add: "أضف", story: "القصة", chef: "شيف مشهور",
    cart_empty: "السلة فارغة 🍽️", add_first: "أضف طبقًا إلى السلة أولاً.",
    promo_ok: "✅ تم تطبيق الرمز", promo_bad: "❌ رمز غير صالح",
    order_thanks: "شكرًا {name}! الطلب #{id} ({total} DH). أكمل الطلب عبر واتساب.",
    resa_thanks: "شكرًا {name}! تم تسجيل طاولة لـ {pers} يوم {date} الساعة {time} ✅",
    drinks_typ: "🍹 مشروبات تقليدية", drinks_cls: "🥤 مشروبات غازية", drinks_jus: "🧃 عصائر",
    al_gluten: "الغلوتين", "al_lait": "الحليب", "al_œufs": "البيض", al_poisson: "السمك", "al_fruits à coque": "المكسرات",
    al_arachides: "الفول السوداني", al_soja: "الصويا", "al_crustacés": "القشريات", "al_sésame": "السمسم", "al_céleri": "الكرفس",
    c_maroc: "المغرب", c_italie: "إيطاليا", c_france: "فرنسا", c_chine: "الصين", c_japon: "اليابان", c_turquie: "تركيا", c_inde: "الهند", c_mexique: "المكسيك",
    s_maroc: "مائدة ألف نكهة ونكهة", s_italie: "الحياة الحلوة في الطبق", s_france: "فن المطبخ الراقي",
    s_chine: "ألف عام من النكهات", s_japon: "دقة المذاق", s_turquie: "بين الشرق والغرب",
    s_inde: "مهرجان من التوابل", s_mexique: "حفلة في الطبق"
  }
};

function getLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && LANGS[q]) { try { localStorage.setItem(LANG_KEY, q); } catch (e) {} return q; }
  let l = null;
  try { l = localStorage.getItem(LANG_KEY); } catch (e) {}
  return LANGS[l] ? l : "fr";
}

// tr("cle") -> nass mtrjm | tr("cle", {name: "Yahya"}) -> kay3wd {name}
function tr(key, vars) {
  const l = getLang();
  let s = (I18N[l] && I18N[l][key] !== undefined) ? I18N[l][key] : (I18N.fr[key] !== undefined ? I18N.fr[key] : key);
  if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
  return s;
}

function applyLang() {
  const l = getLang();
  document.documentElement.lang = l;
  document.documentElement.dir = LANGS[l].dir;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = tr(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = tr(el.dataset.i18nPh); });
  const sel = document.getElementById("langSelect");
  if (sel) {
    if (!sel.options.length) sel.innerHTML = Object.keys(LANGS).map((k) => `<option value="${k}">${LANGS[k].label}</option>`).join("");
    sel.value = l;
    sel.onchange = () => setLang(sel.value);
  }
}

function setLang(l) {
  if (!LANGS[l]) return;
  try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  applyLang();
  document.dispatchEvent(new Event("langchange"));
}

applyLang();