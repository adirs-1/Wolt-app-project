# Advanced-programming-Wolt-project - Part 2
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

This project supports two separate execution modes: an interactive CLI for the main application, and an automated Unit Testing suite.

### 1. interactive mode (Server + Client):
This setup requires two split terminal windows running inside the project's root directory.

#### First Time Execution / Recompilation:
* **Terminal 1 (Start and Build the Server):**
  ```bash
  docker-compose up -d --build server
  ```
* **Terminal 2 (Launch the Interactive Client):**
  ```bash
  docker-compose run client
  ```
---
#### Subsequent Runs (Resuming with Persisted Data):
The application data layer is bound via Docker volumes, meaning your `user_views.txt` data persists on your host machine even after containers are stopped.
* **Terminal 1 (Start the Existing Server):**
  ```bash
  docker-compose up -d server
  ```
* **Terminal 2 (Launch the Interactive Client):**
  ```bash
  docker-compose run client
  ```

#### Shutting Down:
To gracefully close active connection sockets and spin down network containers, run this in Terminal 1:
```bash
docker-compose down
```

#### Resetting the Database (Starting Fresh from Scratch):
To wipe out the saved history file and completely reset the database state:
```bash
docker-compose down
rm -f data/user_views.txt
```

---

### 2. Unit Testing Mode
To execute the comprehensive automated Google Test suite (running all 46 tests across our data, parsing, command, and algorithm layers), run this single command in one terminal:
```bash
docker-compose run tests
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

### Application Screenshots

### 1. First Time Docker Build
Demonstrating the initial setup and compilation of the C++ server environment.

![First Time Build - Part 1](./data/first_time_build1.png)
![](./data/first_time_build2.png)


### 2. Client-Server Interaction
   Interactive session showing TCP communication between the Python client and C++ server, processing recommendations.
   
   ![Client-Server Execution](./data/client_server_execution.png)


   ### 3. Subsequent Run (No Recompilation)
   Starting the server quickly from the existing image without needing to rebuild.
   
   ![Subsequent Run](./data/subsequent_run.png)


   ### 4. Database Reset
   Gracefully shutting down containers and wiping the persistent data volume to start fresh.
   
   ![Database Reset](./data/database_reset.png)

   
   ### 5. Automated Unit Tests
   Execution of the comprehensive Google Test suite, verifying command parsing, repository operations, and the recommendation logic.
   
   ![Unit Tests](./data/unit_tests1.png)

   ![Test resualts](./data/unit_tests2.png)
   

   ### 6. Jira Project Board
   Project management and task tracking demonstrating agile workflow throughout the assignment.
   
   ![Jira Board](./data/jira_board.png)