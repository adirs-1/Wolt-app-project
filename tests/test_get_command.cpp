#include <gtest/gtest.h>
#include <fstream>
#include "../src/GetCommand.h"
#include "../src/FileDataRepository.h"
#include "../src/RecommendationSystem.h"

// Test fixture for GET command
class GetCommandTest : public ::testing::Test {
protected:
    const std::string testFile = "test_get.txt";
    void SetUp() override { std::ofstream(testFile, std::ios::trunc).close(); }
    void TearDown() override { std::remove(testFile.c_str()); }
};

// Test 1: Valid GET returns correct recommendations
TEST_F(GetCommandTest, ValidGetReturnsRecommendations) {
    FileDataRepository repo(testFile);
    RecommendationSystem rs(&repo);
    GetCommand cmd(repo, rs);
    
    // Setup basic data for recommendation
    repo.saveUserViews(1, {100});
    repo.saveUserViews(2, {100, 200}); 
    
    std::string response = cmd.execute({"GET", "1", "100"});
    
    EXPECT_TRUE(response.find("200 Ok\n\n") == 0); 
    EXPECT_TRUE(response.find("200") != std::string::npos);
}

// Test 2: GET fails if the target user does not exist
TEST_F(GetCommandTest, GetFailsForUnknownUser) {
    FileDataRepository repo(testFile);
    RecommendationSystem rs(&repo);
    GetCommand cmd(repo, rs);
    
    std::string response = cmd.execute({"GET", "55", "100"});
    
    EXPECT_EQ(response, "404 Not Found\n");
}

// Test 3: GET fails with too many arguments
TEST_F(GetCommandTest, GetFailsWithTooManyArguments) {
    FileDataRepository repo(testFile);
    RecommendationSystem rs(&repo);
    GetCommand cmd(repo, rs);
    
    // GET only accepts user ID and target product ID
    std::string response = cmd.execute({"GET", "1", "100", "200"});
    
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 4: GET fails with partial numeric input (e.g., "80abc")
TEST_F(GetCommandTest, GetFailsWithPartialNumericInput) {
    FileDataRepository repo(testFile);
    RecommendationSystem rs(&repo);
    GetCommand cmd(repo, rs);
    
    // Target product ID is "80abc"
    std::string response = cmd.execute({"GET", "1", "80abc"});
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 5: GET fails with a negative ID
TEST_F(GetCommandTest, GetFailsWithNegativeId) {
    FileDataRepository repo(testFile);
    RecommendationSystem rs(&repo);
    GetCommand cmd(repo, rs);
    
    // Target user ID is -1
    std::string response = cmd.execute({"GET", "-1", "100"});
    EXPECT_EQ(response, "400 Bad Request\n");
}