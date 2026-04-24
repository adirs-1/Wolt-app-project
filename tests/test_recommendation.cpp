#include <gtest/gtest.h>
#include <vector>
#include "../src/RecommendationSystem.h" 

// Test 1: Check calculation of shared products (based on appendix - User 1 vs User 2)
TEST(RecommendationAlgoTest, CalculateSimilarity) {
    RecommendationSystem rs;
    
    // Insert sample data from the appendix
    rs.addProductsToUser(1, {100, 101, 102, 103});
    rs.addProductsToUser(2, {101, 102, 104, 105, 106});
    
    // Expectations: User 1 and User 2 share 101 and 102. Similarity must be 2.
    int similarity = rs.calculateSimilarity(1, 2);
    EXPECT_EQ(similarity, 2);
}

// Test 2: Check weight calculation for a specific product (Product 105 for User 1)
TEST(RecommendationAlgoTest, CalculateProductWeight) {
    RecommendationSystem rs;
    
    // Insert partial data from the appendix relevant to product 105
    rs.addProductsToUser(1, {100, 101, 102, 103});
    rs.addProductsToUser(2, {101, 102, 104, 105, 106}); // Similarity 2, watched 105
    rs.addProductsToUser(3, {100, 104, 105, 107, 108}); // Similarity 1, watched 105
    rs.addProductsToUser(8, {101, 104, 105, 106, 109, 111, 114}); // Similarity 1, watched 105
    
    // Algorithm operation: Calculate the weight of product 105 for user 1
    int weightFor105 = rs.calculateProductWeight(1, 105);
    
    // According to appendix: 2 (from user 2) + 1 (from user 3) + 1 (from user 8) = 4
    EXPECT_EQ(weightFor105, 4);
}

// Test 3: Check recommendation sorting and tie-breaking rules
TEST(RecommendationAlgoTest, RecommendSortingAndTieBreaking) {
    RecommendationSystem rs;
    
    // User 1 watched product 100
    rs.addProductsToUser(1, {100}); 
    
    // User 2 watched 100, and products 205 and 201
    // (Similarity of 1. Therefore, products 205 and 201 get a weight of 1)
    rs.addProductsToUser(2, {100, 205, 201}); 
    
    // User 3 watched 100, and product 205
    // (Similarity of 1. Therefore, product 205 gets an additional weight of 1)
    rs.addProductsToUser(3, {100, 205});
    
    // Expected weights state:
    // Product 205: Weight 2 (watched by 2 and 3)
    // Product 201: Weight 1 (watched only by 2)
    
    std::vector<int> recommendations = rs.recommend(1, 100);
    
    // Verify we received exactly 2 recommendations
    ASSERT_EQ(recommendations.size(), 2); 
    
    // Verify 205 is first because it has the highest weight
    EXPECT_EQ(recommendations[0], 205);
    
    // Verify 201 is second 
    EXPECT_EQ(recommendations[1], 201);
}

// Test 4: Check maximum of 10 recommendations limit
TEST(RecommendationAlgoTest, MaxTenRecommendations) {
    RecommendationSystem rs;
    
    // User 1 watched product 99
    rs.addProductsToUser(1, {99});
    
    // User 2 shares taste (similarity 1) and watched 15 other different products
    rs.addProductsToUser(2, {99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114});
    
    std::vector<int> recommendations = rs.recommend(1, 99);
    
    // Even though there are 15 potential products, we expect exactly 10
    EXPECT_EQ(recommendations.size(), 10);
}

// Test 5: Unknown user should return an empty list safely
TEST(RecommendationAlgoTest, UnknownUserReturnsEmpty) {
    RecommendationSystem rs;
    
    // Data exists in the system, but user 999 does not exist
    rs.addProductsToUser(1, {100, 101});
    rs.addProductsToUser(2, {100, 102});
    
    // Attempt to get a recommendation for an unknown user
    auto recommendations = rs.recommend(999, 100);
    
    // The list must be empty
    EXPECT_TRUE(recommendations.empty());
}

// Test 6: Target product watched by nobody else should return empty list
TEST(RecommendationAlgoTest, NoOtherUsersWatchedTargetProduct) {
    RecommendationSystem rs;
    
    rs.addProductsToUser(1, {100});
    // User 2 shares taste with 1 (both saw 100), but we will request a recommendation based on 200
    rs.addProductsToUser(2, {100, 105}); 
    
    // User 1 requests a recommendation based on product 200, which no one else saw
    auto recommendations = rs.recommend(1, 200);
    
    EXPECT_TRUE(recommendations.empty());
}

// Task 3.1 & 3.2: Full Integration Test based on the exact Appendix dataset
TEST(RecommendationAlgoTest, AppendixExactOutputMatch) {
    RecommendationSystem rs;
    
    // Task 3.1: Insert the full dataset from the Ex1 Appendix
    rs.addProductsToUser(1, {100, 101, 102, 103});
    rs.addProductsToUser(2, {101, 102, 104, 105, 106});
    rs.addProductsToUser(3, {100, 104, 105, 107, 108});
    rs.addProductsToUser(4, {101, 103, 104, 109, 110});
    rs.addProductsToUser(5, {100, 101, 102, 104, 111, 112});
    rs.addProductsToUser(6, {100, 102, 104, 113});
    rs.addProductsToUser(7, {102, 103, 104, 109, 110});
    rs.addProductsToUser(8, {101, 104, 105, 106, 109, 111, 114});
    
    // Task 3.2: Run the recommendation for User 1, Product 104
    std::vector<int> recommendations = rs.recommend(1, 104);
    
    // The exact expected output from the appendix
    std::vector<int> expected_output = {105, 106, 111, 110, 112, 113, 107, 108, 109, 114};
    
    // Assert that the sizes match first
    ASSERT_EQ(recommendations.size(), expected_output.size());
    
    // Assert that every single item matches perfectly in the exact order
    for (size_t i = 0; i < expected_output.size(); ++i) {
        EXPECT_EQ(recommendations[i], expected_output[i]) 
            << "Mismatch at index " << i << ". Expected " << expected_output[i] 
            << " but got " << recommendations[i];
    }
}