#include "FileDataRepository.h"
#include <iostream>

// Constructor saves the path and immediately calls the loading function
FileDataRepository::FileDataRepository(const std::string& path) : filePath(path) {
    loadAllData();
}

void FileDataRepository::loadAllData() {
    std::ifstream file(filePath);
    
    // If the file cannot be opened (e.g., first run and it doesn't exist yet),
    // we simply finish the function and leave the map empty. This is perfectly valid.
    if (!file.is_open()) {
        return; 
    }

    std::string line;
    // Read the file line by line
    while (std::getline(file, line)) {
        std::istringstream iss(line);
        int userId;
        
        // Try to extract the first number in the line (the UserID)
        if (iss >> userId) {
            int productId;
            // While there are more numbers in the same line, extract them as ProductIDs
            while (iss >> productId) {
                inMemoryData[userId].insert(productId);
            }
        }
    }
    file.close();
}

void FileDataRepository::saveUserViews(int userId, const std::vector<int>& products) {
    if (products.empty()) return;

    // Save to the local in-memory structure
    for (int productId : products) {
        inMemoryData[userId].insert(productId);
    }

    // Save to files for future executions (Persistence)
    std::ofstream file(filePath, std::ios::app);
    if (file.is_open()) {
        file << userId;
        for (int productId : products) {
            file << " " << productId;
        }
        file << "\n"; // New line at the end of the command 
        file.close();
    } 
}

std::unordered_map<int, std::unordered_set<int>> FileDataRepository::getAllData() const {
    return inMemoryData;
}