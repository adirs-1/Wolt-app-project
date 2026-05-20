#include <iostream>
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#include "TcpServer.h"
#include "CommandParser.h"
#include "CommandManage.h"
#include "PostCommand.h"
#include "PatchCommand.h"
#include "DeleteCommand.h"
#include "GetCommand.h"
#include "HelpCommand.h"

/**
 * @brief Constructs a TcpServer object and registers all available system commands.
 * * Initializes the server with references to the business logic and data access layers.
 * It pre-registers the POST, PATCH, DELETE, GET, and HELP commands into the internal 
 * CommandManage instance to facilitate clean request routing.
 * * @param rs Reference to the RecommendationSystem engine used for calculating collaborative filtering.
 * @param r Reference to the IDataRepository instance handling the storage operations.
 */
TcpServer::TcpServer(RecommendationSystem& rs,IDataRepository& r): recSys(rs), repo(r) {
    manager.addNewCommand("POST", std::make_unique<PostCommand>(repo));
    manager.addNewCommand("PATCH", std::make_unique<PatchCommand>(repo));
    manager.addNewCommand("DELETE", std::make_unique<DeleteCommand>(repo));
    manager.addNewCommand("GET", std::make_unique<GetCommand>(repo, recSys));
    manager.addNewCommand("HELP", std::make_unique<HelpCommand>(manager.getCommandsMap()));
}

/**
 * @brief Reads a raw message string from a client socket byte-by-byte until a newline delimiter.
 * * Accumulates data from the network stream one character at a time. The loop safely breaks 
 * when an explicit '\n' character is encountered. If a network error occurs or the client 
 * closes the connection prematurely, it returns an empty string.
 * * @param clientSocket The file descriptor representing the active client connection socket.
 * @return std::string The assembled line string (excluding the trailing '\n'), or an empty string on error/disconnection.
 */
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

/**
 * @brief Transmits a formatted response message back to the connected client socket.
 * * Writes the character buffer of the response string directly over the socket descriptor 
 * using network primitive functions, gracefully returning if the operation fails.
 * * @param clientSocket The file descriptor representing the active client connection socket.
 * @param message The constant string containing the server response to be transmitted.
 */
void TcpServer::writeToClient(int clientSocket, const std::string& message) {
    //std::string full_message = message + '\n';
    ssize_t sent = send(clientSocket, message.c_str(), message.size(), 0 );
    if(sent < 0){
        return;
    }
}

/**
 * @brief Orchestrates the request-response lifecycle for a single connected client.
 * * Enters a continuous processing loop that reads incoming protocol streams from the client,
 * trims trailing carriage returns or newline characters, splits the line into structural tokens, 
 * passes them to the command manager for execution, and returns the result. Closes the socket 
 * cleanly upon client disconnection.
 * * @param clientSocket The file descriptor representing the accepted client connection socket.
 */
void TcpServer::handleClient(int clientSocket) {
    while(true) {
        // Read the message from the client
        std::string line = readFromClient(clientSocket);

        // Edge case: line is empty - client disconnected
        if ( line.empty()) {
            break;
        }
        // Strip protocol delimiters (\n or \r) from the end of the network line before parsing
        while (!line.empty() && (line.back() == '\n' || line.back() == '\r')) {
            line.pop_back();
        }
        // Parse the line into a string array
        std::vector<std::string> tokens = CommandParser::parseCommandLine(line);

        if (tokens.empty()) {
            writeToClient(clientSocket, "400 Bad Request\n");
            continue;
        }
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

/**
 * @brief Configures the server socket, binds it to a port, and enters the sequential acceptance loop.
 * * Allocates a streaming TCP internet socket, configures network binding structures to accept connections 
 * from any interface, hooks onto the designated port, and listens. Once ready, it enters an infinite 
 * server loop that accepts incoming client requests and processes them one at a time.
 * * @param server_port The designated application port number on which the server listens.
 */
void TcpServer::initiallizeServer(int server_port) {
    // 4. Create server's socket
    int sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock < 0) {
        // perror("error creating socket");
        exit(1); // silent exit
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
        // perror("error binding socket");
        exit(1); // silent exit
    }

    // 7. Listen to clients
    if (listen(sock, 1) < 0) {
        // perror("error listening to a socket");
        exit(1); // silent exit
    }
    // 8. while true:
    while(true) { 
        // 9. Accept process
        struct sockaddr_in client_sin; // Create client's struct
        unsigned int addr_len = sizeof(client_sin); // Calculate struct's length
        // Call accept with: (server's socket , client's struct , stuct's length ) and save client's socket number
        int client_sock = accept(sock,  (struct sockaddr *) &client_sin,  &addr_len);
        if (client_sock < 0) {
            // perror("error accepting client");
            continue; // silently resume for next client
        }
        // 10. Handle the client (Read from client - process - write back to client)
        handleClient(client_sock);
    }
}