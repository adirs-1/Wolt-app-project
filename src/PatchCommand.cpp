#include "PatchCommand.h"
#include <stdexcept>
using namespace std;

PatchCommand::PatchCommand(IDataRepository& r) : repo(r) {}

string PatchCommand::execute(const std::vector<std::string>& tokens) {
    // We use try-catch because stoi (which converts strings to integer) can throw error
    try{
        // Check if the syntax of PATCH command is valid
        if (tokens.size() < 3) {
            return "400 Bad Request\n";
        }
        // tokens[0] is the command string "PATCH", so the userId is at index 1
        int userId = stoi(tokens[1]);

        // Edge case: Syntax is valid BUT user does NOT exists - which means an error
        if(!repo.isUserExists(userId)) {
            return "404 Not Found\n";
        }

        // Create array of products
        vector<int> products;
        // Add all products to the array and convert each one to integer
        for(size_t i = 2; i < tokens.size(); i++){
            products.push_back(stoi(tokens[i]));
        }
        // Pass the extracted numerical data to the repository
        repo.saveUserViews(userId, products);

        // return success message
        return "204 No Content\n";
    }
    catch(const invalid_argument& e) {
        // Handle cases where a token is not a valid number (e.g., "add 1 abc")
        return "400 Bad Request\n";
    }
    catch (const out_of_range& e) {
        // Handle cases where a number is too large to fit in an int type
        return "400 Bad Request\n";
    }
}

string PatchCommand::getHelpString() const {
    return "PATCH, arguments: [userid] [productid1] [productid2]...\n";
}