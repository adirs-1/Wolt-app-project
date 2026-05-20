#include "PatchCommand.h"
#include "CommandParser.h"
#include <stdexcept>
using namespace std;
/**
 * @brief Constructs a PatchCommand object.
 * * @param r Reference to the data repository used to verify user existence and save new views.
 */
PatchCommand::PatchCommand(IDataRepository& r) : repo(r) {}

/**
 * @brief Executes the PATCH command to add new products to an existing user's viewing history.
 * * Validates the input syntax and strictly checks that the user already exists in the system (unlike POST).
 * Expected output is "204 No Content" on success, "404 Not Found" if the user does not exist,
 * and "400 Bad Request" for invalid syntax.
 * * @param tokens A vector of strings containing the parsed command arguments (Command name, User ID, Product IDs).
 * @return std::string A formatted HTTP-like status response indicating the result of the operation.
 */
string PatchCommand::execute(const std::vector<std::string>& tokens) {
    // Check if the syntax of PATCH command is valid
    if (tokens.size() < 3) {
        return "400 Bad Request\n";
    }
    // tokens[0] is the command string "PATCH", so the userId is at index 1
    int userId = CommandParser::parseNumericToken(tokens[1]);
    if (userId == -1) {
        return "400 Bad Request\n";
    }

    // Edge case: Syntax is valid BUT user does NOT exists - which means an error
    if(!repo.isUserExists(userId)) {
        return "404 Not Found\n";
    }

    // Create array of products
    vector<int> products;
    // Add all products to the array and convert each one to integer
    for(size_t i = 2; i < tokens.size(); i++){
        int product = CommandParser::parseNumericToken(tokens[i]);
        // Check if the product isn't valid
        if (product == -1) {
            return "400 Bad Request\n";
        }
        products.push_back(product);
    }
    // Pass the extracted numerical data to the repository
    repo.saveUserViews(userId, products);

    // return success message
    return "204 No Content\n";
}

/**
 * @brief Retrieves the specific help manual string for the PATCH command.
 * * @return std::string A formatted string describing the command and its expected arguments.
 */
string PatchCommand::getHelpString() const {
    return "PATCH, arguments: [userid] [productid1] [productid2] ...\n";
}