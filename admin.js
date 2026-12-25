const crypto = require("crypto");
const mongoose = require("mongoose");
const tokens = new Set();
let fails = 0;
const hash = (s) => crypto.createHash("sha256").update(String(s)).digest();

module.exports = (app) => {
  const Order = mongoose.model("Order");
  const Reservation = mongoose.model("Reservation");
  const Slot = mongoose.model("Slot");

  app.post("/api/admin/login", (req, res) => {
    if (fails >= 5) return res.status(429).json({ message: "Too many attempts, please wait" });
    const good = process.env.ADMIN_PASSWORD;
    if (!good || !crypto.timingSafeEqual(hash(req.body?.password), hash(good))) {
      if (++fails === 5) setTimeout(() => (fails = 0), 15 * 60 * 1000);
      return res.status(401).json({ message: "Incorrect password" });
    }
    fails = 0;
    const token = crypto.randomBytes(24).toString("hex");
    tokens.add(token);
    res.json({ token });
  });

  const auth = (req, res, next) =>
    tokens.has(req.headers.authorization) ? next() : res.status(401).json({ message: "Unauthorized" });

  app.get("/api/admin/data", auth, async (req, res) => {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    const reservations = await Reservation.find().sort({ date: 1, time: 1 }).lean();
    res.json({ orders, reservations });
  });

  app.patch("/api/admin/orders/:id", auth, async (req, res) => {
    const status = req.body?.status;
    if (!["Received", "Preparing", "Ready", "Delivered"].includes(status))
      return res.status(400).json({ message: "Invalid status" });
    await Order.findByIdAndUpdate(req.params.id, { status });
    res.json({ ok: true });
  });

  app.patch("/api/admin/reservations/:id", auth, async (req, res) => {
    const status = req.body?.status;
    if (!["Confirmed", "Cancelled"].includes(status))
      return res.status(400).json({ message: "Invalid status" });
    const r = await Reservation.findOneAndUpdate(
      { _id: req.params.id, status: { $ne: "Cancelled" } }, { status });
    if (!r) return res.status(409).json({ message: "Already cancelled" });
    if (status === "Cancelled")
      await Slot.updateOne({ _id: r.date + "_" + r.time }, { $inc: { reserved: -r.guests } });
    res.json({ ok: true });
  });
};
