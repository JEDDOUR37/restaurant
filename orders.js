const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

const html = fs.readFileSync(path.join(__dirname, "public", "restaurant.html"), "utf8");
const countries = JSON.parse(html.match(/const COUNTRIES = (\[.*\]);/)[1]);
const drinks = [...html.matchAll(/D\("([^"]+)", "([^"]+)", (\d+)/g)].map(m => ({ name: m[2], price: Number(m[3]) }));
const PROMOS = { YAHYA10: s => s * 0.10, BIENVENUE: s => s * 0.15, ANNIV: () => 30 };

const Order = mongoose.model("Order", new mongoose.Schema({
  reference: String, items: [{ name: String, price: Number, qty: Number }],
  total: Number, name: String, phone: String, address: String,
  status: { type: String, default: "Received" }
}, { timestamps: true }));

function findItem(key) {
  const [id, i, t] = String(key).split(":");
  if (id === "drink") return drinks[Number(i)];
  const dish = countries.find(c => c.id === id)?.plats[Number(i)];
  if (!dish) return null;
  if (!dish.types) return { name: dish.nom, price: dish.prix };
  const type = dish.types[Number(t || 0)];
  return type && { name: dish.nom + " - " + type.nom, price: type.prix };
}

module.exports = (app) => {
  app.post("/api/orders", async (req, res) => {
    try {
      const { name, phone, address, cart, promo } = req.body || {};
      const items = Object.entries(cart || {}).map(([key, qty]) => ({ ...findItem(key), qty }));
      const valid = items.length && items.every(x => x.name && Number.isInteger(x.qty) && x.qty > 0 && x.qty <= 50);
      if (!name || !phone || !address || !valid)
        return res.status(400).json({ message: "Invalid order" });
      const sub = items.reduce((s, x) => s + x.price * x.qty, 0);
      const discount = Object.hasOwn(PROMOS, promo) ? Math.min(PROMOS[promo](sub), sub) : 0;
      const total = Math.round((sub - discount) * 100) / 100;
      const reference = Date.now().toString().slice(-6);
      await Order.create({ reference, items, total, name, phone, address });
      res.status(201).json({ reference, total });
    } catch (err) {
      console.log(err.message);
      res.status(500).json({ message: "Server error" });
    }
  });
};
