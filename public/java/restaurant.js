// ================= OUTILS =================
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
));
const fmt = (n) => Math.round(n * 100) / 100;
function onReady(fn) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
  else fn();
}

window.addEventListener("error", (e) => alert("Erreur JS: " + e.message + " (" + (e.filename || "").split("/").pop() + ":" + e.lineno + ")"));
window.addEventListener("unhandledrejection", (e) => alert("Erreur: " + e.reason));

// ================= CHEFS =================
const CHEFS = {
 
   
  maroc:   { nom: "Choumicha",         photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLDWhi8VRFVEhfd5dgwVEVc_bly8OvUZEjDyaZ7TXeDQ&s=10" },
  italie:  { nom: "Massimo Bottura",   photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6ctO-nEaypewLdEI5Xnbtfgf2SmZcaEwRyyrVf2fmYbqKoVpmqdT1M6I&s=10" },
  france:  { nom: "Paul Bocuse",       photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWJ8uu0wZEqT-Z577j_eBUkzGZDPvsK0008Jkze_OIEJfNARS-EmAZQsJV&s=10" },
  chine:   { nom: "Martin Yan",        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf2UtmCBs44d08RNUAdF_N4ks6NH0I9XeqYu-4dB2qiw&s=10" },
  japon:   { nom: "Nobu Matsuhisa",    photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Z1OSpNVgDGYqturmYnwlRQCc3xLZtNjRtw4zihj1mw&s=10" },
  turquie: { nom: "Nusret Gökçe",      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv3Vx5yJDnCIZqM5hVmTz2TmcLLuUzC5FPR6G3lOK1VQ&s=10" },
  inde:    { nom: "Sanjeev Kapoor",    photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4dTf2ZLTYPmVBzjvrOkQZVnZQutA-JD8oB165NcWDlQ&s=10" },
  mexique: { nom: "Enrique Olvera",    photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX-NfMsla5X6ScO_MGRMy_A4DH5-jXS68NKRbzDgC8Vw&s=10" }
};




// ================= 1. ALLERGÈNES =================
const ALLERGENS = {
  "gluten": "🌾", "lait": "🥛", "œufs": "🥚", "poisson": "🐟",
  "fruits à coque": "🥜", "arachides": "🥜", "soja": "🫘",
  "crustacés": "🦐", "sésame": "⚪", "céleri": "🌿"
};
function allergenBadges(list) {
  if (!list || !list.length) return "";
  return `<div class="allergens">` +
    list.map((a) => `<span class="allergen" title="Contient: ${esc(a)}">${ALLERGENS[a] || "⚠️"} ${esc(a)}</span>`).join("") +
    `</div>`;
}

// ================= 2. BOISSONS =================
const DRINKS_BY_COUNTRY = {
  maroc: [
    { name: "Atay b na3na3", price: 10, emoji: "🍵", allergens: [] },
    { name: "Café noir / nss-nss", price: 12, emoji: "☕", allergens: ["lait"] },
    { name: "Lben", price: 10, emoji: "🥛", allergens: ["lait"] },
    { name: "Jus d'avocat", price: 25, emoji: "🥑", allergens: ["lait"] }
  ],
  italie: [
    { name: "Espresso", price: 12, emoji: "☕", allergens: [] },
    { name: "Cappuccino", price: 18, emoji: "☕", allergens: ["lait"] },
    { name: "Limonata", price: 18, emoji: "🍋", allergens: [] }
  ],
  france: [
    { name: "Citron pressé", price: 18, emoji: "🍋", allergens: [] },
    { name: "Café crème", price: 15, emoji: "☕", allergens: ["lait"] },
    { name: "Chocolat chaud", price: 20, emoji: "🍫", allergens: ["lait"] }
  ],
  chine: [
    { name: "Thé vert au jasmin", price: 12, emoji: "🍵", allergens: [] },
    { name: "Bubble tea", price: 28, emoji: "🧋", allergens: ["lait"] }
  ],
  japon: [
    { name: "Thé vert (Sencha)", price: 12, emoji: "🍵", allergens: [] },
    { name: "Ramune", price: 20, emoji: "🥤", allergens: [] }
  ],
  turquie: [
    { name: "Çay (thé turc)", price: 8, emoji: "🍵", allergens: [] },
    { name: "Ayran", price: 15, emoji: "🥛", allergens: ["lait"] },
    { name: "Café turc", price: 15, emoji: "☕", allergens: [] }
  ],
  inde: [
    { name: "Mango Lassi", price: 25, emoji: "🥭", allergens: ["lait"] },
    { name: "Masala Chai", price: 15, emoji: "🍵", allergens: ["lait"] }
  ],
  mexique: [
    { name: "Horchata", price: 22, emoji: "🥤", allergens: ["lait", "fruits à coque"] },
    { name: "Agua de Jamaica", price: 20, emoji: "🌺", allergens: [] }
  ]
};

const CLASSIC_DRINKS = [
  { name: "Coca-Cola", price: 12, emoji: "🥤", allergens: [] },
  { name: "Fanta", price: 12, emoji: "🥤", allergens: [] },
  { name: "Sprite", price: 12, emoji: "🥤", allergens: [] },
  { name: "Eau minérale", price: 8, emoji: "💧", allergens: [] },
  { name: "Eau gazeuse", price: 12, emoji: "🫧", allergens: [] }
];

const JUICES = [
  { name: "Jus d'orange", price: 18, emoji: "🍊", allergens: [] },
  { name: "Jus de fraise", price: 22, emoji: "🍓", allergens: [] },
  { name: "Jus de mangue", price: 22, emoji: "🥭", allergens: [] },
  { name: "Jus de pomme", price: 18, emoji: "🍎", allergens: [] },
  { name: "Cocktail de fruits", price: 28, emoji: "🍹", allergens: ["fruits à coque"] }
];

function drinkCard(d) {
  return `
    <div class="drink-card">
      <div class="drink-emoji">${d.emoji}</div>
      <div class="drink-name">${esc(d.name)}</div>
      ${allergenBadges(d.allergens)}
      <div class="drink-bottom">
        <span class="drink-price">${d.price} DH</span>
        <button class="drink-add" data-add data-name="${esc(d.name)}" data-price="${d.price}">+</button>
      </div>
    </div>`;
}
/* ============================================================
   CONTACT
   ============================================================ */
const RESTO = {
  adresse: "12 Rue Exemple, Casablanca",  // ⚠️ bdlha b l'adresse l7a9i9iya (smiya dyal restaurant + lmdina a7san)
  tel: "+212600000000",                   // ⚠️ nmra dyalek
  ouvre: 12, ferme: 23                    // sa3at lkhdma (12h → 23h)
};
$("cHoraires").textContent = "Horaires : " + RESTO.ouvre + "h – " + RESTO.ferme + "h";
$("cAdresse").textContent = "Adresse : " + RESTO.adresse;
$("cTel").textContent = "Téléphone : " + RESTO.tel;
$("callBtn").href = "tel:" + RESTO.tel.replace(/\s/g, "");
$("waBtn").href = "https://wa.me/" + WHATSAPP_NUMBER;
$("mapFrame").src = "https://www.google.com/maps?q=" + encodeURIComponent(RESTO.adresse) + "&output=embed";
function updateOpen() {
  const h = new Date().getHours();
  const open = h >= RESTO.ouvre && h < RESTO.ferme;
  const b = $("openBadge");
  b.className = "open-badge " + (open ? "on" : "off");
  b.textContent = open ? "🟢 Ouvert maintenant" : "🔴 Fermé";
}
updateOpen(); setInterval(updateOpen, 60000);



function renderDrinks(countryId) {
  const box = $("drinks-section");
  if (!box) return;
  const typical = DRINKS_BY_COUNTRY[countryId] || [];
  box.innerHTML = `
    <h3 class="drinks-title">🍹 Boissons typiques</h3>
    <div class="drinks-grid">${typical.map(drinkCard).join("")}</div>
    <h3 class="drinks-title">🥤 Boissons classiques</h3>
    <div class="drinks-grid">${CLASSIC_DRINKS.map(drinkCard).join("")}</div>
    <h3 class="drinks-title">🧃 Jus</h3>
    <div class="drinks-grid">${JUICES.map(drinkCard).join("")}</div>`;
}

// ================= 3. PANIER =================
let cart = []; // { name, price, qty }

function addToCart(name, price) {
  const found = cart.find((i) => i.name === name);
  if (found) found.qty++;
  else cart.push({ name, price: Number(price), qty: 1 });
  updateCart();
}

function changeQty(name, delta) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.name !== name);
  updateCart();
}

function cartSubtotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function updateCart() {
  const subtotal = cartSubtotal();
  const discount = getDiscount(subtotal);
  const total = subtotal - discount;
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const list = $("cart-items");
  if (list) {
    list.innerHTML = cart.length
      ? cart.map((i) => `
          <div class="cart-row">
            <span class="cart-name">${esc(i.name)}</span>
            <span class="cart-qty">
              <button data-qty="-1" data-name="${esc(i.name)}">−</button>
              <b>${i.qty}</b>
              <button data-qty="1" data-name="${esc(i.name)}">+</button>
            </span>
            <span class="cart-line">${fmt(i.price * i.qty)} DH</span>
          </div>`).join("")
      : `<p class="cart-empty">Panier vide</p>`;
  }
  if ($("cart-subtotal")) $("cart-subtotal").textContent = fmt(subtotal) + " DH";
  if ($("cart-discount")) $("cart-discount").textContent = discount ? "-" + fmt(discount) + " DH" : "0 DH";
  if ($("cart-total")) $("cart-total").textContent = fmt(total) + " DH";
  if ($("cart-count")) $("cart-count").textContent = count;
}

// ================= 4. CODE PROMO =================
const PROMOS = {
  "YAHYA10":   { type: "percent", value: 10, label: "-10%" },
  "BIENVENUE": { type: "percent", value: 15, label: "-15%" },
  "ANNIV":     { type: "fixed",   value: 30, label: "-30 DH" }
};
let appliedPromo = null;
let appliedPromoCode = "";

function applyPromoCode() {
  const input = $("promo-input");
  const msg = $("promo-msg");
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (PROMOS[code]) {
    appliedPromo = PROMOS[code];
    appliedPromoCode = code;
    if (msg) { msg.textContent = "✅ Code appliqué: " + appliedPromo.label; msg.style.color = "#4caf50"; }
  } else {
    appliedPromo = null;
    appliedPromoCode = "";
    if (msg) { msg.textContent = "❌ Code invalide"; msg.style.color = "#ff5252"; }
  }
  updateCart();
}

function getDiscount(subtotal) {
  if (!appliedPromo) return 0;
  const d = appliedPromo.type === "percent" ? (subtotal * appliedPromo.value) / 100 : appliedPromo.value;
  return Math.min(d, subtotal);
}

// ================= 5. QR CODE =================
function showOrderQR(orderId, total) {
  const box = $("order-qr");
  if (!box || typeof QRCode === "undefined") return;
  box.innerHTML = "";
  new QRCode(box, {
    text: `Jeddour's Table | Commande #${orderId} | Total: ${total} DH`,
    width: 160,
    height: 160
  });
}

// ================= 6. WHATSAPP =================
const WHATSAPP_NUMBER = "212643326298"; 

function sendWhatsApp(text) {
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
}

function whatsappOrder(orderId, itemsText, total) {
  sendWhatsApp(`Salam, commande #${orderId}\n${itemsText}\nTotal: ${total} DH`);
}

function whatsappReservation(name, date, time, people, occasion) {
  sendWhatsApp(`Salam, réservation\nNom: ${name}\nDate: ${date} à ${time}\nPersonnes: ${people}\nOccasion: ${occasion || "-"}`);
}

function checkout() {
  if (!cart.length) { alert("Ton panier est vide"); return; }
  const subtotal = cartSubtotal();
  const total = fmt(subtotal - getDiscount(subtotal));
  const orderId = Date.now().toString().slice(-6);
  let itemsText = cart.map((i) => `${i.qty} x ${i.name} (${fmt(i.price * i.qty)} DH)`).join("\n");
  if (appliedPromoCode) itemsText += `\nCode promo: ${appliedPromoCode}`;
  showOrderQR(orderId, total);
  whatsappOrder(orderId, itemsText, total);
  cart = [];
  updateCart();
}

// ================= 7. OCCASION + RÉSERVATION =================
const OCCASION_NOTES = {
  anniversaire: "🎂 Gâteau d'anniversaire offert + décoration de table!",
  romantique: "🌹 Table décorée avec bougies",
  fiancailles: "💍 Dessert offert pour célébrer",
  famille: "Nous préparons une grande table pour vous",
  business: "Table calme, loin du bruit"
};

function submitReservation() {
  const val = (id) => ($(id) ? $(id).value.trim() : "");
  const name = val("res-name");
  const date = val("res-date");
  const time = val("res-time");
  const people = val("res-people") || "1";
  const occasion = val("res-occasion");
  if (!name || !date || !time) { alert("Remplis le nom, la date et l'heure"); return; }
  whatsappReservation(name, date, time, people, occasion);
}

// ================= 8. ÉVÉNEMENTS (delegation) =================
onReady(() => {
  // Boutons "Commander" et "+" des boissons
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.name, add.dataset.price); return; }
    const q = e.target.closest("[data-qty]");
    if (q) changeQty(q.dataset.name, Number(q.dataset.qty));
  });

  if ($("promo-btn")) $("promo-btn").addEventListener("click", applyPromoCode);
  if ($("checkout-btn")) $("checkout-btn").addEventListener("click", checkout);
  if ($("res-btn")) $("res-btn").addEventListener("click", submitReservation);

  if ($("res-occasion")) {
    $("res-occasion").addEventListener("change", (e) => {
      if ($("occasion-note")) $("occasion-note").textContent = OCCASION_NOTES[e.target.value] || "";
    });
  }
  updateCart();
});

// ================= 9. PAYS + MENU =================
onReady(() => {
  const tabs = $("tabs");
  const plats = $("plats");
  const carte = $("carte");

  fetch("data/countries.json")
    .then((r) => r.json())
    .then((list) => {
      tabs.innerHTML = list.map((c) =>
        `<button class="tab" data-id="${c.id}">
           <img src="https://flagcdn.com/w80/${c.code}.png" alt="">
           <span>${esc(c.nom)}</span>
         </button>`).join("");

      function show(id) {
        const c = list.find((x) => x.id === id);
        if (!c) return;

        if (carte) carte.style.setProperty("--c", c.couleur);
        tabs.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.id === id));
        if ($("slogan")) $("slogan").textContent = c.slogan;

        plats.innerHTML = c.plats.map((p, i) =>
          `<article class="plat" style="--d:${i * 0.1}s">
             <div class="emoji">${p.emoji}</div>
             <h3>${esc(p.nom)}</h3>
             <p>${esc(p.desc)}</p>
             ${allergenBadges(p.allergens || p.allergenes)}
             <div class="bas">
               <span class="prix">${p.prix} DH</span>
               <button data-add data-name="${esc(p.nom)}" data-price="${p.prix}">Commander</button>
             </div>
           </article>`).join("");

        // Bannière + chef
        const banner = $("banner");
        if (banner) {
          banner.classList.add("banner");
          const ch = CHEFS[c.id];
          banner.innerHTML =
            `<img src="https://flagcdn.com/w320/${c.code}.png" alt=""><div><h3>${esc(c.nom)}</h3><p>${esc(c.slogan)}</p></div>` +
            (ch ? `<div class="chef"><img src="${ch.photo}" alt="${esc(ch.nom)}" onerror="this.parentElement.classList.add('nophoto')"><small>Chef machhour</small><b>${esc(ch.nom)}</b></div>` : "");
        }

        renderDrinks(c.id);
      }

      tabs.addEventListener("click", (e) => {
        const t = e.target.closest(".tab");
        if (t) show(t.dataset.id);
      });

      const wanted = new URLSearchParams(location.search).get("c");
      show(list.some((x) => x.id === wanted) ? wanted : list[0].id);
    })
    .catch((err) => {
      alert("Impossible de charger data/countries.json: " + err.message + "\nLance le site avec Live Server (machi double-clic).");
    });
}); 