#ifndef FILE_DATA_REPOSITORY_H
#define FILE_DATA_REPOSITORY_H

#include "IDataRepository.h"
#include <string>
#include <vector>
#include <unordered_map>
#include <unordered_set>
#include <fstream>   
#include <sstream>   

class FileDataRepository : public IDataRepository {
private:
    std::string filePath;
    std::unordered_map<int, std::unordered_set<int>> inMemoryData;
    // Internal helper function to populate inMemoryData
    void loadAllData();
    void updateFile();

public:
    // Constructor receives the file path and immediately loads the data
    explicit FileDataRepository(const std::string& path);
    ~FileDataRepository() override = default;

    // Implementation of virtual functions
    void saveUserViews(int userId, const std::vector<int>& products) override;
    std::unordered_map<int, std::unordered_set<int>> getAllData() const override;
    // --------------------- Ex 2 added functions ---------------------
    bool isUserExists(int userId);
    bool deleteProducts(int userId, const std::vector<int>& products);
};

#endif