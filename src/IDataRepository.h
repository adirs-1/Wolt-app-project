#ifndef IDATA_REPOSITORY_H
#define IDATA_REPOSITORY_H

#include <vector>
#include <unordered_map>
#include <unordered_set>

class IDataRepository {
public:
    virtual ~IDataRepository() = default;
    //this func will save new input from the run to a chosen user
    virtual void saveUserViews(int userId, const std::vector<int>& products) = 0;
    //this map will help us organize the data so we can work with all ways of input(files,database and more)
    virtual std::unordered_map<int, std::unordered_set<int>> getAllData() const = 0;
};

#endif