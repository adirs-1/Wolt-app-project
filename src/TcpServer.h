#pragma once
#include <string>
#include "RecommendationSystem.h"
#include "IDataRepository.h"
#include "CommandManage.h"

class TcpServer {
private:
    int serverSocket; 
    RecommendationSystem& recSys;
    IDataRepository& repo;
    CommandManage manager;
    
    std::string readFromClient(int clientSocket);
    void writeToClient(int clientSocket, const std::string& message);
    void handleClient(int clientSocket);

public:
    // Constructor
    TcpServer(RecommendationSystem& rs, IDataRepository& r);
    
    // Initiallize the server
    void initiallizeServer(int server_port); 
};