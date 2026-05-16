#include <iostream>
#include <string>
#include <vector>
#include "CommandParser.h"
#include "IDataRepository.h"
#include "FileDataRepository.h"
#include "RecommendationSystem.h"
#include "TcpServer.h"
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>

using namespace std;
// Helper function defined in main.cpp (or a separate utils file)
// Returns the valid port, or -1 if invalid.
int parseAndValidatePort(int argc, char* argv[]) {
    // Check if there are too many arguments
    if (argc != 2) return -1;
    
    try {
        size_t pos;
        int port = std::stoi(argv[1], &pos);
        
        // Check if the entire string was parsed (blocks "80.5" or "80abc")
        if (pos < std::string(argv[1]).length()) return -1;
        
        // Check valid TCP port range
        if (port < 0 || port > 65535) return -1;
        
        return port;
    } catch (...) {
        return -1; // Catches invalid arguments or out-of-range numbers
    }
}
int main(int argc, char* argv[]) {
    // 1. Create the data repository BEFORE the loop
    FileDataRepository repo("data/user_views.txt");

    // 2. Create the recommendation system.
    // The constructor expects a pointer (*), so we use the Address-Of operator (&) 
    // to pass the physical memory address of the 'repo' object.
    RecommendationSystem recSystem(&repo);

    // 3. Extract server port number from the arguments to main
    //const int server_port = stoi(argv[1]); // Assuming port is always a valid number

    // Edge case: port isn't valid - a big number / negative / a number with a floating point / not a number / too many arguments to main
    // Solution: create a parseAndValidatePort(int argc, char* argv[]) that checks if port is valid.
    // Delete line 47 and do this:

    int server_port = parseAndValidatePort(argc, argv);
    if (server_port == -1) {
        return 1; // Silent exit due to invalid port, as per strict output rules
    }

    TcpServer server(recSystem,repo);
    server.initiallizeServer(server_port);
    return 0;
}