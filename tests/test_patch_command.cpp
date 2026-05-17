#include <gtest/gtest.h>
#include <fstream>
#include "../src/PatchCommand.h"
#include "../src/FileDataRepository.h"

// Test fixture for PATCH command
class PatchCommandTest : public ::testing::Test {
protected:
    const std::string testFile = "test_patch.txt";
    void SetUp() override { std::ofstream(testFile, std::ios::trunc).close(); }
    void TearDown() override { std::remove(testFile.c_str()); }
};

// Test 1: Valid PATCH adds products to an existing user
TEST_F(PatchCommandTest, ValidPatchAddsProducts) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100}); // Pre-populate user 1
    PatchCommand cmd(repo);
    
    std::string response = cmd.execute({"PATCH", "1", "200", "300"});
    
    EXPECT_EQ(response, "204 No Content\n");
    EXPECT_EQ(repo.getAllData()[1].count(200), 1);
}

// Test 2: PATCH fails if the user does not exist
TEST_F(PatchCommandTest, PatchFailsForMissingUser) {
    FileDataRepository repo(testFile);
    PatchCommand cmd(repo); // Repository is empty
    
    std::string response = cmd.execute({"PATCH", "999", "100"});
    
    EXPECT_EQ(response, "404 Not Found\n");
}

// Test 3: PATCH ignores duplicate products and returns success
TEST_F(PatchCommandTest, PatchHandlesDuplicateProducts) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100}); 
    PatchCommand cmd(repo);
    
    // Try to add product 100 again alongside a new product
    std::string response = cmd.execute({"PATCH", "1", "100", "200"});
    
    EXPECT_EQ(response, "204 No Content\n");
    EXPECT_EQ(repo.getAllData()[1].size(), 2); // Only 100 and 200 should exist
}

// Test 4: PATCH fails with invalid syntax
TEST_F(PatchCommandTest, PatchFailsWithInvalidSyntax) {
    FileDataRepository repo(testFile);
    PatchCommand cmd(repo);
    
    std::string response = cmd.execute({"PATCH", "1"}); // Missing product IDs
    
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 5: PATCH fails with partial numeric input (e.g., "80abc")
TEST_F(PatchCommandTest, PatchFailsWithPartialNumericInput) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100}); 
    PatchCommand cmd(repo);
    
    // User tries to add product "80abc"
    std::string response = cmd.execute({"PATCH", "1", "80abc"});
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 6: PATCH fails with a negative ID
TEST_F(PatchCommandTest, PatchFailsWithNegativeId) {
    FileDataRepository repo(testFile);
    PatchCommand cmd(repo);
    
    // User ID is -1
    std::string response = cmd.execute({"PATCH", "-1", "100"});
    EXPECT_EQ(response, "400 Bad Request\n");
}