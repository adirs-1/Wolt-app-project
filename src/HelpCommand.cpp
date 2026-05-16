#include <map>
#include <memory>
#include "HelpCommand.h"
/**
 * @brief Constructs a HelpCommand object.
 * * @param commands A constant reference to the map containing all registered commands in the system.
 */
HelpCommand::HelpCommand(const std::map<std::string, std::unique_ptr<ICommand>>& commands): allCommands(commands){}

/**
 * @brief Executes the HELP command to display all available system commands and their required arguments.
 * * Iterates through the registered commands map (which is alphabetically sorted) and concatenates their help strings.
 * Ensures that the help string for the "HELP" command itself always appears at the very end of the list.
 * Returns "400 Bad Request" if additional arguments were supplied.
 * * @param tokens A vector of strings containing the parsed command arguments.
 * @return std::string A formatted string listing all commands and their arguments.
 */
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
/**
 * @brief Retrieves the specific help manual string for the HELP command.
 * * @return std::string A string containing exactly "help\n".
 */
std::string HelpCommand::getHelpString() const {
    return "help\n";
}
