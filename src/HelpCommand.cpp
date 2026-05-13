#include <map>
#include <memory>
#include "HelpCommand.h"
// Constructor
HelpCommand::HelpCommand(const std::map<std::string, std::unique_ptr<ICommand>>& commands): allCommands(commands){}

//
std::string HelpCommand::execute(const std::vector<std::string>& tokens) {
    // Edge case: there are additional arguments send with help - which is invalid help syntax
    if(tokens.size() != 1) {
        return "400 Bad Request\n";
    }
    std::string fullHelp = "";
    // Iterate through the map. std::map is automatically sorted alphabetically by key.
    for(const auto& pair: allCommands) {
        // Skip help itself to ensure it appears at the end of the list
        if(pair.first != "HELP") {
            fullHelp += pair.second->getHelpString();
        }
    }
    // Add help at the very end as required
    fullHelp += "help\n";
    
    return fullHelp;
}

std::string HelpCommand::getHelpString() const {
    return "help\n";
}
