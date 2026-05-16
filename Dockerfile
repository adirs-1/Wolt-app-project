# Base environment for C++ and Python development
FROM ubuntu:22.04

# Prevent interactive prompts during installation
ENV DEBIAN_FRONTEND=noninteractive

# Install essential tools, Google Test framework, and Python 3 for the client
RUN apt-get update && apt-get install -y \
    build-essential \
    cmake \
    libgtest-dev \
    python3 \
    && rm -rf /var/lib/apt/lists/*

# Compile Google Test static libraries
RUN cd /usr/src/gtest && \
    cmake CMakeLists.txt && \
    make && \
    cp lib/*.a /usr/lib

# Set working directory inside the container
WORKDIR /app

# Copy project files from host to container
COPY . .

# 1. Compile the C++ TCP Server
RUN g++ -std=c++17 src/*.cpp -o server_app

# 2. Compile the unit tests (excluding main.cpp to avoid multiple main definitions)
RUN g++ -std=c++17 $(find src -name "*.cpp" ! -name "main.cpp") tests/*.cpp -lgtest -lgtest_main -pthread -o run_tests

# Default command to run the server on a default port (e.g., 8080)
# This can be overridden when running the container.
CMD ["./server_app", "8080"]