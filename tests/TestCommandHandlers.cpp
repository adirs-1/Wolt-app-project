// #include <gtest/gtest.h>
// #include "../src/CommandHandlers.h"
// #include "../src/FileDataRepository.h"
// #include <vector>
// #include <string>
// #include <cstdio> // Required for std::remove function

// // Test 1: Simulating an invalid product ID containing letters
// TEST(CommandHandlersTest, AddCommandSilentlyIgnoresLetters) {
//     std::string testFilePath = "data/test_dummy_1.txt";
//     FileDataRepository testRepo(testFilePath);
    
//     std::vector<std::string> badTokens = {"add", "1", "abc"};
    
//     // 1. Behavior Verification: Verify the exception is caught silently
//     EXPECT_NO_THROW(handleAddCommand(badTokens, testRepo));
    
//     // 2. State Verification: Verify the repository remains completely empty
//     EXPECT_TRUE(testRepo.getAllData().empty());
    
//     // 3. Teardown: Delete the mock file from the hard drive
//     std::remove(testFilePath.c_str());
// }

// // Test 2: Simulating a valid command with a number exceeding integer limits
// TEST(CommandHandlersTest, AddCommandSilentlyIgnoresOutOfRangeNumbers) {
//     std::string testFilePath = "data/test_dummy_2.txt";
//     FileDataRepository testRepo(testFilePath);
    
//     std::vector<std::string> badTokens = {"add", "1", "999999999999999999"};
    
//     EXPECT_NO_THROW(handleAddCommand(badTokens, testRepo));
//     EXPECT_TRUE(testRepo.getAllData().empty());
    
//     std::remove(testFilePath.c_str());
// }

// // Test 3: Simulating missing arguments for recommend command
// TEST(CommandHandlersTest, RecommendCommandSilentlyIgnoresLetters) {
//     std::string testFilePath = "data/test_dummy_3.txt";
//     FileDataRepository testRepo(testFilePath);
//     RecommendationSystem testRecSys(&testRepo);
    
//     std::vector<std::string> badTokens = {"recommend", "1", "xyz"};
    
//     EXPECT_NO_THROW(handleRecommendCommand(badTokens, testRecSys));
    
//     std::remove(testFilePath.c_str());
// }

// // Test 4: Simulating exactly 2 tokens for add command (Boundary value: zero products)
// TEST(CommandHandlersTest, AddCommandHandlesNoProducts) {
//     std::string testFilePath = "data/test_dummy_4.txt";
//     FileDataRepository testRepo(testFilePath);
    
//     std::vector<std::string> boundaryTokens = {"add", "1"};
    
//     EXPECT_NO_THROW(handleAddCommand(boundaryTokens, testRepo));
    
//     // Since no products were added, the user data should remain empty
//     EXPECT_TRUE(testRepo.getAllData().empty());
    
//     std::remove(testFilePath.c_str());
// }

// // Test 5: Simulating valid strings that represent negative numbers
// TEST(CommandHandlersTest, RecommendCommandHandlesNegativeNumbers) {
//     std::string testFilePath = "data/test_dummy_5.txt";
//     FileDataRepository testRepo(testFilePath);
//     RecommendationSystem testRecSys(&testRepo);
    
//     std::vector<std::string> negTokens = {"recommend", "-99", "-1"};
    
//     EXPECT_NO_THROW(handleRecommendCommand(negTokens, testRecSys));
    
//     std::remove(testFilePath.c_str());
// }

// // Test 6: Verifying Help Command executes seamlessly
// TEST(CommandHandlersTest, HelpCommandExecutesWithoutCrash) {
//     EXPECT_NO_THROW(handleHelpCommand());
// }