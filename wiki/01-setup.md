# Environment Setup

This page explains how to run the full system — the backend API server and the mobile app.

---

## Prerequisites

Make sure the following are installed on your machine:

| Tool | Purpose |
|------|---------|
| [Node.js](https://nodejs.org) (v18+) | Run the backend server and Expo CLI |
| [MongoDB](https://www.mongodb.com) | Database (must be running locally) |
| [Expo Go](https://expo.dev/go) (SDK 56) | Run the mobile app on a physical device |
| Android Studio + Emulator | Run the mobile app on an Android emulator |

---

## Step 1 — Clone the Repository

```bash
git clone https://github.com/oritay1/Advanced-programming-Wolt-project-part-5.git

cd Advanced-programming-Wolt-project-part-5
```

---

## Step 2 — Install Dependencies

```bash
# Backend
cd web_server
npm install

# Mobile
cd ../mobile
npm install
```

---

## Step 3 — Start MongoDB

Make sure MongoDB is running locally on port `27017`. The server connects to:

```
mongodb://localhost:27017/woltDB
```

The database and collections are created automatically on first run.

---

## Step 4 — Start the Backend Server

Open **Terminal 1**, navigate to `web_server/` and run:

```bash
cd web_server
npm start
```

The API server starts on **port 3001**.

You should see output like:
```
> wolt-web-server@1.0.0 start
> node src/app.js

◇ injected env (1) from .env // tip: ⌘ suppress logs { quiet: true }
◇ injected env (0) from .env // tip: ◈ secrets for agents [www.dotenvx.com]
Connected to MongoDB via Mongoose
✅ Admin user created successfully (admin@wolt.com).
✅ Successfully seeded ${seedRestaurants.length} restaurants and ${totalProductsSeeded} products.
```

> All API endpoints are available at `http://localhost:3001/api/...`

---

## Step 5 — Start the Mobile App

Open **Terminal 2**, navigate to `mobile/` and run:

```bash
cd mobile
npx expo start -c
```

The `-c` flag clears the Metro bundler cache for a clean start.

Once started, a QR code appears in the terminal along with these options:

| Key | Action |
|-----|--------|
| `a` | Open on Android emulator |
| `i` | Open on iOS simulator |
| `r` | Reload the app |
| `m` | Toggle the dev menu |

Press **`a`** to launch the app in the Android emulator.

---

## Running on a Physical Android Device

1. Install **Expo Go (SDK 56)** on your Android phone from: https://expo.dev/go?sdkVersion=56&platform=android&device=true (IMPORTANT: must download from this link and not from app store! downloading from app store wont work..)
2. Make sure your phone and computer are on the **same Wi-Fi network**
3. Change `mobile/config.js` to use your computer's local IP address:

```js
// mobile/config.js
export const BASE_URL = 'http://192.168.x.x:3001'; // your computer's local IP
```

4. Scan the QR code from the terminal using the Expo Go app

---

## Project Structure

```
Advanced-programming-Wolt-project-part-5/
├── web_server/        ← Node.js/Express backend (port 3001)
│   ├── src/
│   │   ├── app.js           ← Server entry point
│   │   ├── routes/          ← API route definitions
│   │   ├── controllers/     ← Business logic
│   │   ├── models/          ← MongoDB schemas
│   │   └── middlewares/     ← JWT auth middleware
│   └── package.json
│
├── mobile/            ← React Native Expo app
│   ├── app/           ← Screens (file-based routing)
│   ├── components/    ← Reusable UI components
│   ├── context/       ← Auth and Theme contexts
│   ├── styles/        ← Style files
│   └── config.js      ← API base URL config
│
└── wiki/              ← This documentation
```

---

## API Overview

| Resource | Base Path |
|----------|-----------|
| Users | `POST /api/users`, `GET/PATCH /api/users/:id` |
| Auth | `POST /api/tokens` |
| Restaurants | `GET/POST /api/restaurants`, `GET/PATCH/DELETE /api/restaurants/:id` |
| Products | `GET/POST /api/restaurants/:id/products`, `PATCH/DELETE .../products/:pId` |
| Orders | `GET/POST/DELETE /api/orders` |
| Search | `GET /api/search/:query` |

Protected endpoints require the `Authorization: Bearer <token>` header.
