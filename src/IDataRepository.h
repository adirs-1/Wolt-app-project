#ifndef IDATA_REPOSITORY_H
#define IDATA_REPOSITORY_H

#include <vector>
#include <unordered_map>
#include <unordered_set>

class IDataRepository {
public:
    // --------------------- Ex 1 added functions ---------------------
    virtual ~IDataRepository() = default;
    //this func will save new input from the run to a chosen user
    virtual void saveUserViews(int userId, const std::vector<int>& products) = 0;
    //this map will help us organize the data so we can work with all ways of input(files,database and more)
    virtual std::unordered_map<int, std::unordered_set<int>> getAllData() const = 0;

    // --------------------- Ex 2 added functions ---------------------
    // simple check if item exists in the database
    virtual bool isUserExists(int userId) = 0;
    // delete selected products from a user in the database
    virtual bool deleteProducts(int userId, const std::vector<int>& products) = 0;

};

#endif