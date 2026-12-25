require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((err) => console.log("Erreur MongoDB:", err.message));
  const Slot = mongoose.model("Slot", new mongoose.Schema({
  _id: String, // date_heure
  reserved: { type: Number, default: 0 }
}));

const Reservation = mongoose.model("Reservation", new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  guests: { type: Number, required: true },
  occasion: String,
  status: { type: String, default: "Pending" }
}, { timestamps: true }));

const CAPACITY = 40; // nombre de places par heure

app.post("/api/reservations", async (req, res) => {
  const { name, phone, date, time, occasion } = req.body || {};
  const guests = Number(req.body?.guests);
  const when = new Date(`${date}T${time}`);

  if (!name || !phone || !(when > new Date()) ||
      !Number.isInteger(guests) || guests < 1 || guests > 12) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const id = `${date}_${time}`;
  let added = false;
  try {
    await Slot.updateOne({ _id: id }, { $setOnInsert: { reserved: 0 } }, { upsert: true });

    const slot = await Slot.findOneAndUpdate(
      { _id: id, reserved: { $lte: CAPACITY - guests } },
      { $inc: { reserved: guests } },
      { returnDocument: "after" }
    );
    if (!slot) return res.status(409).json({ message: "Fully booked at this time" });
    added = true;

    const reservation = await Reservation.create({ name, phone, date, time, guests, occasion });
    res.status(201).json({ reservation });
  } catch (err) {
    if (added) await Slot.updateOne({ _id: id }, { $inc: { reserved: -guests } });
    console.log(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Serveur khddam" });
});

require("./orders")(app); app.use(express.static(path.join(__dirname, "public")));

require("./admin")(app); app.listen(3001, () => console.log("http://localhost:3001"));