#include "FileDataRepository.h"
#include <iostream>

// Constructor saves the path and immediately calls the loading function
FileDataRepository::FileDataRepository(const std::string& path) : filePath(path) {
    loadAllData();
}
//loads the data from the file if it exists 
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
//saves the new products to the file and our database we are using in the current run
void FileDataRepository::saveUserViews(int userId, const std::vector<int>& products) {
    if (products.empty()) return;

    std::vector<int> newProductsToSave; // Will hold only products we haven't seen before

    // Save to the local in-memory structure and filter out duplicates
    for (int productId : products) {
        // insert() returns a std::pair. 
        // result.second is 'true' if the element was actually inserted (meaning it is new).
        // result.second is 'false' if the element was already in the set.
        auto result = inMemoryData[userId].insert(productId);
        
        if (result.second == true) { 
            newProductsToSave.push_back(productId);
        }
    }

    // If all products were already in the set, 
    // there is nothing new to write.
    if (newProductsToSave.empty()) return;

    // save ONLY the new products to files for future executions
    std::ofstream file(filePath, std::ios::app);
    if (file.is_open()) {
        file << userId;
        for (int productId : newProductsToSave) {
            file << " " << productId;
        }
        file << "\n"; // New line at the end of the command 
        file.close();
    } 
}
// getter for our database
std::unordered_map<int, std::unordered_set<int>> FileDataRepository::getAllData() const {
    return inMemoryData;
}