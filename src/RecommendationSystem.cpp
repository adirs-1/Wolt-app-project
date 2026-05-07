#include "RecommendationSystem.h"
#include <unordered_map>
#include <algorithm>

/**
 * @brief Constructs the RecommendationSystem with a given data repository.
 * @param repository Pointer to the data access layer (IDataRepository) used for loading and saving data.
 */
RecommendationSystem::RecommendationSystem(IDataRepository* repository) : repo(repository) {}

/**
 * @brief Associates a list of viewed products with a specific user and saves them to the repository.
 * @param userId The unique identifier of the user.
 * @param products A vector containing the product IDs the user has viewed.
 */
void RecommendationSystem::addProductsToUser(int userId, const std::vector<int>& products) {
    repo->saveUserViews(userId, products);
}

/**
 * @brief Calculates the collaborative similarity score between two users.
 * The score is defined as the exact number of common products shared between their viewing histories.
 * @param user1 The ID of the first user.
 * @param user2 The ID of the second user.
 * @return The integer similarity score (intersection size). Returns 0 if either user does not exist.
 */
int RecommendationSystem::calculateSimilarity(int user1, int user2) const {
    auto data = repo->getAllData();

    // Edge Case: If either user doesn't exist in the system, they share 0 products
    if (data.find(user1) == data.end() || data.find(user2) == data.end()) {
        return 0;
    }

    const auto& set1 = data.at(user1);
    const auto& set2 = data.at(user2);

    int intersectionSize = 0;

    // Find smaller set and larger set
    const auto& smallerSet = (set1.size() < set2.size()) ? set1 : set2;
    const auto& largerSet  = (set1.size() < set2.size()) ? set2 : set1;

    // Calculate intersection
    for (int productId : smallerSet) {
        if (largerSet.count(productId) > 0) { 
            intersectionSize++;
        }
    }

    return intersectionSize;
}
/**
 * @brief Filters and retrieves a list of users who have watched the target product.
 * @param targetUser The ID of the user requesting the recommendation (excluded from results).
 * @param targetProduct The ID of the product being used as the basis for the recommendation.
 * @return A vector of candidate user IDs who meet the filtering criteria.
 */
std::vector<int> RecommendationSystem::getCandidateUsers(int targetUser, int targetProduct) const {
    std::vector<int> candidates;
    auto data = repo->getAllData();

    // Iterate through all users in the system
    for (const auto& pair : data) {
        int currentUserId = pair.first;
        const auto& viewedProducts = pair.second;

        // Condition 1: Must NOT be the target user
        if (currentUserId != targetUser) {
            // Condition 2: The user MUST have watched the target product
            if (viewedProducts.count(targetProduct) > 0) {
                candidates.push_back(currentUserId);
            }
        }
    }

    return candidates;
}
/**
 * @brief Comparator function to sort potential product recommendations.
 * @param a The first pair of (ProductID, Weight) to compare.
 * @param b The second pair of (ProductID, Weight) to compare.
 * @return True if product 'a' should precede product 'b' (primary: descending weight, secondary: ascending ID).
 */
bool RecommendationSystem::compareProductWeights(const std::pair<int, int>& a, const std::pair<int, int>& b) {
    if (a.second != b.second) {
        return a.second > b.second; // Primary: Descending weight
    }
    return a.first < b.first;       // Secondary: Ascending Product ID
}
/**
 * @brief Computes the recommendation weights for all potential products based on similar candidate users.
 * @param targetUser The ID of the user requesting recommendations.
 * @param targetProduct The ID of the base product the user viewed.
 * @return An unordered map where the key is the Product ID and the value is its accumulated weight score.
 */
std::unordered_map<int, int> RecommendationSystem::calculateAllProductWeights(int targetUser, int targetProduct) const {
    std::unordered_map<int, int> productWeights;
    std::unordered_map<int, std::unordered_set<int>> data = repo->getAllData();
    // Edge case: if user doesn't exist
    if (data.find(targetUser) == data.end()) return productWeights; 

    const std::unordered_set<int>& targetUserProducts = data.at(targetUser);
    std::vector<int> candidateUsers = getCandidateUsers(targetUser, targetProduct);

    // Loop through each candidate user:
    // 1. calculate similarity score of candidate user and target user
    // 2. if there is no similarity - score is 0, we continue
    // 3. loop through each product of the candidate user:
    //      3.2 if the product isn't in the target user's list && the product isn't the target product, we sum the product's sim score
    for (int candidateUser : candidateUsers) {
        int simScore = calculateSimilarity(targetUser, candidateUser);
        if (simScore == 0) continue; 

        const std::unordered_set<int>& candidateProducts = data.at(candidateUser);
        
        for (int product : candidateProducts) {
            if (targetUserProducts.count(product) == 0 && product != targetProduct) {
                productWeights[product] += simScore; 
            }
        }
    }
    return productWeights;
}
/**
 * @brief Sorts the computed product weights and extracts the top recommendations.
 * @param productWeights A map containing the calculated weights for potential products.
 * @param topN The maximum number of recommendations to return.
 * @return A sorted vector containing up to 'topN' recommended Product IDs.
 */
std::vector<int> RecommendationSystem::sortAndExtractTopRecommendations(const std::unordered_map<int, int>& productWeights, int topN) const {
    std::vector<std::pair<int, int>> sortedProducts(productWeights.begin(), productWeights.end());
    
    std::sort(sortedProducts.begin(), sortedProducts.end(), compareProductWeights);

    std::vector<int> topRecommendations;
    for (size_t i = 0; i < sortedProducts.size() && i < static_cast<size_t>(topN); ++i) {
        topRecommendations.push_back(sortedProducts[i].first);
    }
    return topRecommendations;
}
/**
 * @brief Generates a list of recommended products for a given user based on collaborative filtering.
 * @param targetUser The user for whom the recommendations are generated.
 * @param targetProduct The base product viewed by the user.
 * @return A vector of up to 10 recommended Product IDs, sorted by algorithmic relevance.
 */
std::vector<int> RecommendationSystem::recommend(int targetUser, int targetProduct) const {
    std::unordered_map<int, int> productWeights = calculateAllProductWeights(targetUser, targetProduct);
    return sortAndExtractTopRecommendations(productWeights, 10);
}