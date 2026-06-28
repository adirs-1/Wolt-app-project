# Wolt Clone — Project Documentation

A full-stack food delivery application built with **React Native (Expo)** for mobile and **Node.js/Express + MongoDB** for the backend.

---

## Table of Contents

| Page | Description |
|------|-------------|
| [Environment Setup](01-setup.md) | How to start the backend server and the mobile app |
| [Login & Registration](02-auth.md) | Authentication flows with validation |
| [Restaurants, Dishes & Orders](03-crud.md) | Full CRUD operations across mobile |

---

## Team Workflow

The project was divided among three developers (Itay, Guy and Adir), each owning a distinct area:

| Developer | Area | Responsibilities |
|-----------|------|-----------------|
| **Adir** | Backend & Database | Built the entire Node.js/Express server, all API endpoints, MongoDB schemas with Mongoose, JWT authentication middleware, and the database seeder |
| **Itay (scrum master)** | Frontend Foundation | Created the React Native project skeleton, navigation structure, and implemented the full registration and login flow including input validation |
| **Guy** | Frontend Features | Built the home screen and all tabs (Discover, Search, Orders, Account), the user profile page, the global search, and the cart and order system |

This separation allowed backend and frontend work to proceed in parallel from the start, with integration happening at clearly defined API contracts.

---

## System Architecture

```
┌─────────────────────────┐        ┌──────────────────────────┐
│   React Native Mobile   │ ──────▶│   Node.js/Express API    │
│      (Expo Router)      │        │        port 3001         │
└─────────────────────────┘        └──────────┬───────────────┘
                                              │
                                   ┌──────────▼───────────────┐
                                   │        MongoDB           │
                                   │   woltDB — port 27017    │
                                   └──────────────────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile App | React Native, Expo Router, AsyncStorage |
| Backend API | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (JSON Web Tokens, 24h expiry) |
| Images | Base64 encoding stored in MongoDB |
| Geolocation | Haversine formula for distance calculation |
