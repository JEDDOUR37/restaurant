const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001

app.use(express.json());
app.use(["/data", "/server.js", "/package.json", "/package-lock.json", "/node_modules"], (req, res) => res.status(404).end());
app.use(express.static(__dirname));

app.get("/api/ping", (req, res) => {
  res.json({ ok: true, message: "Le serveur marche" });
});
const fs = require("fs");
const DB = path.join(__dirname, "data", "commandes.json");
fs.mkdirSync(path.dirname(DB), { recursive: true });
if (!fs.existsSync(DB)) fs.writeFileSync(DB, "[]");
const lire = () => JSON.parse(fs.readFileSync(DB, "utf8"));

app.post("/api/commandes", (req, res) => {
  const { nom, tel, adresse, articles, total, promo } = req.body;
  if (!nom || !tel || !adresse || !Array.isArray(articles) || !articles.length) {
    return res.status(400).json({ ok: false, erreur: "Données incomplètes" });
  }
  const commande = {
    id: Date.now().toString().slice(-6),
    date: new Date().toISOString(),
    nom: String(nom).slice(0, 60),
    tel: String(tel).slice(0, 30),
    adresse: String(adresse).slice(0, 200),
    articles: articles.map((a) => ({ nom: String(a.nom).slice(0, 80), prix: Number(a.prix), qte: Number(a.qte) })),
    total: Number(total),
    promo: String(promo || "").slice(0, 20),
    statut: "nouvelle"
  };
  const liste = lire();
  liste.push(commande);
  fs.writeFileSync(DB, JSON.stringify(liste, null, 2));
  res.json({ ok: true, id: commande.id });
});

app.get("/api/commandes", (req, res) => res.json(lire()));

const DB_RESA = path.join(__dirname, "data", "reservations.json");
if (!fs.existsSync(DB_RESA)) fs.writeFileSync(DB_RESA, "[]");
const lireResa = () => JSON.parse(fs.readFileSync(DB_RESA, "utf8"));

app.post("/api/reservations", (req, res) => {
  const { nom, tel, date, heure, personnes, occasion } = req.body;
  if (!nom || !tel || !date || !heure) {
    return res.status(400).json({ ok: false, erreur: "Données incomplètes" });
  }
  const resa = {
    id: Date.now().toString().slice(-6),
    creeLe: new Date().toISOString(),
    nom: String(nom).slice(0, 60),
    tel: String(tel).slice(0, 30),
    date: String(date).slice(0, 10),
    heure: String(heure).slice(0, 5),
    personnes: String(personnes || "").slice(0, 20),
    occasion: String(occasion || "").slice(0, 30),
    statut: "en attente"
  };
  const liste = lireResa();
  liste.push(resa);
  fs.writeFileSync(DB_RESA, JSON.stringify(liste, null, 2));
  res.json({ ok: true, id: resa.id });
});

app.get("/api/reservations", (req, res) => res.json(lireResa()));

const DB_AVIS = path.join(__dirname, "data", "avis.json");
if (!fs.existsSync(DB_AVIS)) fs.writeFileSync(DB_AVIS, "[]");
const lireAvis = () => JSON.parse(fs.readFileSync(DB_AVIS, "utf8"));

app.get("/api/avis", (req, res) => res.json(lireAvis()));

app.post("/api/avis", (req, res) => {
  const { nom, texte, note } = req.body;
  const n = Number(note);
  if (!nom || !texte || !Number.isInteger(n) || n < 1 || n > 5) {
    return res.status(400).json({ ok: false, erreur: "Avis invalide" });
  }
  const avis = {
    id: Date.now().toString().slice(-6),
    date: new Date().toISOString(),
    nom: String(nom).slice(0, 30),
    texte: String(texte).slice(0, 300),
    note: n
  };
  const liste = lireAvis();
  liste.push(avis);
  fs.writeFileSync(DB_AVIS, JSON.stringify(liste, null, 2));
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log("Serveur sur http://localhost:" + PORT);
});