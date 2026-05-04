#include "RecommendationSystem.h"
#include <unordered_map>
#include <algorithm>

// Constructor
RecommendationSystem::RecommendationSystem(IDataRepository* repository) : repo(repository) {}

// Pass-through to the data layer to save products
void RecommendationSystem::addProductsToUser(int userId, const std::vector<int>& products) {
    repo->saveUserViews(userId, products);
}

int RecommendationSystem::calculateSimilarity(int user1, int user2) const {
    auto data = repo->getAllData();

    // Edge Case: If either user doesn't exist in the system, they share 0 products
    if (data.find(user1) == data.end() || data.find(user2) == data.end()) {
        return 0;
    }

    const auto& set1 = data.at(user1);
    const auto& set2 = data.at(user2);

    int intersectionSize = 0;

    const auto& smallerSet = (set1.size() < set2.size()) ? set1 : set2;
    const auto& largerSet  = (set1.size() < set2.size()) ? set2 : set1;

    for (int productId : smallerSet) {
        if (largerSet.count(productId) > 0) { 
            intersectionSize++;
        }
    }

    return intersectionSize;
}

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

bool RecommendationSystem::compareProductWeights(const std::pair<int, int>& a, const std::pair<int, int>& b) {
    if (a.second != b.second) {
        return a.second > b.second; // Primary: Descending weight
    }
    return a.first < b.first;       // Secondary: Ascending Product ID
}

std::unordered_map<int, int> RecommendationSystem::calculateAllProductWeights(int targetUser, int targetProduct) const {
    std::unordered_map<int, int> productWeights;
    std::unordered_map<int, std::unordered_set<int>> data = repo->getAllData();
    
    if (data.find(targetUser) == data.end()) return productWeights; 

    const std::unordered_set<int>& targetUserProducts = data.at(targetUser);
    std::vector<int> candidateUsers = getCandidateUsers(targetUser, targetProduct);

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

std::vector<int> RecommendationSystem::sortAndExtractTopRecommendations(const std::unordered_map<int, int>& productWeights, int topN) const {
    std::vector<std::pair<int, int>> sortedProducts(productWeights.begin(), productWeights.end());
    
    std::sort(sortedProducts.begin(), sortedProducts.end(), compareProductWeights);

    std::vector<int> topRecommendations;
    for (size_t i = 0; i < sortedProducts.size() && i < static_cast<size_t>(topN); ++i) {
        topRecommendations.push_back(sortedProducts[i].first);
    }
    return topRecommendations;
}

std::vector<int> RecommendationSystem::recommend(int targetUser, int targetProduct) const {
    std::unordered_map<int, int> productWeights = calculateAllProductWeights(targetUser, targetProduct);
    return sortAndExtractTopRecommendations(productWeights, 10);
}