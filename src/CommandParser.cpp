#include "CommandParser.h"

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