<p align="center">
  <img src="img/logo.svg" alt="Logo Jeddour's Table" width="180">
</p>

<h1 align="center">Jeddour's Table 🍽️</h1>

<p align="center">Site de restaurant : cuisines du monde, commande en ligne et réservation de tables.</p>

## 📖 Présentation

**Jeddour's Table** est une application web réalisée avec HTML, CSS, JavaScript et un serveur Node.js / Express. Le visiteur entre par une scène 3D, choisit un pays, compose son panier, commande ou réserve une table. L'interface est disponible en **français, anglais et arabe**.

## ✨ Fonctionnalités

### Accueil
- Écran d'ouverture animé puis table en 3D (Three.js)
- Choix de la langue et du pays avant d'entrer sur le site

### La carte
| Pays | Plats |
|---|---|
| 🇲🇦 Maroc | Tajine, Couscous, Pastilla, Harira, Tanjia marrakchia, Rfissa |
| 🇮🇹 Italie | Pizza, Lasagnes, Spaghetti, Tiramisu |
| 🇫🇷 France | Coq au vin, Ratatouille, Soupe à l'oignon, Crêpes |
| 🇨🇳 Chine | Canard laqué, Dim Sum, Nouilles sautées, Kung Pao |
| 🇯🇵 Japon | Sushi, Ramen, Tempura, Takoyaki |
| 🇹🇷 Turquie | Kebab, Pide, Lahmacun, Baklava |
| 🇮🇳 Inde | Curry, Biryani, Naan, Samosas |
| 🇲🇽 Mexique | Tacos, Burrito, Guacamole, Quesadilla |

- Variantes et histoire des plats
- Boissons typiques, boissons classiques et jus
- Badges des allergènes

### Commande
- Panier avec quantités et total
- Codes promo
- QR code de la commande
- Envoi par WhatsApp et enregistrement sur le serveur

| Code de test | Réduction |
|---|---|
| `YAHYA10` | -10 % |
| `BIENVENUE` | -15 % |
| `ANNIV` | -30 DH |

### Réservation et contact
- Réservation : nom, téléphone, date, heure, nombre de personnes, occasion
- Horaires (12h – 23h) et badge « Ouvert / Fermé »
- Carte Google Maps, appel et WhatsApp

### Extras
- 🎲 Roulette « Que manger ? »
- 🛂 Passeport culinaire (tampons enregistrés dans le navigateur)
- ⭐ Plat du jour à -15 % avec compte à rebours
- 💬 Avis clients avec note de 1 à 5 étoiles
- 📱 Affichage adapté aux téléphones

## 🛠️ Technologies

- **Front-end :** HTML5, CSS3, JavaScript
- **3D :** Three.js r128
- **QR code :** QRCode.js
- **Back-end :** Node.js, Express 5
- **Stockage :** fichiers JSON

## 🚀 Installation

Il faut [Node.js](https://nodejs.org) 18 ou plus récent.

```bash
git clone https://github.com/JEDDOUR37/restaurant.git
cd restaurant
npm install
node server.js
```

Puis ouvrir [http://localhost:3001](http://localhost:3001). Le port peut être changé avec la variable d'environnement `PORT`.

## 📁 Structure du projet

```
restaurant/
├── index.html          # Accueil : scène 3D, langue et pays
├── restaurant.html     # Site principal : carte, panier, réservation, contact
├── lang.js             # Traduction FR / EN / AR
├── extras.js           # Roulette, passeport, plat du jour, avis, mobile, API
├── server.js           # Serveur Express et API
├── json/
│   └── countries.json  # Pays, plats, prix et descriptions
├── data/               # Commandes, réservations et avis
├── img/                # Logo
└── photos/             # Images
```

## 🔌 API

| Méthode | Route | Rôle |
|---|---|---|
| GET | `/api/ping` | Vérifier que le serveur marche |
| GET / POST | `/api/commandes` | Lire / enregistrer les commandes |
| GET / POST | `/api/reservations` | Lire / enregistrer les réservations |
| GET / POST | `/api/avis` | Lire / publier les avis |

## ⚙️ Personnalisation

| À modifier | Fichier |
|---|---|
| Plats et prix | `json/countries.json` |
| Numéro WhatsApp (`WHATSAPP_NUMBER`) | `restaurant.html` |
| Adresse et horaires (`RESTO`) | `restaurant.html` |
| Codes promo (`PROMOS`) | `restaurant.html` |
| Traductions (`DICT`) | `lang.js` |

## 🔭 Améliorations prévues

- Protéger la lecture des commandes et des réservations par une authentification
- Ajouter un panneau d'administration
- Vérifier les prix et les réductions côté serveur
- Remplacer les fichiers JSON par une base de données

## 👤 Auteur

**Yahya Jeddour** · [GitHub](https://github.com/JEDDOUR37)
