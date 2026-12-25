<p align="center">
  <img src="img/logo.svg" alt="Jeddour's Table logo" width="180">
</p>

<h1 align="center">Jeddour's Table 🍽️</h1>

<p align="center">World cuisines, online ordering and table reservations.</p>

## 📖 Overview

**Jeddour's Table** is a full-stack web application built with HTML, CSS, JavaScript, Node.js, Express and MongoDB. The visitor enters through a 3D scene, picks a country, fills a cart, orders or books a table. The interface is available in **French, English and Arabic**.

## ✨ Features

### Home and menu
- Animated opening and 3D table (Three.js)
- 8 cuisines: Morocco, Italy, France, China, Japan, Turkey, India, Mexico
- Dish variants and stories, drinks, allergen badges, famous chefs

### Ordering
- Cart with quantities and promo codes
- Order saved in the database, total computed on the server
- Order reference, QR code and WhatsApp message

### Reservations
- Name, phone, date, time, guests and occasion
- Capacity of 40 guests per time slot, no overbooking
- Past dates are rejected

### Administration
- Password-protected page (`/admin.html`)
- View orders and reservations
- Update order status, confirm or cancel reservations

### Extras
- Random dish roulette, culinary passport, dish of the day, client reviews
- Opening hours badge, Google Maps, phone and WhatsApp
- Mobile-friendly layout

## 🛠️ Technologies

- **Front end:** HTML5, CSS3, JavaScript, Three.js, QRCode.js
- **Back end:** Node.js, Express
- **Database:** MongoDB with Mongoose

## 🚀 Installation

Requires Node.js 20.19 or newer and MongoDB.

```bash
git clone https://github.com/JEDDOUR37/restaurant.git
cd restaurant
npm install
```

Create a `.env` file in the project root:

```
MONGODB_URI=mongodb://127.0.0.1:27017/restaurant
ADMIN_PASSWORD=choose_your_password
```

Start the server and open http://localhost:3001

```bash
node server.js
```

## 📁 Project structure

```
restaurant/
├── public/
│   ├── index.html        # 3D home page
│   ├── restaurant.html   # Menu, cart, reservation, contact
│   ├── admin.html        # Administration page
│   ├── resa.js           # Sends reservations to the server
│   ├── commande.js       # Sends orders to the server
│   ├── lang.js           # FR / EN / AR translations
│   └── extras.js         # Extra features
├── server.js             # Server and reservations API
├── orders.js             # Orders API
└── admin.js              # Administration API
```

## 🔌 API

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/reservations` | Book a table |
| POST | `/api/orders` | Create an order |
| POST | `/api/admin/login` | Administrator sign-in |
| GET | `/api/admin/data` | List orders and reservations |
| PATCH | `/api/admin/orders/:id` | Change order status |
| PATCH | `/api/admin/reservations/:id` | Confirm or cancel |

## ⚠️ Note

Orders and reservations need the Node.js server, so they are not saved on GitHub Pages.

## 🔭 Future work

- Edit dishes from the administration page
- Online payment and email confirmation
- Online hosting of the server

## 👤 Author

**Yahya Jeddour** · [GitHub](https://github.com/JEDDOUR37)
