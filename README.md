# Wolt Clone — Advanced Programming Project (Part 5)

A full-stack food delivery app inspired by Wolt, built with **React Native (Expo)** for mobile and **Node.js/Express + MongoDB** for the backend.

---

## How to Run

### 1. Start the Backend + Database (Docker)

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/) to be running.

```bash
docker-compose up -d --build
```

This starts two containers: MongoDB on port `27017` and the API server on port `3001`.

### 2. Start the Mobile App

```bash
cd mobile
npm install
npx expo start -c
```

Press `a` to open in the Android emulator.

> For full setup instructions, screenshots, and physical device setup see [wiki/01-setup.md](wiki/01-setup.md).

---

## Team Workflow

The project was divided among three developers (Itay, Guy and Adir), each owning a distinct area:

| Developer | Area | Responsibilities |
|-----------|------|-----------------|
| **Adir** | Backend & Database | Built the entire Node.js/Express server, all API endpoints, MongoDB schemas with Mongoose, JWT authentication middleware, and the database seeder |
| **Itay (scrum master)** | Frontend Foundation | Created the React Native project skeleton, navigation structure, and implemented the full registration and login flow including input validation |
| **Guy** | Frontend Features | Built the home screen and all tabs (Discover, Search, Orders, Account), the user profile page, the global search, and the cart and order system |

---

### Task Management - our Jira board

*Our sprint board showing task distribution and progress tracking.*


![Jira Board Screenshot](data/jira_board1.png)


---

## Documentation (Wiki)

| Page | Description |
|------|-------------|
| [Environment Setup](wiki/01-setup.md) | Full setup instructions including Docker, emulator, and physical device |
| [Login & Registration](wiki/02-auth.md) | Authentication flows and input validation |
| [Restaurants, Dishes & Orders](wiki/03-crud.md) | Full CRUD operations across the mobile app |
