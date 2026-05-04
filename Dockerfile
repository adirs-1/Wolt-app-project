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

# Compile the project and tests 
# (Update this line if you decide to use a Makefile later, e.g., RUN make)
RUN g++ -std=c++17 $(find src -name "*.cpp" ! -name "main.cpp") tests/*.cpp -lgtest -lgtest_main -pthread -o run_tests
# Default command to run the unit tests
CMD ["./run_tests"]