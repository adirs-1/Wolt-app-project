#include "CommandHandlers.h"
#include <iostream>
using namespace std;

std::string routeCommand(const std::vector<std::string>& tokens, IDataRepository& repo, const RecommendationSystem& recSys) {
    // To Do
    return "";
}
std::string handlePostCommand(const std::vector<std::string>& tokens, IDataRepository& repo) {
    // To Do
    return "";
}
std::string handlePatchCommand(const std::vector<std::string>& tokens, IDataRepository& repo) {
    // To Do
    return "";
}
std::string handleDeleteCommand(const std::vector<std::string>& tokens, IDataRepository& repo) {
    // To Do
    return "";
}
std::string handleGetCommand(const std::vector<std::string>& tokens, const RecommendationSystem& recSys) {
    // To Do
    return "";
}
std::string handleHelpCommand() {
    // To Do
    return "";
}












// ------------------------------ Ex1 fucntions ------------------------------
/**
 * @brief Adds the products of a certain user to the database
 * * @param tokens the array of the add command (eg: add [userId] [product1] ....)
 * * @param repo the entire database
 * @attention the fucntion converts strings to integer using stoi function
 */
void handleAddCommand(const vector<string>& tokens, IDataRepository& repo) {
    // We use try-catch because stoi (which converts strings to integer) can throw error
    try{
        // tokens[0] is the command string "add", so the userId is at index 1
        int userId = stoi(tokens[1]);

        // Create array of products
        vector<int> products;
        // Add all products to the array and convert each one to integer
        for(size_t i = 2; i < tokens.size(); i++){
            products.push_back(stoi(tokens[i]));
        }
        // Pass the extracted numerical data to the repository
        repo.saveUserViews(userId, products);
    }
    catch(const invalid_argument& e) {
        // Handle cases where a token is not a valid number (e.g., "add 1 abc")
        // silently ignore invalid input.
        return;
    }
    catch (const out_of_range& e) {
        // Handle cases where a number is too large to fit in an int type
        return;
    }
}

/**
 * @brief Routes the recommend command. Validates input and prepares variables for Epic 4.
 * @param tokens the array of the recommend command (must be exactly size 3)
 * @param recSys the recommendation object
 */
void handleRecommendCommand(const vector<string>& tokens, const RecommendationSystem& recSys) {
    try {
        // tokens[0] is "recommend", index 1 is userId, index 2 is target productId
        int userId = stoi(tokens[1]);
        int targetProductId = stoi(tokens[2]);
        
        // The Collaborative Filtering algorithm
        // Executing the algorithm
        vector<int> recommendations = recSys.recommend(userId, targetProductId);

        // Print the results exactly as an array of IDs separated by space
        for (size_t i = 0; i < recommendations.size(); ++i) {
            cout << recommendations[i];
            // Only print a space if it is NOT the last element
            if (i < recommendations.size() - 1) {
                cout << " ";
            }
        }
        cout << "\n";
        
    }
    catch (const invalid_argument& e) {
        // Silently ignore invalid non-numeric input
        return;
    }
    catch (const out_of_range& e) {
        // Silently ignore numbers that exceed integer capacity
        return;
    }
}

// /**
//  * @brief Prints the available commands format.
//  */
// void handleHelpCommand() {
//     cout << "add [userid] [productid 1] [productid2] ..." << "\n";
//     cout << "recommend [userid] [productid]" << "\n";
//     cout << "help" << "\n";
// }