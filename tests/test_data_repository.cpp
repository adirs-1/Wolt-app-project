#include <gtest/gtest.h>
#include "../src/FileDataRepository.h"
#include <fstream>
#include <cstdio> 

// Test to verify that saving to and loading from a file works correctly, including Append
TEST(DataLayerTest, SaveAndLoadFileCorrectly) {
    std::string testFileName = "test_data_layer.txt";
    
    // Clean up the file before starting the test to ensure a clean environment
    std::remove(testFileName.c_str());

    // Step 1: Create the repository and provide initial data (object will be destroyed at end of block)
    {
        FileDataRepository repo(testFileName);
        // User 1 views 100 and 101
        repo.saveUserViews(1, {100, 101});
        // User 1 views 100 again (duplicate) and 102
        repo.saveUserViews(1, {100, 102}); 
        // User 2 views 200
        repo.saveUserViews(2, {200});
    }

    // Step 2: Reopen the repository (simulates system restart). It must read from the existing file.
    {
        FileDataRepository repo2(testFileName);
        auto data = repo2.getAllData();

        // Check that the structure contains exactly 2 users
        ASSERT_EQ(data.size(), 2);
        
        // Check that User 1 has 3 unique products saved (duplicate 100 was filtered)
        ASSERT_EQ(data[1].size(), 3);
        EXPECT_TRUE(data[1].count(100));
        EXPECT_TRUE(data[1].count(101));
        EXPECT_TRUE(data[1].count(102));

        // Check for User 2
        EXPECT_TRUE(data[2].count(200));
    }

    // Clean up temporary file after test completion
    std::remove(testFileName.c_str());
}

// Test handling of multiple spaces and empty lines in the data file
TEST(DataLayerTest, HandlesMultipleSpacesAndEmptyLines) {
    std::string testFileName = "test_edge_cases.txt";
    std::remove(testFileName.c_str());

    // Manually create a "dirty" file
    std::ofstream file(testFileName);
    file << "1    100   101  102\n"; // Multiple spaces
    file << "\n";                      // Empty line in middle
    file << "2 200\n";
    file.close();

    // Verify the system parses it correctly
    FileDataRepository repo(testFileName);
    auto data = repo.getAllData();

    ASSERT_EQ(data.size(), 2);
    EXPECT_EQ(data[1].size(), 3);
    EXPECT_TRUE(data[1].count(102));
    EXPECT_EQ(data[2].size(), 1);

    std::remove(testFileName.c_str());
}

// Test that the system ignores calls to save empty product lists
TEST(DataLayerTest, IgnoresEmptyProductLists) {
    std::string testFileName = "test_empty_list.txt";
    std::remove(testFileName.c_str());

    {
        FileDataRepository repo(testFileName);
        // Try to insert a user with no products
        repo.saveUserViews(1, {});
    }

    {
        FileDataRepository repo2(testFileName);
        auto data = repo2.getAllData();
        // Verify that the empty user was not saved to system/file
        EXPECT_TRUE(data.empty()); 
    }

    std::remove(testFileName.c_str());
}