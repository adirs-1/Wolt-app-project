#include "GetCommand.h"
#include <stdexcept>
using namespace std;

GetCommand::GetCommand(IDataRepository& r, const RecommendationSystem& rs) : repo(r), recSys(rs) {}

string GetCommand::execute(const std::vector<std::string>& tokens) {
    try {
        if (tokens.size() != 3) {
            return "400 Bad Request\n";
        }
        // tokens[0] is "GET", index 1 is userId, index 2 is target productId
        int userId = stoi(tokens[1]);
        int targetProductId = stoi(tokens[2]);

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
    catch (const invalid_argument& e) {
        // invalid non-numeric input
        return "400 Bad Request\n";
    }
    catch (const out_of_range& e) {
        // Numbers that exceed integer capacity
        return "400 Bad Request\n";
    }
}

string GetCommand::getHelpString() const {
    return "GET, arguments: [userid] [productid]\n";
}