/* ============================================================
   lang.js — traduction automatique FR / EN / AR (bla ma tbddl l'HTML)
   - Kay9ra l'lugha men localStorage "lang" (li katkhtarha f l'intro) wla men ?lang=ar
   - Kaytarjm kol nass francais li kayban f l'page (7ta li kaytsawb b JS)
   - Bach tzid tarjama: zid stter f DICT (l'clé = nass francais bzbt)
   ============================================================ */
(function () {
  const LANG_KEY = "lang";
  const OK = ["fr", "en", "ar"];
  let lang = new URLSearchParams(location.search).get("lang");
  try { if (!OK.includes(lang)) lang = localStorage.getItem(LANG_KEY); } catch (e) {}
  if (!OK.includes(lang)) lang = "fr";
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

  /* ---------- DICTIONNAIRE : "français": ["English", "العربية"] ---------- */
  const T = {
    // menu / navigation
    "Intro": ["Intro", "الرئيسية"],
    "Carte & commande": ["Menu & order", "القائمة والطلب"],
    "Réservation": ["Reservation", "الحجز"],
    "Contact": ["Contact", "اتصل بنا"],
    "Panier (": ["Cart (", "السلة ("],
    "Panier": ["Cart", "السلة"],
    "8 cuisines du monde, une seule table.": ["8 world cuisines, one table.", "8 مطابخ من العالم على مائدة واحدة."],
    "Chouf l'menu": ["See the menu", "شاهد القائمة"],
    "La carte": ["The menu", "القائمة"],
    // réservation
    "Réservation de table": ["Table reservation", "حجز طاولة"],
    "Smitek": ["Your name", "الاسم"],
    "Tilifoun": ["Phone", "الهاتف"],
    "3nwan dial livraison": ["Delivery address", "عنوان التوصيل"],
    "1 personne": ["1 person", "شخص واحد"], "2 personnes": ["2 people", "شخصان"],
    "3 personnes": ["3 people", "3 أشخاص"], "4 personnes": ["4 people", "4 أشخاص"],
    "5 personnes": ["5 people", "5 أشخاص"], "6 personnes": ["6 people", "6 أشخاص"],
    "8 personnes": ["8 people", "8 أشخاص"],
    "Occasion (optionnel)": ["Occasion (optional)", "المناسبة (اختياري)"],
    "Anniversaire": ["Birthday", "عيد ميلاد"], "Dîner romantique": ["Romantic dinner", "عشاء رومانسي"],
    "Fiançailles": ["Engagement", "خطوبة"], "Famille": ["Family", "عائلة"], "Business": ["Business", "عمل"],
    "7jez": ["Book", "احجز"],
    "Gâteau d'anniversaire offert + décoration de table!": ["Free birthday cake + table decoration!", "كعكة عيد ميلاد مجانية + تزيين الطاولة!"],
    "Table décorée avec bougies": ["Table decorated with candles", "طاولة مزينة بالشموع"],
    "Dessert offert pour célébrer": ["Free dessert to celebrate", "حلوى مجانية للاحتفال"],
    "Nous préparons une grande table pour vous": ["We will prepare a large table for you", "سنجهز لكم طاولة كبيرة"],
    "Table calme, loin du bruit": ["Quiet table, away from the noise", "طاولة هادئة بعيدة عن الضجيج"],
    // footer
    "à modifier": ["to edit", "قابلة للتعديل"], "à ajouter": ["to be added", "سيُضاف"],
    // panier
    "Code promo": ["Promo code", "رمز الخصم"],
    "Sous-total": ["Subtotal", "المجموع الفرعي"], "Réduction": ["Discount", "التخفيض"], "Total": ["Total", "المجموع"],
    "Commander sur WhatsApp": ["Order on WhatsApp", "اطلب عبر واتساب"],
    "Panier khawi": ["Your cart is empty", "السلة فارغة"],
    "Zid chi plat l'panier 9bl.": ["Add a dish to your cart first.", "أضف طبقًا إلى السلة أولاً."],
    "Code invalide": ["Invalid code", "رمز غير صالح"],
    // carte
    "Maroc": ["Morocco", "المغرب"], "Italie": ["Italy", "إيطاليا"], "France": ["France", "فرنسا"], "Chine": ["China", "الصين"],
    "Japon": ["Japan", "اليابان"], "Turquie": ["Turkey", "تركيا"], "Inde": ["India", "الهند"], "Mexique": ["Mexico", "المكسيك"],
    "La table des mille et une saveurs": ["The table of a thousand and one flavors", "مائدة ألف نكهة ونكهة"],
    "La dolce vita dans l'assiette": ["La dolce vita on your plate", "الحياة الحلوة في الطبق"],
    "L'art de la grande cuisine": ["The art of fine cooking", "فن المطبخ الراقي"],
    "Mille ans de saveurs": ["A thousand years of flavors", "ألف عام من النكهات"],
    "La précision du goût": ["The precision of taste", "دقة المذاق"],
    "Entre Orient et Occident": ["Between East and West", "بين الشرق والغرب"],
    "Un festival d'épices": ["A festival of spices", "مهرجان من التوابل"],
    "Fiesta dans l'assiette": ["Fiesta on a plate", "حفلة في الطبق"],
    "Chef machhour": ["Famous chef", "شيف مشهور"],
    "Ajouter": ["Add", "أضف"], "L9issa": ["The story", "القصة"],
    "Photo : Wikimedia Commons": ["Photo: Wikimedia Commons", "صورة: ويكيميديا كومنز"],
    // boissons
    "Boissons typiques": ["Typical drinks", "مشروبات تقليدية"], "Boissons classiques": ["Soft drinks", "مشروبات غازية"],
    "Jus": ["Juices", "عصائر"],
    // allergènes
    "gluten": ["gluten", "الغلوتين"], "lait": ["milk", "الحليب"], "œufs": ["eggs", "البيض"], "poisson": ["fish", "السمك"],
    "fruits à coque": ["tree nuts", "المكسرات"], "arachides": ["peanuts", "الفول السوداني"], "soja": ["soy", "الصويا"],
    "crustacés": ["shellfish", "القشريات"], "sésame": ["sesame", "السمسم"], "céleri": ["celery", "الكرفس"]
  };
  const L = { en: 0, ar: 1 };

  /* ---------- phrases avec variables ---------- */
  const P = [
    [/^Horaires : (.*)$/, (r, t) => ({ en: "Hours: ", ar: "أوقات العمل: " })[lang] + r[1].replace("(à modifier)", "(" + T["à modifier"][L[lang]] + ")")],
    [/^Adresse : (.*)$/, (r, t) => ({ en: "Address: ", ar: "العنوان: " })[lang] + inner(r[1], t)],
    [/^Téléphone : (.*)$/, (r, t) => ({ en: "Phone: ", ar: "الهاتف: " })[lang] + inner(r[1], t)],
    [/^Contient: (.*)$/, (r, t) => ({ en: "Contains: ", ar: "يحتوي على: " })[lang] + inner(r[1], t)],
    [/^(\S+) Code appliqué: (.*)$/, (r) => r[1] + " " + ({ en: "Code applied: ", ar: "تم تطبيق الرمز: " })[lang] + r[2]],
    [/^Merci (.*)! Commande #(\d+) \((.*)\)\. Kmel f WhatsApp\.$/, (r) =>
      ({ en: `Thank you ${r[1]}! Order #${r[2]} (${r[3]}). Finish it on WhatsApp.`,
         ar: `شكرًا ${r[1]}! الطلب #${r[2]} (${r[3]}). أكمل الطلب عبر واتساب.` })[lang]],
    [/^Merci (.*)! Tabla l (.*) nhar (.*) f (.*) tsjlat ✅\s*(.*)$/, (r, t) =>
      ({ en: `Thank you ${r[1]}! Table for ${inner(r[2], t)} on ${r[3]} at ${r[4]} saved ✅ ${inner(r[5], t)}`,
         ar: `شكرًا ${r[1]}! تم تسجيل طاولة لـ ${inner(r[2], t)} يوم ${r[3]} الساعة ${r[4]} ✅ ${inner(r[5], t)}` })[lang]]
  ];
  function inner(s, t) { return t(s); }

  /* ---------- moteur ---------- */
  function tr(s) {
    if (lang === "fr") return s;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2];
    if (!core) return s;
    return m[1] + core2(core) + m[3];
  }
  function core2(c) {
    const d = T[c]; if (d) return d[L[lang]];
    for (const [re, fn] of P) { const r = c.match(re); if (r) return fn(r, tr); }
    let r = c.match(/^(\S+) ([\s\S]+)$/);            // emoji + texte
    if (r && T[r[2]]) return r[1] + " " + T[r[2]][L[lang]];
    r = c.match(/^([\s\S]+) (\S+)$/);                 // texte + emoji
    if (r && T[r[1]]) return T[r[1]][L[lang]] + " " + r[2];
    return c;
  }

  const TXT = new WeakMap(), ATT = new WeakMap(), ATTRS = ["placeholder", "title", "aria-label"];
  function doText(n) {
    let rec = TXT.get(n);
    if (rec && n.nodeValue !== rec.out) rec = null;      // la page a écrit un nouveau texte
    const src = rec ? rec.src : n.nodeValue, out = tr(src);
    TXT.set(n, { src, out });
    if (n.nodeValue !== out) n.nodeValue = out;
  }
  function doAttrs(el) {
    let recs = ATT.get(el); if (!recs) { recs = {}; ATT.set(el, recs); }
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a); let rec = recs[a];
      if (rec && cur !== rec.out) rec = null;
      const src = rec ? rec.src : cur, out = tr(src);
      recs[a] = { src, out };
      if (cur !== out) el.setAttribute(a, out);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(root.tagName)) return;
    doAttrs(root);
    const tw = document.createTreeWalker(root, 5, { acceptNode: (n) =>
      n.nodeType === 1 && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.tagName) ? 2 : 1 });
    let n; while ((n = tw.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
  }

  const mo = new MutationObserver((muts) => {
    mo.disconnect();
    for (const m of muts) {
      if (m.type === "childList") m.addedNodes.forEach(walk);
      else if (m.type === "characterData") doText(m.target);
      else if (m.type === "attributes") doAttrs(m.target);
    }
    watch();
  });
  function watch() { mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }

  function setDir() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }
  function start() {
    const st = document.createElement("style");
    st.textContent = '[dir="rtl"] .plat,[dir="rtl"] .banner,[dir="rtl"] .drawer{text-align:right}' +
      '[dir="rtl"] .story{border-left:0;border-right:3px solid var(--c);border-radius:10px 0 0 10px}' +
      '[dir="rtl"] .banner .chef{margin-left:0;margin-right:auto}';
    document.head.appendChild(st);
    setDir(); walk(document.body); watch();
  }
  // bach tbddl l'lugha men JS: setLang("ar")
  window.setLang = function (l) {
    if (!OK.includes(l)) return;
    lang = l; try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    mo.disconnect(); setDir(); walk(document.body); watch();
  };
  window.getLang = () => lang;
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();