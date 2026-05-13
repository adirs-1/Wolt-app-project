#include "DeleteCommand.h"
#include <stdexcept>
using namespace std;

DeleteCommand::DeleteCommand(IDataRepository& r) : repo(r) {}

string DeleteCommand::execute(const std::vector<std::string>& tokens) {
    // We use try-catch because stoi (which converts strings to integer) can throw error
    try{
        // Check if the syntax of DELETE command is valid
        if (tokens.size() < 3) {
            return "400 Bad Request\n";
        }
        // tokens[0] is the command string "DELETE", so the userId is at index 1
        int userId = stoi(tokens[1]);

        // Edge case: Syntax is valid BUT user does NOT exist - which means an error because we can't delete a non existan user
        if(!repo.isUserExists(userId)) {
            return "404 Not Found\n";
        }

        // Create array of products
        vector<int> products;
        // Add all products to the array and convert each one to integer
        for(size_t i = 2; i < tokens.size(); i++){
            products.push_back(stoi(tokens[i]));
        }

        // Delete the products
        bool success = repo.deleteProducts(userId, products);
        // Deletiong WASNT successful
        if(!success) {
            return "404 Not Found\n";
        }

        //return success message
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

string DeleteCommand::getHelpString() const {
    return "DELETE, arguments: [userid] [productid1] [productid2]...\n";
}