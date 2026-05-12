#pragma once
#include <string>
#include <vector>

class ICommand {
public:
    virtual ~ICommand() = default;
    
    // Executes the command logic
    virtual std::string execute(const std::vector<std::string>& tokens) = 0;
    
    // Returns the specific help string for this command
    virtual std::string getHelpString() const = 0;
};