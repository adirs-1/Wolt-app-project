# Advanced-programming-Wolt-project - Part 3
A Jira project in advanced programming course - Collaborative Filtering Recommendation System.

## About the Application
This project is an interactive Command Line Interface (CLI) application based on TCP server-client communication. The server side is written in C++ and the client side in Python. It serves as a product recommendation engine based on user viewing history. By analyzing the viewing patterns of users, the system identifies individuals with similar tastes and recommends products accordingly using a Collaborative Filtering algorithm.

### Supported Commands
* **`POST [userid] [productid 1] [productid 2] ...`**
  Creates a new user profile and associates them with an initial list of viewed products. Returns `201 Created` upon success, or `404 Not Found` if the user already exists.
* **`PATCH [userid] [productid 1] [productid 2] ...`**
  Appends new product IDs to an existing user's viewing history. Returns `204 No Content` upon success, or `404 Not Found` if the user does not exist.
* **`GET [userid] [productid]`**
  Outputs up to 10 product recommendations for the given user based on the target product and the viewing history of similar users. Returns `200 Ok\n\n[list of IDs]\n` upon success, or `404 Not Found` if the user does not exist.
* **`DELETE [userid] [productid 1] [productid 2] ...`**
  Removes specific product IDs from an existing user's viewing history. Returns `204 No Content` upon success, or `404 Not Found` if the user or any specified product does not exist.
* **`HELP`**
  Displays the list of available commands and instructions.

*(Note: The server reads incoming network streams and expects lines to be clean. Trailing protocol delimiters like `\n` or `\r` are stripped by the server before processing).*

---
### Architecture, SOLID principals and question answers:
- Unfortunetly, The previous command managing system was too dependent and adding new commands and managing them was too complicated - as a result we designed a new system:
The system relies on
1. ICommandinterface : each kind of a command must implement it
2. class CommandManage is the big boss, it keeps a map of all the kinds of commands. Each command is mapped to its designated object. This class allows to add a new command to our collection AND to execute a command.

Classes for each command which implemet the interface (i.e class PostCommand)

That way when you want to add a new command the procces is:
1. Create a new command class with implementation of execute(....) and getHelpString()from ICommandinterface
2. Add the command to a CommandManage instance (in our case TcpServer class has a CommandManage field (called manager) so in the constructor we add for example: manager.addNewCommand("GET", std::make_unique<GetCommand>(repo, recSys)); )

- The fact that the output of the commands changed partly forced us to change the code (the refactoring mentioned above). However, for example in the recommendation algorithem we didn't touch at all.

- The fact that the input/ output comes from sockets and not from console forced us to introduce a robust `TcpServer` layer in C++ to encapsulate socket operations, bind/listen states, and client session streaming. A corresponding Python client manages the network connection on the frontend, processing user inputs and streaming structured bytes across the TCP socket. Moreover, shifting from a console-based application to a client-server architecture did not require modifying our core mathematical recommendation algorithm. It remained completely encapsulated and isolated from network interfaces.

## Docker Environment

This project includes a Dockerized environment to ensure consistent compilation, networking, and testing across different operating systems. It automatically sets up the C++ compilation toolchain (`g++`), handles a multi-language container stack, and compiles the Google Test (`gtest`) framework.

