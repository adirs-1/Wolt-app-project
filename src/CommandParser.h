#pragma once
#include <string>
#include <vector>

class CommandParser {
public:
    
    static std::vector<std::string> parseCommandLine(const std::string& line);

    static int parseNumericToken(const std::string& token);
};