#include "GetCommand.h"
#include "CommandParser.h"
#include <stdexcept>
using namespace std;
/**
 * @brief Constructs a GetCommand object.
 * * @param r Reference to the data repository used to verify user existence.
 * @param rs Reference to the recommendation system used to calculate and retrieve recommendations.
 */
GetCommand::GetCommand(IDataRepository& r, const RecommendationSystem& rs) : repo(r), recSys(rs) {}

/**
 * @brief Executes the GET command to retrieve product recommendations for a specific user based on a target product.
 * * Validates the input syntax and checks if the user exists. If valid, it queries the recommendation system
 * and formats the result. Expected output is "200 Ok" followed by the recommended product IDs, 
 * "404 Not Found" if the user doesn't exist, and "400 Bad Request" for invalid syntax.
 * * @param tokens A vector of strings containing the parsed command arguments (Command name, User ID, Target Product ID).
 * @return std::string A formatted HTTP-like status response containing the recommendations or an error message.
 */
string GetCommand::execute(const std::vector<std::string>& tokens) {
    if (tokens.size() != 3) {
        return "400 Bad Request\n";
    }
    // tokens[0] is "GET", index 1 is userId, index 2 is target productId
    int userId = CommandParser::parseNumericToken(tokens[1]);
    int targetProductId = CommandParser::parseNumericToken(tokens[2]);
    if (userId == -1 || targetProductId == -1) {
        return "400 Bad Request\n";
    }

    // Edge case: If user doesn't exist in data base it is a logical error
    if(!repo.isUserExists(userId)) {
        return "404 Not Found\n";
    }
    
    std::string returnMessage = "200 Ok\n\n";

    // The Collaborative Filtering algorithm
    // Executing the algorithm
    vector<int> recommendations = recSys.recommend(userId, targetProductId);
    // Print the results exactly as an array of IDs separated by space
    for (size_t i = 0; i < recommendations.size(); ++i) {
        returnMessage += std::to_string(recommendations[i]);
        // Only print a space if it is NOT the last element
        if (i < recommendations.size() - 1) {
            returnMessage += " ";
        }
    }
    returnMessage += "\n";
    return returnMessage;
}

/**
 * @brief Retrieves the specific help manual string for the GET command.
 * * @return std::string A formatted string describing the command and its expected arguments.
 */
string GetCommand::getHelpString() const {
    return "GET, arguments: [userid] [productid]\n";
}