### Prerequisites
* [Docker](https://www.docker.com/) installed and running on your machine.

## Building and Running the Application - using Docker Compose

This project supports two execution modes: the full application stack (C++ TCP server + Node.js web server), and an automated Unit Testing suite. All commands run in a **single terminal** from the project root directory.

### 1. Full Application Stack (C++ Server + Node.js Web Server):

#### First Time Execution / Recompilation:
```bash
docker compose up --build -d
```
This builds and starts both the C++ TCP recommendation server (port `8080`) and the Node.js MVC web server (port `3000`) in the background. The terminal is free immediately. The web server is available at `http://localhost:3000`.

#### Subsequent Runs (No Recompilation):
```bash
docker compose up -d
```

#### Shutting Down:
```bash
docker compose down
```

#### Resetting the Database (Starting Fresh from Scratch):
To wipe out the saved C++ server history file and completely reset the data state, first stop the containers, then delete the file for your platform:

```bash
docker compose down
```

**Linux / macOS:**
```bash
rm -f data/user_views.txt
```

**Windows — PowerShell:**
```powershell
Remove-Item -Force data/user_views.txt
```

**Windows — Command Prompt (CMD):**
```cmd
del data\user_views.txt
```

---

### 2. Unit Testing Mode
To execute the comprehensive automated Google Test suite (running all 47 tests across our data, parsing, command, and algorithm layers), run this single command:
```bash
docker compose run tests
```

---

## Execution Example

Below is a demonstration of how the Part 2 network protocol processes incoming requests and structures state responses.

**Client Input Session:**
```text
POST 1 123
POST 1 124
PATCH 1 154
PATCH 1 155
POST 2 199 204 55
GET 1 199
```

**Server Output Responses:**
```text
201 Created

404 Not Found

204 No Content

204 No Content

201 Created

200 Ok

55 204
```

---

## Part 3: Node.js MVC Web Server

Exercise 3 adds a RESTful web server built with **Node.js + Express** in a strict **MVC architecture**. It exposes a JSON API for a Wolt-style food delivery application, backed by in-memory storage. It also connects to the C++ TCP server from Exercise 2 to record product views in the recommendation engine.

### Architecture

```
Request → Routes → Middleware → Controller → Model → Response
```

| Layer | Location | Role |
|---|---|---|
| Routes | `src/routes/` | Map HTTP method + URL to a controller function |
| Middleware | `src/middlewares/AuthMiddleware.js` | Validate the `x-user-id` header before protected routes |
| Controllers | `src/controllers/` | Handle request logic, call models, return HTTP responses |
| Models | `src/models/` | In-memory data store + CRUD operations per resource |
| Services | `src/services/TcpClientService.js` | TCP socket client — sends commands to the C++ server |

All data is **volatile** (in-memory arrays). Restarting the container resets all users, restaurants, products, and orders.

---

### API Endpoints

#### Users — `/api/users`
Handles registration and profile retrieval.
- `POST /api/users` — Register a new user. Required body fields: `name`, `email`, `password`, `phone`. Returns `201 Created`.
- `GET /api/users/:id` — Fetch a user's profile by ID. Returns `200 OK` with the user object, or `404` if not found.

#### Tokens — `/api/tokens`
Handles login (authentication).
- `POST /api/tokens` — Login with `email` + `password`. Returns `200 OK` with `{ id }` (the user's ID) on success, `401` on wrong password, or `404` if the user doesn't exist.
- Authenticated routes require the `x-user-id` header to be set to the user ID returned here.

#### Restaurants — `/api/restaurants`
Full CRUD for restaurants. No authentication required.
- `GET /api/restaurants` — List all restaurants.
- `POST /api/restaurants` — Create a new restaurant. Requires `name` in the body. Returns `201 Created` with a `Location` header.
- `GET /api/restaurants/:id` — Get a single restaurant by ID.
- `PATCH /api/restaurants/:id` — Update restaurant fields. Returns `204 No Content`.
- `DELETE /api/restaurants/:id` — Delete a restaurant and all its products (cascade). Returns `204 No Content`.

#### Products (Menu) — `/api/restaurants/:id/products`
Products are always scoped to their parent restaurant. A product from restaurant A cannot be accessed or modified via restaurant B's URL.
- `GET /api/restaurants/:id/products` — Get all products on the restaurant's menu.
- `POST /api/restaurants/:id/products` — Add a new product. Requires `name`. Returns `201 Created`.
- `GET /api/restaurants/:id/products/:pId` — Get a single product. If a user is logged in (`x-user-id` header present), this call also sends a `POST` command to the C++ TCP server to record the view in the recommendation engine.
- `PATCH /api/restaurants/:id/products/:pId` — Update product fields. Returns `204 No Content`.
- `DELETE /api/restaurants/:id/products/:pId` — Delete a product. Returns `204 No Content`.

#### Orders — `/api/orders`
All order routes require authentication (`x-user-id` header). Users can only see and modify their own orders.
- `POST /api/orders` — Create an order. Required body fields: `restaurantId` (must exist), `items` (non-empty array). Returns `201 Created`.
- `GET /api/orders` — Get all orders for the logged-in user.
- `GET /api/orders/:id` — Get a specific order (only if it belongs to the logged-in user).
- `PATCH /api/orders/:id` — Update an order. Returns `204 No Content`.
- `DELETE /api/orders/:id` — Delete an order. Returns `204 No Content`.

#### Search — `/api/search/:query`
- `GET /api/search/:query` — Case-insensitive search across all restaurants and products by `name` or `description`. Returns `{ restaurants: [...], products: [...] }`.

---

### C++ Recommendation Engine Integration
When an authenticated user views a product (`GET /api/restaurants/:id/products/:pId` with `x-user-id` header set), the Node.js server opens a TCP socket to the C++ server and sends a `POST <userId> <productId>` command. UUIDs are mapped to stable integers for C++ compatibility. If the C++ server is unreachable, the error is caught silently and the product details are still returned to the client normally.

---

### Application Screenshots

### 1. Shutting Down Containers
Gracefully stopping all running containers using `docker compose down`.

![Docker Compose Down](./data/docker%20compose%20down.png)

### 2. First Time Build — Part 1
Building all Docker images (`server`, `client`, `web`) for the first time using `docker compose up --build`.

![Docker Build Part 1](./data/docker%20compose%20up%20part1.png)

### 3. First Time Build — Part 2
All containers created and running successfully — C++ server, Python client, and Node.js web server.

![Docker Build Part 2](./data/docker%20compose%20up%20part2.png)

### 4. Web API Demo — Part 1
Registering a user, logging in, creating a restaurant (201 + Location header), and listing all restaurants.

![API Demo Part 1](./data/run1.png)

### 5. Web API Demo — Part 2
Adding a product (201 + Location header), searching by query, and viewing a product as an authenticated user (triggers C++ recommendation engine).

![API Demo Part 2](./data/run2.png)

### 6. Jira Project Board
Project management and task tracking demonstrating agile workflow throughout the assignment.

![Jira Board](./data/jira%20board.png)
