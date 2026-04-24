#pragma once
#include <string>
#include <vector>

class CommandParser {
public:
    /**
     * @brief Parses a raw command line string into a vector of valid tokens.
     * * @param line The raw input line from std::getline.
     * @return std::vector<std::string> A list of tokens. Returns an empty vector if 
     * the input contains invalid delimiters (e.g., tabs) or is completely empty.
     */
    static std::vector<std::string> parseCommandLine(const std::string& line);
};