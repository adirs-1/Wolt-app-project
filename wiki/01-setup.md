# Environment Setup

This page explains how to run the full system — the backend API server, the database, and the mobile app.

---

## Prerequisites

| Tool | Purpose |
|------|---------|
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Runs the web server + MongoDB via docker-compose |
| [Node.js](https://nodejs.org) (v18+) | Run the Expo CLI for the mobile app |
| Android Studio + Emulator (SDK 34+) | Run the mobile app on an Android emulator |

---

## Step 1 — Clone the Repository

```bash
git clone https://github.com/oritay1/Advanced-programming-Wolt-project-part-5.git
cd Advanced-programming-Wolt-project-part-5
```

---

## Step 2 — Start the Backend + Database (Docker Compose)

> **This single command starts both MongoDB and the Node.js API server.**

```bash
docker-compose up -d --build
```

Docker will:
1. Pull the `mongo:7` image and start the MongoDB container on port `27017`
2. Build the Node.js web server image from `./web_server/Dockerfile`
3. Start the API server on port `3001`, connected to MongoDB

Expected output:
```
✔ Container wolt_mongodb      Started
✔ Container wolt_web_server   Started
```

To see server logs:
```bash
docker-compose logs web_server        # one-time snapshot
docker-compose logs -f web_server     # follow in real time
```

To stop the containers:
```bash
docker-compose down
```

To stop and delete all stored data:
```bash
docker-compose down -v
```

> The API is available at `http://localhost:3001/api/...`

---

## Step 3 — Install Mobile Dependencies

```bash
cd mobile
npm install
```

---

## Step 4 — Start the Mobile App

Open a **new terminal**, navigate to `mobile/` and run:

```bash
cd mobile
npx expo start -c
```

The `-c` flag clears the Metro bundler cache.

Once started:

| Key | Action |
|-----|--------|
| `a` | Open on Android emulator |
| `r` | Reload the app |
| `m` | Toggle the dev menu |

Press **`a`** to launch the app in the Android emulator.

> The mobile app connects to `http://10.0.2.2:3001` — the Android emulator's address for the host machine's port 3001 (where Docker exposes the server).

---

## Running on a Physical Android Device

1. Install **Expo Go (SDK 56)** from:
   `https://expo.dev/go?sdkVersion=56&platform=android&device=true`
   *(must use this link — the App Store version will not work)*

2. Make sure your phone and computer are on the **same Wi-Fi network**

3. Change `mobile/config.js` to use your computer's local IP:

```js
// mobile/config.js
export const BASE_URL = 'http://192.168.x.x:3001'; // your computer's local IP
```

4. Scan the QR code shown in the terminal with the Expo Go app

---

## Project Structure

```
Advanced-programming-Wolt-project-part-5/
├── docker-compose.yml     ← Starts MongoDB + web_server together
│
├── web_server/            ← Node.js/Express backend (port 3001)
│   ├── Dockerfile
│   ├── src/
│   │   ├── app.js           ← Server entry point
│   │   ├── routes/          ← API route definitions
│   │   ├── controllers/     ← Business logic
│   │   ├── models/          ← MongoDB schemas (Mongoose)
│   │   └── middlewares/     ← JWT auth middleware
│   └── package.json
│
├── mobile/                ← React Native Expo app (run locally, not in Docker)
│   ├── app/               ← Screens (file-based routing via expo-router)
│   ├── components/        ← Reusable UI components
│   ├── context/           ← Auth and Theme contexts
│   ├── styles/            ← Dynamic style files
│   └── config.js          ← API base URL config
│
└── wiki/                  ← This documentation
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

All protected endpoints require the header:
```
Authorization: Bearer <token>
```
