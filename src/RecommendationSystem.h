#ifndef RECOMMENDATION_SYSTEM_H
#define RECOMMENDATION_SYSTEM_H

#include "IDataRepository.h"
#include <vector>
#include <unordered_map>
#include <algorithm>

class RecommendationSystem {
private:
    IDataRepository* repo; // Pointer to the abstract data layer

    // Receives: Two pairs (ProductID, Weight) to compare.
    // Returns: True if pair 'a' should be placed before pair 'b'.
    static bool compareProductWeights(const std::pair<int, int>& a, const std::pair<int, int>& b);

    // Receives: Target User ID, Target Product ID.
    // Returns: A map where Key = ProductID, Value = Total Weight.
    std::unordered_map<int, int> calculateAllProductWeights(int targetUser, int targetProduct) const;

    // Receives: The map of calculated weights, and the maximum number of items (N) to return.
    // Returns: A sorted list of the top N Product IDs.
    std::vector<int> sortAndExtractTopRecommendations(const std::unordered_map<int, int>& productWeights, int topN) const;

public:
    explicit RecommendationSystem(IDataRepository* repository);
    ~RecommendationSystem() = default;

    // Receives: A User ID and a list of Product IDs they watched.
    // Returns: Nothing (void).
    void addProductsToUser(int userId, const std::vector<int>& products);

    // Receives: Two User IDs.
    // Returns: The exact number of shared products between them (Similarity Score).
    int calculateSimilarity(int user1, int user2) const;

    // Receives: Target User ID, Target Product ID.
    // Returns: A list of Candidate User IDs.
    std::vector<int> getCandidateUsers(int targetUser, int targetProduct) const;

    // Receives: Target User ID, Target Product ID.
    // Returns: A sorted list of up to 10 recommended Product IDs.
    std::vector<int> recommend(int targetUser, int targetProduct) const;
};

#endif