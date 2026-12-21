// Roulette "Que manger ?" + Passeport culinaire
// Utilise COUNTRIES, PHOTOS, PROMOS, cart, find, renderCart, show et $ de restaurant.html
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
#rouletteBtn,#passBtn{position:fixed;left:20px;z-index:20;border-radius:50px;font:inherit;font-weight:bold;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.45)}
#rouletteBtn{bottom:20px;padding:.8rem 1.2rem;border:0;background:#d8b25a;color:#2a1a0c}
#passBtn{bottom:85px;padding:.7rem 1.1rem;border:2px solid #d8b25a;background:#1f1510;color:#d8b25a}
.extra-modal{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.8);padding:1rem}
.extra-modal[hidden]{display:none}
.extra-box{position:relative;width:100%;max-width:420px;max-height:100%;overflow-y:auto;padding:1.8rem 1.2rem;border:2px solid #d8b25a;border-radius:20px;background:#1f1510}
.extra-box h2{color:#d8b25a}
.extra-close{position:absolute;top:8px;right:12px;background:none;border:0;color:#f4ead8;font-size:1.5rem;cursor:pointer}
#rouletteResult{min-height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;margin:1rem 0}
#rouletteResult .big{font-size:5rem}
#rouletteResult img{width:100%;height:180px;object-fit:cover;border-radius:12px}
#rouletteResult b{font-size:1.3rem;color:#f0d98a}
.roulette-btns{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center}
.roulette-btns .btn:disabled{opacity:.4;cursor:default}
#passGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:.7rem;margin:1.2rem 0}
.stamp{padding:.5rem;border:2px dashed rgba(216,178,90,.4);border-radius:12px;font-size:.75rem;opacity:.35;filter:grayscale(1)}
.stamp img{width:100%;border-radius:4px}
.stamp.ok-stamp{border-style:solid;border-color:#d8b25a;opacity:1;filter:none}
</style>`);

  document.body.insertAdjacentHTML("beforeend", `
<button id="rouletteBtn" type="button"></button>
<button id="passBtn" type="button"></button>
<div id="rouletteModal" class="extra-modal" hidden>
  <div class="extra-box">
    <button class="extra-close" type="button">×</button>
    <h2 id="rouletteTitle"></h2>
    <div id="rouletteResult"><span class="big">🍽️</span></div>
    <div class="roulette-btns">
      <button id="rouletteSpin" class="btn" type="button"></button>
      <button id="rouletteAdd" class="btn btn-ghost" type="button" disabled></button>
    </div>
  </div>
</div>
<div id="passModal" class="extra-modal" hidden>
  <div class="extra-box">
    <button class="extra-close" type="button">×</button>
    <h2 id="passTitle"></h2>
    <div id="passGrid"></div>
    <p id="passMsg"></p>
  </div>
</div>`);

  const TXT = {
    fr: { btn: "🎲 Surprenez-moi", titre: "Que manger ?", lancer: "Lancer", ajouter: "Ajouter au panier",
          pass: "Passeport culinaire", reste: "Encore {n} pays pour débloquer -20%", gagne: "Bravo ! Votre code : PASSEPORT (-20%)" },
    en: { btn: "🎲 Surprise me", titre: "What should I eat?", lancer: "Spin", ajouter: "Add to cart",
          pass: "Food passport", reste: "{n} more countries to unlock -20%", gagne: "Well done! Your code: PASSEPORT (-20%)" },
    ar: { btn: "🎲 فاجئني", titre: "ماذا آكل؟", lancer: "أدر", ajouter: "أضف إلى السلة",
          pass: "جواز الطبخ", reste: "بقي {n} من البلدان للحصول على -20%", gagne: "أحسنت! رمزك: PASSEPORT (-20%)" }
  };
  const OBJECTIF = 4;
  const result = $("rouletteResult"), spin = $("rouletteSpin"), add = $("rouletteAdd");
  let choix = null;
  let tampons = [];
  try { tampons = JSON.parse(localStorage.getItem("passeport")) || []; } catch (e) {}

  function maj() {
    const t = TXT[$("langSelect").value] || TXT.fr;
    const reste = OBJECTIF - tampons.length;
    if (reste <= 0) PROMOS.PASSEPORT = { type: "percent", value: 20, label: "-20%" };
    $("rouletteBtn").textContent = t.btn;
    $("rouletteTitle").textContent = t.titre;
    spin.textContent = t.lancer;
    add.textContent = t.ajouter;
    $("passBtn").textContent = `🛂 ${tampons.length}/${OBJECTIF}`;
    $("passTitle").textContent = t.pass;
    $("passMsg").textContent = reste > 0 ? t.reste.replace("{n}", reste) : t.gagne;
    $("passGrid").innerHTML = COUNTRIES.map((c) =>
      `<div class="stamp${tampons.includes(c.id) ? " ok-stamp" : ""}"><img src="https://flagcdn.com/w80/${c.code}.png" alt=""><br>${c.nom}</div>`).join("");
  }

  /* ----- Roulette ----- */
  const hasard = (n) => Math.floor(Math.random() * n);
  function tirer() {
    const c = COUNTRIES[hasard(COUNTRIES.length)];
    const i = hasard(c.plats.length);
    const p = c.plats[i];
    const v = p.types ? hasard(p.types.length) : 0;
    return { c, p, k: `${c.id}:${i}:${v}` };
  }

  spin.onclick = () => {
    spin.disabled = add.disabled = true;
    let n = 0;
    (function tourner() {
      const x = tirer();
      if (++n < 20) {
        result.innerHTML = `<span class="big">${x.p.emoji}</span><b>${x.p.nom}</b>`;
        return setTimeout(tourner, 60 + n * 10);
      }
      choix = x;
      const plat = find(x.k);
      const photo = PHOTOS[`${x.c.id}-${x.p.slug}`] || x.p.photo;
      result.innerHTML =
        (photo ? `<img src="${photo}" alt="" onerror="this.remove()">` : `<span class="big">${plat.emoji}</span>`) +
        `<b>${plat.nom}</b><span>${x.c.nom} · ${plat.prix} DH</span>`;
      spin.disabled = add.disabled = false;
    })();
  };

  add.onclick = () => {
    if (!choix) return;
    cart[choix.k] = (cart[choix.k] || 0) + 1;
    renderCart();
    $("rouletteModal").hidden = true;
    show(choix.c.id);
    $("orderOk").textContent = "";
    $("drawer").classList.add("open");
  };

  /* ----- Passeport : tampons à la commande, avant que le panier soit vidé ----- */
  $("orderForm").addEventListener("submit", () => {
    Object.keys(cart).forEach((k) => {
      const id = k.split(":")[0];
      if (id !== "drink" && !tampons.includes(id)) tampons.push(id);
    });
    try { localStorage.setItem("passeport", JSON.stringify(tampons)); } catch (e) {}
    maj();
  }, true);

  /* ----- Ouverture / fermeture ----- */
  $("rouletteBtn").onclick = () => { maj(); $("rouletteModal").hidden = false; };
  $("passBtn").onclick = () => { maj(); $("passModal").hidden = false; };
  document.querySelectorAll(".extra-close").forEach((b) => {
    b.onclick = () => { b.closest(".extra-modal").hidden = true; };
  });
  $("langSelect").addEventListener("change", () => setTimeout(maj, 50));
  window.addEventListener("load", maj);
  maj();
})();

/* ===== Plat du jour ===== */
(() => {
  const REMISE = 15;
  const liste = COUNTRIES.flatMap((c) => c.plats.map((p, i) => ({ c, p, i })));
  const jour = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const x = liste[jour % liste.length];
  const cle = `${x.c.id}:${x.i}:0:jour`;
  const ancienFind = find;
  find = (k) => {
    const plat = ancienFind(k);
    if (!k.endsWith(":jour")) return plat;
    return { ...plat, nom: "⭐ " + plat.nom, prix: Math.round(plat.prix * (100 - REMISE) / 100) };
  };
  const avant = ancienFind(cle), apres = find(cle);

  document.head.insertAdjacentHTML("beforeend", `<style>
#platJour{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;margin-bottom:1.5rem;padding:1.2rem 1.5rem;border:2px solid #d8b25a;border-radius:18px;background:#1f1510;text-align:left}
#platJour b{font-size:1.4rem;color:#f0d98a}
#platJour s{opacity:.6;margin-right:.5rem}
#jourTemps{color:#d8b25a;font-weight:bold}
</style>`);
  $("pub").insertAdjacentHTML("beforebegin", `<div id="platJour">
    <div>⭐ Plat du jour (-${REMISE}%)<br><b>${apres.emoji} ${avant.nom}</b><br><small>${x.c.nom}</small></div>
    <div><s>${avant.prix} DH</s><strong>${apres.prix} DH</strong><br>⏳ <span id="jourTemps"></span></div>
    <button type="button" class="btn" id="jourBtn">Ajouter</button>
  </div>`);
  $("jourBtn").onclick = () => {
    cart[cle] = (cart[cle] || 0) + 1;
    renderCart();
    $("orderOk").textContent = "";
    $("drawer").classList.add("open");
  };
  const minuit = new Date().setHours(24, 0, 0, 0);
  function temps() {
    const s = Math.floor((minuit - Date.now()) / 1000);
    if (s <= 0) return location.reload();
    const deux = (n) => String(n).padStart(2, "0");
    $("jourTemps").textContent = `${deux(Math.floor(s / 3600))}:${deux(Math.floor(s / 60) % 60)}:${deux(s % 60)}`;
  }
  temps();
  setInterval(temps, 1000);
})();

/* ===== Avis clients avec étoiles ===== */
(() => {
  document.head.insertAdjacentHTML("beforeend", `<style>
#stars button{background:none;border:0;font-size:2.2rem;color:#5a4a38;cursor:pointer}
#stars button.on{color:#f0c14b}
#avisMoyenne{font-size:1.3rem;color:#f0c14b;margin-bottom:1rem}
.avis-item{max-width:420px;margin:.8rem auto;padding:1rem;border:1px solid rgba(216,178,90,.25);border-radius:12px;background:#1f1510;text-align:left}
.avis-item span{color:#f0c14b}
</style>`);
  $("contact").insertAdjacentHTML("beforebegin", `
  <section class="bloc" id="avis">
    <h2>Avis clients</h2>
    <p id="avisMoyenne"></p>
    <form class="resa" id="avisForm">
      <div id="stars">${[1,2,3,4,5].map((n) => `<button type="button" data-n="${n}">★</button>`).join("")}</div>
      <input id="avisNom" placeholder="Votre nom" maxlength="30" required>
      <textarea id="avisTexte" placeholder="Votre avis" rows="3" maxlength="300" required></textarea>
      <button class="btn">Envoyer</button>
    </form>
    <p class="ok" id="avisMsg"></p>
    <div id="avisListe"></div>
  </section>`);
  let note = 0, liste = [];
  const allumer = (n) => document.querySelectorAll("#stars button")
    .forEach((b) => b.classList.toggle("on", +b.dataset.n <= n));
  function afficher() {
    const total = liste.reduce((s, a) => s + a.note, 0);
    $("avisMoyenne").textContent = liste.length
      ? `★ ${(total / liste.length).toFixed(1)} / 5 (${liste.length} avis)`
      : "Soyez le premier à donner votre avis";
    $("avisListe").innerHTML = "";
    liste.slice().reverse().forEach((a) => {
      const d = document.createElement("div");
      d.className = "avis-item";
      d.innerHTML = `<b></b> <span>${"★".repeat(a.note)}${"☆".repeat(5 - a.note)}</span><p></p>`;
      d.querySelector("b").textContent = a.nom;
      d.querySelector("p").textContent = a.texte;
      $("avisListe").appendChild(d);
    });
  }
  $("stars").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) { note = +b.dataset.n; allumer(note); }
  };
  $("avisForm").onsubmit = (e) => {
    e.preventDefault();
    if (!note) { $("avisMsg").textContent = "Choisissez d'abord les étoiles ⭐"; return; }
    const avis = { nom: $("avisNom").value, texte: $("avisTexte").value, note };
    e.target.reset(); note = 0; allumer(0);
    fetch("/api/avis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(avis)
    })
      .then((r) => r.json())
      .then((r) => {
        if (!r.ok) throw new Error();
        liste.push(avis);
        afficher();
        $("avisMsg").textContent = "Merci pour votre avis !";
      })
      .catch(() => { $("avisMsg").textContent = "Erreur : avis non envoyé, réessayez."; });
  };
  afficher();
  fetch("/api/avis").then((r) => r.json()).then((l) => { liste = l; afficher(); }).catch(() => {});
})();

/* ===== Format telephone ===== */
document.head.insertAdjacentHTML("beforeend", `<style>
@media (max-device-width: 760px), (max-width: 760px) {
  html { font-size: 15px; overflow-x: hidden; max-width: 100%; }
  body { overflow-x: hidden; max-width: 100%; }
  img, iframe, video { max-width: 100%; }
  .plat { grid-template-columns: 1fr; }
  .plat:nth-child(even) .photo { order: 0; }
  .banner { flex-direction: column; text-align: center; }
  .banner .chef { margin-left: 0; width: 100%; }
  .contact-grid { grid-template-columns: 1fr; }
  .hero2 h1 { letter-spacing: 1px; font-size: 2.6rem; }
  .nav nav { flex-wrap: wrap; }

  /* barre du haut : logo + panier, liens qui défilent dessous */
  .nav { flex-wrap: wrap; gap: .4rem .6rem; padding: .5rem .8rem; }
  .brand { font-size: 1rem; }
  .brand img { width: 34px; }
  .nav nav { display: contents; }
  .nav nav a { order: 5; font-size: .9rem; padding: .25rem .1rem; white-space: nowrap; }
  .nav nav select { order: 2; margin-left: auto; padding: .35rem; }
  .nav .cartbtn { order: 3; padding: .45rem .8rem; }

  .hero2 { min-height: 70vh; padding: 3rem 1rem; }
  .hero2 p { font-size: 1.05rem; }
  .hero-btns { flex-direction: column; width: 100%; max-width: 280px; }
  .hero-btns .btn { text-align: center; }

  .bloc { padding: 2rem .8rem; }
  .bloc h2, footer h2 { font-size: 1.8rem; }

  /* pays : une rangée qui défile sur le côté */
  .tabs { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; padding-bottom: .5rem; margin: .8rem -.8rem 1rem; padding-left: .8rem; padding-right: .8rem; }
  .tab { flex: 0 0 auto; white-space: nowrap; }

  .banner { padding: 1rem; }
  .banner h3 { font-size: 1.7rem; }
  .banner > img { width: 90px; }
  .banner .chef { padding: .8rem; }
  .banner .chef img, .chefemoji { width: 110px; height: 110px; font-size: 3.5rem; }

  .plat h3 { font-size: 1.4rem; }
  .txt { padding: 1.1rem; }
  .photo { min-height: 200px; }
  .types .type { font-size: .85rem; }
  .bas { gap: .6rem; }
  .bas button { padding: .65rem 1.1rem; }

  .drinks-grid { grid-template-columns: repeat(2, 1fr); gap: .7rem; }
  .drink-card { padding: .7rem; }
  .drink-photo { height: 100px; }

  .pub { height: 230px; }
  .pub-txt { padding: 1rem; }
  .pub-txt h3 { font-size: 1.2rem; }

  #platJour { flex-direction: column; align-items: stretch; text-align: center; }
  #platJour .btn { width: 100%; }

  .drawer { width: 100vw; padding: 1rem; }
  input, select, textarea { font-size: 16px; }   /* évite le zoom automatique sur iPhone */
  .btn, button.btn, .cartbtn { min-height: 44px; }

  /* boutons flottants plus petits, ronds */
  #rouletteBtn, #passBtn { left: 12px; padding: 0; width: 46px; height: 46px; font-size: 0; display: flex; align-items: center; justify-content: center; }
  #rouletteBtn { bottom: 14px; }
  #passBtn { bottom: 70px; font-size: 0; }
  #rouletteBtn::before { content: "🎲"; font-size: 1.4rem; }
  #passBtn::before { content: "🛂"; font-size: 1.3rem; }
  .extra-box { padding: 1.4rem 1rem; }
  #passGrid { grid-template-columns: repeat(4, 1fr); gap: .4rem; }

  .contact-map { height: 220px; }
  .avis-item { max-width: 100%; }
}
</style>`);
(() => {
  let m = document.querySelector('meta[name="viewport"]');
  if (!m) { m = document.createElement("meta"); m.name = "viewport"; document.head.appendChild(m); }
  m.content = "width=device-width, initial-scale=1";
})();

/* ===== Envoi des commandes au serveur ===== */
$("orderForm").addEventListener("submit", () => {
  const articles = Object.keys(cart).map((k) => {
    const p = find(k);
    return { nom: p.nom, prix: p.prix, qte: cart[k] };
  });
  if (!articles.length) return;
  const sub = subtotal();
  const total = Math.round((sub - getDiscount(sub)) * 100) / 100;
  fetch("/api/commandes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nom: $("oNom").value, tel: $("oTel").value, adresse: $("oAdr").value,
      articles, total, promo: typeof promoCode !== "undefined" ? promoCode : ""
    })
  }).catch(() => {});
}, true);

/* ===== Envoi des réservations au serveur ===== */
$("resaForm").addEventListener("submit", () => {
  fetch("/api/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nom: $("rNom").value, tel: $("rTel").value,
      date: $("rDate").value, heure: $("rHeure").value,
      personnes: $("rPers").value, occasion: $("rOcc").value
    })
  }).catch(() => {});
}, true);