#include "FileDataRepository.h"
#include <iostream>

// ---------------------- Ex 1 functions ----------------------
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

    // Update the file with the changes we made in the map
    updateFile();
}
// getter for our database
std::unordered_map<int, std::unordered_set<int>> FileDataRepository::getAllData() const {
    return inMemoryData;
}

// ---------------------- Ex 2 added functions ----------------------
bool FileDataRepository::isUserExists(int userId) {
    if(inMemoryData.count(userId) > 0) {
        return true;
    }
    return false;
}
bool FileDataRepository::deleteProducts(int userId, const std::vector<int>& products) {
    // Edge case: user doesn't exist in data base
    if(!isUserExists(userId)) {
        return false;
    }
    // Edge case: no products to delete
    if(products.empty()) {
        return false;
    }
    // Edge case: One of the products that we wanted to delete doesn't actually exists in users' products
    for(int productId : products) {
        if (inMemoryData[userId].count(productId) == 0) {
            return false;
        }
    }
    // If User exists:
    for (int productId: products) {
        // We delete the product (erase function deals with the edge case were product doesn't exists - it doesnt nothing which is fine):
        inMemoryData[userId].erase(productId);
    }
    // Until now we only deleted the products from the Map, BUT
    // We need to make the changes on the file also:
    updateFile();
    return true;
}

void FileDataRepository::updateFile() {
    // Open file
    std::ofstream file(filePath);
    // Make sure file was opened succesfuly
    if (!file.is_open()) {
        return; 
    }
    for (const auto& userPair : inMemoryData) {
        int userId = userPair.first;
        const auto& products = userPair.second;

        // OPTION: filter users that have no products (no need to add them to file)
        // The task does not define to do that so no need for now.
        // if (products.empty()) {
        //     continue;
        // }

        // Write user Id 
        file << userId;

        // Write all of the user's products
        for (int productId : products) {
            file << " " << productId;
        }
        file << "\n";
    }
    file.close();
}