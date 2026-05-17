#include <gtest/gtest.h>
#include <fstream>
#include "../src/PostCommand.h"
#include "../src/FileDataRepository.h"

// Test fixture for POST command to handle file setup and teardown
class PostCommandTest : public ::testing::Test {
protected:
    const std::string testFile = "test_post.txt";
    
    // Runs before each test: creates an empty file
    void SetUp() override { 
        std::ofstream(testFile, std::ios::trunc).close(); 
    }
    
    // Runs after each test: deletes the file
    void TearDown() override { 
        std::remove(testFile.c_str()); 
    }
};

// Test 1: Valid POST creates a new user
TEST_F(PostCommandTest, ValidPostCreatesUser) {
    FileDataRepository repo(testFile);
    PostCommand cmd(repo);
    
    std::string response = cmd.execute({"POST", "1", "100", "200"});
    
    EXPECT_EQ(response, "201 Created\n");
    EXPECT_TRUE(repo.isUserExists(1));
    EXPECT_EQ(repo.getAllData()[1].count(100), 1);
}

// Test 2: POST fails if user already exists
TEST_F(PostCommandTest, PostFailsIfUserExists) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100}); // Pre-populate user 1
    PostCommand cmd(repo);
    
    std::string response = cmd.execute({"POST", "1", "200"});
    
    EXPECT_EQ(response, "404 Not Found\n");
}

// Test 3: POST fails with invalid syntax (missing arguments)
TEST_F(PostCommandTest, PostFailsWithMissingArguments) {
    FileDataRepository repo(testFile);
    PostCommand cmd(repo);
    
    std::string response = cmd.execute({"POST", "1"}); // Missing product IDs
    
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 4: POST fails with non-numeric input
TEST_F(PostCommandTest, PostFailsWithNonNumericInput) {
    FileDataRepository repo(testFile);
    PostCommand cmd(repo);
    
    std::string response = cmd.execute({"POST", "ABC", "100"});
    
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 5: POST fails with partial numeric input (e.g., "80abc")
TEST_F(PostCommandTest, PostFailsWithPartialNumericInput) {
    FileDataRepository repo(testFile);
    PostCommand cmd(repo);
    
    // User tries to add product "80abc"
    std::string response = cmd.execute({"POST", "1", "80abc"});
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 6: POST fails with a negative ID
TEST_F(PostCommandTest, PostFailsWithNegativeId) {
    FileDataRepository repo(testFile);
    PostCommand cmd(repo);
    
    // User ID is -1
    std::string response = cmd.execute({"POST", "-1", "100"});
    EXPECT_EQ(response, "400 Bad Request\n");
}