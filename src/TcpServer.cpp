#include <iostream>
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#include <TcpServer.h>
#include "CommandParser.h"
#include "CommandManage.h"
#include "PostCommand.h"
#include "PatchCommand.h"
#include "DeleteCommand.h"
#include "GetCommand.h"
#include "HelpCommand.h"

// Constructor
TcpServer::TcpServer(RecommendationSystem& rs,IDataRepository& r): recSys(rs), repo(r) {
    manager.addNewCommand("POST", std::make_unique<PostCommand>(repo));
    manager.addNewCommand("PATCH", std::make_unique<PatchCommand>(repo));
    manager.addNewCommand("DELETE", std::make_unique<DeleteCommand>(repo));
    manager.addNewCommand("GET", std::make_unique<GetCommand>(repo, recSys));
    manager.addNewCommand("HELP", std::make_unique<HelpCommand>(manager.getCommandsMap()));
}
std::string TcpServer::readFromClient(int clientSocket) {
    std::string message = ""; // The message to return
    char buffer[1]; // We read 1 byte each time

    // Read 1 byte until we read /n
    while (true) {
        // Read 1 byte
        ssize_t bytesReceived = recv(clientSocket, buffer, 1, 0); // 0 is a flag
        if (bytesReceived <= 0) {
            return ""; // User disconnected or error
        }
        // Check for /n

        if(buffer[0] == '\n') {
            break;
        }
        message += buffer[0];
    }
    return message;
}

void TcpServer::writeToClient(int clientSocket, const std::string& message) {
    std::string full_message = message + '\n';
    ssize_t sent = send(clientSocket,
                        full_message.c_str(),
                        full_message.size(),
                        0
                    );
    if(sent < 0){
        return;
    }
}

void TcpServer::handleClient(int clientSocket) {
    while(true) {
        // Read the message from the client
        std::string line = readFromClient(clientSocket);

        // Edge case: line is empty - client disconnected
        if ( line.empty()) {
            break;
        }
        // Parse the line into a string array
        std::vector<std::string> tokens = CommandParser::parseCommandLine(line);

        if (tokens.empty()) continue; // CHECK THIS LATER
        // Check if commands are valid
        // Call the selected command
        // receive response
        std::string response = manager.executeCommand(tokens);
        // Call writeToClient() to send the response info back to client
        writeToClient(clientSocket, response);
        // wait for next command from client
    }
    // Close the client's socket
    close(clientSocket);
}

void TcpServer::initiallizeServer(int server_port) {
    // 4. Create server's socket
    int sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock < 0) {
        perror("error creating socket");
        exit(1); // CHECK THIS LATER ACCORDING TO EXERCISE INSTRUCTIONS <----------------
    }
    // 5. Initiallize the struct: {IP version , Which Ip to recieve , port}
    struct sockaddr_in sin;
    memset(&sin, 0, sizeof(sin));
    sin.sin_family = AF_INET;
    sin.sin_addr.s_addr = INADDR_ANY;
    sin.sin_port = htons(server_port);

    // 6. We call bind with socket number, socket struct and it's size. We use :: because we want to call the global bind function
    // and we cast the strut because we have 'sockaddr_in*' and bind only recieves sockaddr*
    if (::bind(sock, (struct sockaddr *) &sin, sizeof(sin)) < 0) {
        perror("error binding socket");
        exit(1); // CHECK THIS LATER ACCORDING TO EXERCISE INSTRUCTIONS <----------------
    }

    // 7. Listen to clients
    if (listen(sock, 1) < 0) {
        perror("error listening to a socket");
        exit(1); // CHECK THIS LATER ACCORDING TO EXERCISE INSTRUCTIONS <----------------
    }
    // 8. while true:
    while(true) { 
        // 9. Accept process
        struct sockaddr_in client_sin; // Create client's struct
        unsigned int addr_len = sizeof(client_sin); // Calculate struct's length
        // Call accept with: (server's socket , client's struct , stuct's length ) and save client's socket number
        int client_sock = accept(sock,  (struct sockaddr *) &client_sin,  &addr_len);
        if (client_sock < 0) {
            perror("error accepting client"); // CHECK THIS LATER ACCORDING TO EXERCISE INSTRUCTIONS <----------------
            continue;
        }
        // 10. Handle the client (Read from client - process - write back to client)
        handleClient(client_sock);
    }
}