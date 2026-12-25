document.addEventListener("submit", async (e) => {
  if (e.target.id !== "orderForm") return;
  e.preventDefault();
  e.stopPropagation();
  const form = e.target;
  if (!Object.keys(cart).length) { $("orderOk").textContent = "Your cart is empty"; return; }
  const data = { name: $("oNom").value, phone: $("oTel").value, address: $("oAdr").value, cart, promo: promoCode };
  const lines = Object.keys(cart).map(k => cart[k] + " x " + find(k).nom);
  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);
    showQR(result.reference, result.total);
    $("orderOk").textContent = "OK: order #" + result.reference + " saved (" + result.total + " DH)";
    sendWhatsApp(["Commande #" + result.reference, ...lines, "Total: " + result.total + " DH",
      "Nom: " + data.name, "Tel: " + data.phone, "Adresse: " + data.address].join("\n"));
    Object.keys(cart).forEach(k => delete cart[k]);
    renderCart();
    form.reset();
  } catch (error) {
    $("orderOk").textContent = "Error: " + error.message;
  }
}, true);
