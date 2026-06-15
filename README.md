# Advanced Programming Wolt Project - Part 4 (Full-Stack Application)
A comprehensive Full-Stack food delivery application (Wolt Clone) built for the Advanced Programming course. 

This phase (Part 4) introduces a complete **React.js Frontend**, seamlessly integrated with the **Node.js/Express REST API** (Part 3) and the **C++ TCP Recommendation Engine** (Part 2).

## 🏗️ Team Workflow & Development Process
To successfully manage the complexity of a microservices architecture, our team followed an agile-oriented workflow:
1. **Task Management (Jira):** We divided the project into specific Epics (*User Authentication & Security*, *Core Architecture, Routing & UI Layout*, *Restaurants, Discovery & Ordering*, and *DevOps & Project Delivery*). Each feature was broken down into manageable tasks and tracked on our Jira board.
2. **Version Control (Git & GitHub):** We utilized specific feature and fix branches (e.g., `feature/Epic-1-register`, `feature/restaurant-browsing`, and `fix/bug-fixes-restaurants`). Code was merged into the main branch only after ensuring it didn't break existing API contracts.
3. **API-First Approach:** Before building the React components, we agreed on the JSON structures the Node.js server would return. This allowed the Frontend and Backend to be developed in parallel.
4. **Integration & Containerization:** We used Docker Compose to orchestrate all three layers simultaneously, ensuring the environment is identical across all developers' machines.

## 📐 System Architecture

The application is built using a Microservices Architecture:

```text
[ React.js Frontend ]  <-- HTTP/REST (JSON) -->  [ Node.js/Express API ]  <-- TCP Socket -->  [ C++ Rec Engine ]
     (Port 3000)                                      (Port 8000)                                (Port 8080)
```

| Layer | Location | Role |
|---|---|---|
| **Frontend** | `frontend/src/` | Client-side UI, routing (`react-router-dom`), state management, JWT storage, distance calculation. |
| **Routes** | `web_server/src/routes/` | Map HTTP method + URL to a controller function. |
| **Middleware** | `web_server/src/middlewares/` | Validate the `Authorization: Bearer <token>` header before protected routes. |
| **Controllers** | `web_server/src/controllers/` | Handle request logic, call models, update C++ server via TCP, return HTTP responses. |
| **Models** | `web_server/src/models/` | In-memory data store + CRUD operations per resource (Users, Restaurants, Products, Orders). |
| **Services** | `web_server/src/services/` | `TcpClientService.js` — translates UUIDs to stable integers and manages TCP communication with the C++ server. |

All data in the Node.js server is **volatile** (in-memory arrays). Restarting the container resets all users, restaurants, products, and orders. The C++ server persists data in `data/user_views.txt`.

---

## ✨ Key Features (Frontend & Full-Stack)
* **JWT Authentication & Security:** Secure registration and login. Protected routes (Profile, Order History) automatically redirect unauthenticated users.
* **Role-Based Access Control (RBAC):**
  * *Regular Users:* Browse, search, manage cart, and place orders.
  * *Restaurant Owners:* Full CRUD capabilities via intuitive modals and Floating Action Buttons (FAB) to manage restaurants and menu items dynamically.
* **Geolocation & Distance Sorting:** Dynamically calculates the exact distance (in km) between the user and restaurants using the *Haversine formula*, prioritizing "Near You" options.
* **Global Search Engine:** A dedicated search page allowing users to find specific restaurants or individual dishes by name or description instantly.
* **Smart Cart & Checkout:** Real-time cart updates, total calculation, and dynamic injection of the user's saved delivery coordinates.
* **Order History & Profile Management:** Users can view or remove past orders, update personal details, change passwords, and update their saved geolocation.
* **Image Uploads (Base64):** Built-in file processing with size and type validation for user avatars, restaurant covers, and product pictures.
* **Dark/Light Mode & Responsive UI:** A CSS-variable-based theme toggler that changes the app's aesthetic instantly, paired with a fully mobile-responsive Grid layout.
* **C++ Recommendation Engine Integration:** Viewing a product while logged in seamlessly triggers a background TCP request to the C++ Collaborative Filtering server to update user viewing matrices without interrupting the UI.
---

## 🔌 API Endpoints & C++ Integration

### Users — `/api/users`
- `POST /api/users` — Register a new user with `name`, `email`, `password`, `phone`, `image`, `lat`, `lng`, and `role`. Returns a signed JWT token.
- `GET /api/users/:id` — Fetch user profile (excluding password).
- `PATCH /api/users/:id` — Update profile details or location coordinates.

### Restaurants & Products (Menu)
- `GET /api/restaurants` — List all restaurants (sorted by proximity if user location is available).
- `GET /api/restaurants/:id/products/:pId` — View product details. If authenticated, triggers a background TCP request to the C++ server (`POST` for the first view ever, `PATCH` for subsequent views).

### Orders — `/api/orders`
- `POST /api/orders` — Create an order with items, total, and delivery coordinates. Requires authentication.

---

## 📊 Data Models

### User
| Field | Type | Notes |
|---|---|---|
| `id` | string (UUID) | Auto-generated |
| `name`* | string | Display name |
| `email`* | string | Unique login credential |
| `password`* | string | Encrypted/hidden (Never returned) |
| `phone`* | string | Contact number |
| `lat`* / `lng`* | number | Geolocation coordinates |
| `role`* | string | `regular` or `owner` |

### Restaurant
| Field | Type | Notes |
|---|---|---|
| `id` | string (UUID) | Auto-generated |
| `name`* | string | Restaurant name |
| `description` | string | Used in search keywords |
| `lat` / `lng` | number | Location for distance mapping |
| `promoted` | boolean | Highlights the restaurant in a dedicated carousel |

---

## 🚀 How to Build and Run the Application

### 1. Prerequisites
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
* Ensure ports `3000`, `8000`, and `8080` are free on your machine.

### 2. Build and Start the System
Open a terminal in the root directory of the project and run:
```bash
docker compose up --build -d
```
*This command compiles the C++ server, installs Node.js/React dependencies, and launches all containers in the background.*

### 3. Accessing the Application
* **Frontend Web App UI:** Open your browser and go to `http://localhost:3000`
* **Backend REST API:** Available at `http://localhost:8000`

### 4. Shutting Down
To gracefully stop the application and clean up containers, run:
```bash
docker compose down
```

---

## 📸 Application Screenshots

### 1. The Development Workflow (Jira)
![Jira Workflow](./data/jira_board (2).png)

### 2. System Startup (Docker Compose)
![Docker Build](./data/docker_build1.png)
![Docker Build](./data/docker_build2.png)

### 3. Registration & Authentication Workflow (must fill all fields correctly!)
![Register Screen](./data/register_screen1.png)
![Register Screen](./data/register_screen2.png)

### 4. Home Page & Distance-Based Sorting
![Home Page](./data/home_page.png)
![Home Page](./data/home_page_promoted.png)

### 5. Dark Mode Toggle
![Dark Mode](./data/dark_mode.png)

### 6. Restaurant Menu & Order History
![Menu](./data/menu_cart.png)
![Cart](./data/menu_cart2.png)

### 7. Restaurant Owner Dashboard (CRUD Operations enabled when logged in as resturant owner)
![Owner CRUD](./data/owner_crud.png)

### 8. Global Search Results (Restaurants & Dishes)
![Search Page](./data/search_results.png)