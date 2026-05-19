#include <gtest/gtest.h>
#include <fstream>
#include "../src/DeleteCommand.h"
#include "../src/FileDataRepository.h"

// Test fixture for DELETE command
class DeleteCommandTest : public ::testing::Test {
protected:
    const std::string testFile = "test_delete.txt";
    void SetUp() override { std::ofstream(testFile, std::ios::trunc).close(); }
    void TearDown() override { std::remove(testFile.c_str()); }
};

// Test 1: Valid DELETE removes products successfully
TEST_F(DeleteCommandTest, ValidDeleteRemovesProducts) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100, 200, 300}); 
    DeleteCommand cmd(repo);
    
    std::string response = cmd.execute({"DELETE", "1", "100", "200"});
    
    EXPECT_EQ(response, "204 No Content\n");
    EXPECT_EQ(repo.getAllData()[1].count(100), 0); // Removed
    EXPECT_EQ(repo.getAllData()[1].count(300), 1); // Kept
}

// Test 2: DELETE fails if the user does not exist
TEST_F(DeleteCommandTest, DeleteFailsIfUserDoesNotExist) {
    FileDataRepository repo(testFile);
    DeleteCommand cmd(repo);
    
    std::string response = cmd.execute({"DELETE", "1", "100"});
    
    EXPECT_EQ(response, "404 Not Found\n");
}

// Test 3: DELETE fails if one of the products does not exist for the user
TEST_F(DeleteCommandTest, DeleteFailsIfProductMissing) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100, 200});
    DeleteCommand cmd(repo);
    
    // User exists, but product 999 does not
    std::string response = cmd.execute({"DELETE", "1", "100", "999"});
    
    EXPECT_EQ(response, "404 Not Found\n");
    // Ensure transaction was aborted and product 100 was NOT deleted
    EXPECT_EQ(repo.getAllData()[1].count(100), 1); 
}

// Test 4: DELETE fails with partial numeric input (e.g., "80abc")
TEST_F(DeleteCommandTest, DeleteFailsWithPartialNumericInput) {
    FileDataRepository repo(testFile);
    repo.saveUserViews(1, {100}); 
    DeleteCommand cmd(repo);
    
    // User tries to delete product "80abc"
    std::string response = cmd.execute({"DELETE", "1", "80abc"});
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 5: DELETE fails with a negative ID
TEST_F(DeleteCommandTest, DeleteFailsWithNegativeId) {
    FileDataRepository repo(testFile);
    DeleteCommand cmd(repo);
    
    // User ID is -1
    std::string response = cmd.execute({"DELETE", "-1", "100"});
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 6: DELETE fails with double product id
TEST_F(DeleteCommandTest, DeleteFailsWithDoubleProduct) {
    FileDataRepository repo(testFile);
    DeleteCommand cmd(repo);
    
    std::string response = cmd.execute({"DELETE", "1", "100", "100"});
    EXPECT_EQ(response, "404 Not Found\n");
}