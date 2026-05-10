#include <iostream>
#include <string>
#include <vector>
#include "CommandParser.h"
#include "IDataRepository.h"
#include "FileDataRepository.h"
#include "RecommendationSystem.h"
#include "CommandHandlers.h"
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <TcpServer.h>

using namespace std;

int main(int argc, char* argv[]) {
    // 1. Create the data repository BEFORE the loop
    FileDataRepository repo("data/user_views.txt");

    // 2. Create the recommendation system.
    // The constructor expects a pointer (*), so we use the Address-Of operator (&) 
    // to pass the physical memory address of the 'repo' object.
    RecommendationSystem recSystem(&repo);

    // 3. Extract server port number from the arguments to main
    const int server_port = stoi(argv[1]);

    TcpServer server(recSystem,repo);
    server.initiallizeServer(server_port);
    return 0;
}