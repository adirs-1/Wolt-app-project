#include <gtest/gtest.h>
#include <vector>
#include <unordered_map>
#include <unordered_set>
#include "../src/RecommendationSystem.h" 
#include "../src/IDataRepository.h"

class TestRepository : public IDataRepository {
public:
    std::unordered_map<int, std::unordered_set<int>> data;
    
    void saveUserViews(int userId, const std::vector<int>& products) override {
        for (int p : products) data[userId].insert(p);
    }
    
    std::unordered_map<int, std::unordered_set<int>> getAllData() const override {
        return data;
    }
    
    bool isUserExists(int userId) override {
        return data.count(userId) > 0;
    }

    bool deleteProducts(int userId, const std::vector<int>& products) override {
        if (!isUserExists(userId)) return false;
        for (int productId : products) {
            data[userId].erase(productId);
        }
        return true;
    }
};

// Test 1: Check calculation of shared products (based on appendix - User 1 vs User 2)
TEST(RecommendationAlgoTest, CalculateSimilarity) {
    TestRepository repo;
    RecommendationSystem rs(&repo);
    
    rs.addProductsToUser(1, {100, 101, 102, 103});
    rs.addProductsToUser(2, {101, 102, 104, 105, 106});
    
    int similarity = rs.calculateSimilarity(1, 2);
    EXPECT_EQ(similarity, 2);
}

// Test 3: Check recommendation sorting and tie-breaking rules
TEST(RecommendationAlgoTest, RecommendSortingAndTieBreaking) {
    TestRepository repo;
    RecommendationSystem rs(&repo);
    
    rs.addProductsToUser(1, {100}); 
    rs.addProductsToUser(2, {100, 205, 201}); 
    rs.addProductsToUser(3, {100, 205});
    
    std::vector<int> recommendations = rs.recommend(1, 100);
    
    ASSERT_EQ(recommendations.size(), 2); 
    EXPECT_EQ(recommendations[0], 205);
    EXPECT_EQ(recommendations[1], 201);
}

// Test 4: Check maximum of 10 recommendations limit
TEST(RecommendationAlgoTest, MaxTenRecommendations) {
    TestRepository repo;
    RecommendationSystem rs(&repo);
    
    rs.addProductsToUser(1, {99});
    rs.addProductsToUser(2, {99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114});
    
    std::vector<int> recommendations = rs.recommend(1, 99);
    
    EXPECT_EQ(recommendations.size(), 10);
}

// Test 5: Unknown user should return an empty list safely
TEST(RecommendationAlgoTest, UnknownUserReturnsEmpty) {
    TestRepository repo;
    RecommendationSystem rs(&repo);
    
    rs.addProductsToUser(1, {100, 101});
    rs.addProductsToUser(2, {100, 102});
    
    auto recommendations = rs.recommend(999, 100);
    
    EXPECT_TRUE(recommendations.empty());
}

// Test 6: Target product watched by nobody else should return empty list
TEST(RecommendationAlgoTest, NoOtherUsersWatchedTargetProduct) {
    TestRepository repo;
    RecommendationSystem rs(&repo);
    
    rs.addProductsToUser(1, {100});
    rs.addProductsToUser(2, {100, 105}); 
    
    auto recommendations = rs.recommend(1, 200);
    
    EXPECT_TRUE(recommendations.empty());
}

// Task 3.1 & 3.2: Full Integration Test based on the exact Appendix dataset
TEST(RecommendationAlgoTest, AppendixExactOutputMatch) {
    TestRepository repo;
    RecommendationSystem rs(&repo);
    
    rs.addProductsToUser(1, {100, 101, 102, 103});
    rs.addProductsToUser(2, {101, 102, 104, 105, 106});
    rs.addProductsToUser(3, {100, 104, 105, 107, 108});
    rs.addProductsToUser(4, {101, 103, 104, 109, 110});
    rs.addProductsToUser(5, {100, 101, 102, 104, 111, 112});
    rs.addProductsToUser(6, {100, 102, 104, 113});
    rs.addProductsToUser(7, {102, 103, 104, 109, 110});
    rs.addProductsToUser(8, {101, 104, 105, 106, 109, 111, 114});
    
    std::vector<int> recommendations = rs.recommend(1, 104);
    
    std::vector<int> expected_output = {109, 105, 110, 111, 106, 112, 113, 107, 108, 114};
    
    ASSERT_EQ(recommendations.size(), expected_output.size());
    
    for (size_t i = 0; i < expected_output.size(); ++i) {
        EXPECT_EQ(recommendations[i], expected_output[i]) 
            << "Mismatch at index " << i << ". Expected " << expected_output[i] 
            << " but got " << recommendations[i];
    }
}