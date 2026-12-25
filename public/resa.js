document.addEventListener("submit", async (e) => {
  if (e.target.id !== "resaForm") return;
  e.preventDefault();
  e.stopPropagation();
  const form = e.target;
  const data = {
    name: $("rNom").value.trim(),
    phone: $("rTel").value.trim(),
    date: $("rDate").value,
    time: $("rHeure").value,
    guests: parseInt($("rPers").value, 10),
    occasion: $("rOcc").value
  };
  $("resaOk").textContent = "Sending...";
  try {
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);
    $("resaOk").textContent = "OK: reservation saved in the database. Thank you " + data.name;
    sendWhatsApp(["Bonjour, reservation", "Nom: " + data.name, "Tel: " + data.phone,
      "Date: " + data.date + " " + data.time, "Personnes: " + data.guests,
      "Occasion: " + (data.occasion || "-")].join("\n"));
    form.reset();
    $("occNote").textContent = "";
  } catch (error) {
    $("resaOk").textContent = "Error: " + error.message;
  }
}, true);
