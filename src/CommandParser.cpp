#include "CommandParser.h"

/**
 * @brief Parses a raw command line string into a vector of valid tokens.
 * * @param line The raw input line from std::getline.
 * @return std::vector<std::string> A list of tokens. Returns an empty vector if 
 * the input contains invalid delimiters (e.g., tabs) or is completely empty.
 */
std::vector<std::string> CommandParser::parseCommandLine(const std::string& line) {
    std::vector<std::string> tokens;
    std::string current_token = "";

    for (char c : line) {
        // Completely disqualify commands containing tabs or other illegal characters
        if (c == '\t' || c == '\r' || c == '\n') {
            return {}; 
        }

        if (c == ' ') {
            // Upon reaching a 'space' we reached a end of a word, so we add the word as a token
            if (!current_token.empty()) {
                tokens.push_back(current_token);
                // Reset token
                current_token = "";
            }
        } else {
            // Havn't reached 'space' yet so we add a letter to the current token
            current_token += c;
        }
    }

    // Add the last word (if the line didnt end with 'space')
    if (!current_token.empty()) {
        tokens.push_back(current_token);
    }

    return tokens;
}
/**
 * @brief Parses a string token into a valid positive integer.
 * * Safely attempts to convert the string using std::stoi. It validates that the entire string
 * is consumed (preventing mixed alphanumeric characters) and that the resulting integer is strictly non-negative.
 * * @param token The string segment to be evaluated and parsed.
 * @return int The successfully parsed positive integer. Returns -1 if the token contains non-numeric characters, represents a negative number, or triggers an out-of-range/invalid_argument exception.
 */
int CommandParser::parseNumericToken(const std::string& token) {
    try {
        size_t pos;
        int val = std::stoi(token, &pos);
        
        // Check if the token is a mix of integers and strings
        if (pos < token.length()) {
            return -1;
        }
        
        // Check if the token is a negative number
        if (val < 0) {
            return -1;
        }
        // Succeed
        return val;
    } 
    catch (...) {
        // Catching errors like out of range or invalid_argument
        return -1; 
    }
}