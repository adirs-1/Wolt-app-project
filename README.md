# Advanced-programming-Wolt-project
A Jira project in advanced programming course
## Docker Environment

This project includes a Dockerized environment to ensure consistent compilation and testing across different operating systems. It automatically sets up the C++ compiler (`g++`) and compiles the Google Test (`gtest`) framework.

### Prerequisites

* [Docker] installed on your machine.

### Build Instructions

To build the Docker image, run the following command in the project's root directory:
```bash
docker build -t wolt-recommendation-engine .
