# Advanced-programming-Wolt-project
A Jira project in advanced programming course - Collaborative Filtering Recommendation System.

## About the Application
This project is an interactive Command Line Interface (CLI) application written in C++. It serves as a product recommendation engine based on user viewing history. By analyzing the viewing patterns of users, the system identifies individuals with similar tastes and recommends products accordingly using a Collaborative Filtering algorithm.

### Supported Commands
The application runs continuously and accepts the following commands:
* **`add [userid] [productid 1] [productid 2] ...`**
  Associates a user with a list of products they have viewed. This command can be executed multiple times for the same user. The data is persistently saved to the local file system.
* **`recommend [userid] [productid]`**
  Outputs up to 10 product recommendations for the given user, based on the provided target product and the viewing history of similar users.
* **`help`**
  Displays the list of available commands.

*(Note: Any invalid command or malformed input will be silently ignored, and the system will wait for the next input).*

---

## Docker Environment

This project includes a Dockerized environment to ensure consistent compilation and testing across different operating systems. It automatically sets up the C++ compiler (`g++`) and compiles the Google Test (`gtest`) framework.

### Prerequisites
* [Docker](https://www.docker.com/) installed and running on your machine.

### Build Instructions
To build the Docker image, run the following command in the project's root directory. 
**(Run this command every time you make a code change or pull new changes from GitHub):**
```bash
docker build -t wolt-recommendation-engine .
```

---

## Running the Application

This project supports two separate execution modes: an interactive CLI for the main application, and an automated Unit Testing suite.

### 1. Interactive CLI Mode
To run the main application and interact with the recommendation engine, run the following command. The `-it` flag enables interactive terminal input, and the `-v` flag maps a local directory to the container, ensuring that your data files are saved persistently to your local machine and loaded correctly upon restart.

**For Linux / macOS / WSL:**
```bash
docker run -it --rm -v "$(pwd)/data:/app/data" wolt-recommendation-engine

### 2. Unit Testing Mode
To run the Google Test suite and verify the integrity of the parser, handlers, data layer, and recommendation algorithms, run:
```bash
docker run --rm wolt-recommendation-engine ./run_tests
```

---

## Execution Example

Below is a demonstration of how the system operates using the provided appendix data. 

**Input:**
```text
add 1 100 101 102 103
add 2 101 102 104 105 106
add 3 100 104 105 107 108
add 6 100 103 104 110 111 112 113
add 8 101 104 105 106 109 111 114
recommend 1 104
```

**Output:**
```text
105 106 111 110 112 113 107 108 109 114
```

### Application Screenshots
*(Add your screenshots here demonstrating the Jira board, project structure, or terminal execution as required by the assignment guidelines).*

![Execution Screenshot](./data/placeholder_image_name.png)