#include "DeleteCommand.h"
#include "CommandParser.h"
#include <stdexcept>
using namespace std;
/**
 * @brief Constructs a DeleteCommand object.
 * * @param r Reference to the data repository used to verify user existence and delete products.
 */
DeleteCommand::DeleteCommand(IDataRepository& r) : repo(r) {}

/**
 * @brief Executes the DELETE command to remove specific products from a user's viewing history.
 * * Validates the syntax and ensures the user exists before attempting deletion. 
 * Expected output is "204 No Content" on success, "404 Not Found" if the user or products do not exist,
 * and "400 Bad Request" for invalid syntax.
 * * @param tokens A vector of strings containing the parsed command arguments (Command name, User ID, Product IDs).
 * @return std::string A formatted HTTP-like status response indicating the result of the operation.
 */
string DeleteCommand::execute(const std::vector<std::string>& tokens) {
    // Check if the syntax of DELETE command is valid
    if (tokens.size() < 3) {
        return "400 Bad Request\n";
    }
    // tokens[0] is the command string "DELETE", so the userId is at index 1
    int userId = CommandParser::parseNumericToken(tokens[1]);
    if (userId == -1) {
        return "400 Bad Request\n";
    }

    // Edge case: Syntax is valid BUT user does NOT exist - which means an error because we can't delete a non existan user
    if(!repo.isUserExists(userId)) {
        return "404 Not Found\n";
    }

    // Create array of products
    vector<int> products;
    // Used to detect duplicates
    unordered_set<int> seenProducts;

    // Add all products to the array and convert each one to integer
    for(size_t i = 2; i < tokens.size(); i++){
        int product = CommandParser::parseNumericToken(tokens[i]);
        // Edge case: check if the product isn't valid
        if (product == -1) {
            return "400 Bad Request\n";
        }
        // Edge case: check for Duplicate product (i.e: the command: "delete 1 100 100" isn't valid)
        if (seenProducts.count(product)) {
            return "404 Not Found\n";
        }

        // Mark as seen
        seenProducts.insert(product);

        // Add to vector
        products.push_back(product);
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

/**
 * @brief Retrieves the specific help manual string for the DELETE command.
 * * @return std::string A formatted string describing the command and its expected arguments.
 */
string DeleteCommand::getHelpString() const {
    return "DELETE, arguments: [userid] [productid1] [productid2] ...\n";
}