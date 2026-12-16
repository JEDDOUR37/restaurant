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