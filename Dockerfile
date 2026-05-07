# Base environment for C++ development
FROM ubuntu:22.04

# Prevent interactive prompts during installation
ENV DEBIAN_FRONTEND=noninteractive

# Install essential tools and Google Test framework
RUN apt-get update && apt-get install -y \
    build-essential \
    cmake \
    libgtest-dev \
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

# 1. Compile the main interactive application (CLI)
RUN g++ -std=c++17 src/*.cpp -o my_app

# 2. Compile the unit tests (excluding main.cpp to avoid multiple main definitions)
RUN g++ -std=c++17 $(find src -name "*.cpp" ! -name "main.cpp") tests/*.cpp -lgtest -lgtest_main -pthread -o run_tests

# Default command to run the interactive CLI
CMD ["./my_app"]