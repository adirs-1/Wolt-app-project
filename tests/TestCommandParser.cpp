#include <gtest/gtest.h>
#include "../src/CommandParser.h"
#include <vector>
#include <string>

// Test 1: Standard valid input (Task 3.1)
TEST(CommandParserTest, HandlesValidInput) {
    std::string input = "add 1 100";
    std::vector<std::string> result = CommandParser::parseCommandLine(input);
    
    EXPECT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "add");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "100");
}

// Test 2: Input with multiple and trailing spaces (Task 3.1)
TEST(CommandParserTest, HandlesMultipleSpaces) {
    std::string input = "  add   1    100   ";
    std::vector<std::string> result = CommandParser::parseCommandLine(input);
    
    EXPECT_EQ(result.size(), 3);
    EXPECT_EQ(result[0], "add");
    EXPECT_EQ(result[1], "1");
    EXPECT_EQ(result[2], "100");
}

// Test 3: Input containing forbidden whitespace like tabs (Task 3.1)
TEST(CommandParserTest, RejectsTabs) {
    std::string input = "add\t1\t100";
    std::vector<std::string> result = CommandParser::parseCommandLine(input);
    
    // The parser is explicitly designed to return an empty vector upon encountering a tab
    EXPECT_TRUE(result.empty());
}

// Test 4: Simulating invalid command string calls (Task 3.2)
TEST(CommandParserTest, HandlesEmptyOrGarbageInput) {
    std::string emptyInput = "";
    std::vector<std::string> emptyResult = CommandParser::parseCommandLine(emptyInput);
    EXPECT_TRUE(emptyResult.empty());

    std::string garbageInput = "foo";
    std::vector<std::string> garbageResult = CommandParser::parseCommandLine(garbageInput);
    EXPECT_EQ(garbageResult.size(), 1);
    EXPECT_EQ(garbageResult[0], "foo");
}

// Test 5: Input consisting entirely of spaces
TEST(CommandParserTest, HandlesOnlySpaces) {
    std::string input = "     ";
    std::vector<std::string> result = CommandParser::parseCommandLine(input);
    
    // The parser should extract 0 tokens and return an empty vector
    EXPECT_TRUE(result.empty());
}

// Test 6: Input containing carriage returns or newlines (Epic 3 requirement)
TEST(CommandParserTest, RejectsNewlinesAndCarriageReturns) {
    std::string input1 = "add 1 100\n";
    std::string input2 = "add 1 100\r";
    
    std::vector<std::string> result1 = CommandParser::parseCommandLine(input1);
    std::vector<std::string> result2 = CommandParser::parseCommandLine(input2);
    
    // Explicit rejection rule: any newline/CR terminates parsing cleanly
    EXPECT_TRUE(result1.empty());
    EXPECT_TRUE(result2.empty());
}

// Test 7: Simulating a valid command name but missing arguments (Task 3.2 simulation)
TEST(CommandParserTest, HandlesMissingArguments) {
    std::string input = "add";
    std::vector<std::string> result = CommandParser::parseCommandLine(input);
    
    // The parser's job is only to tokenize. It should return exactly 1 token.
    // The validation of minimum arguments (>= 3) happens later in the handler.
    EXPECT_EQ(result.size(), 1);
    EXPECT_EQ(result[0], "add");
}

// Test 8: Valid numeric token
TEST(CommandParserTest, ParseNumericToken_ValidNumber) {
    EXPECT_EQ(CommandParser::parseNumericToken("100"), 100);
}

// Test 9: Negative number should return -1
TEST(CommandParserTest, ParseNumericToken_NegativeNumberReturnsMinusOne) {
    EXPECT_EQ(CommandParser::parseNumericToken("-5"), -1);
}

// Test 10: Mixed alphanumeric string (e.g., "80abc") should return -1
TEST(CommandParserTest, ParseNumericToken_MixedStringReturnsMinusOne) {
    EXPECT_EQ(CommandParser::parseNumericToken("80abc"), -1);
}

// Test 11: Completely non-numeric string should return -1
TEST(CommandParserTest, ParseNumericToken_LettersReturnMinusOne) {
    EXPECT_EQ(CommandParser::parseNumericToken("abc"), -1);
}