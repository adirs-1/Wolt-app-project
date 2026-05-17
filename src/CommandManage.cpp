#include "CommandManage.h"
#include <algorithm>
#include <cctype>
using namespace std;

/**
 * @brief Retrieves the map of all registered commands.
 * * @return const std::map<std::string, std::unique_ptr<ICommand>>& A constant reference to the internal commands map.
 */
const std::map<std::string, std::unique_ptr<ICommand>>& CommandManage::getCommandsMap() const {
    return commands;
}

/**
 * @brief Registers a new command in the command manager.
 * * Validates that the command name is not empty, converts it to uppercase to ensure case-insensitive matching,
 * and stores it in the internal map alongside its executable command object.
 * * @param new_command The string representing the command name (e.g., "POST", "GET").
 * @param command_ptr A unique pointer to the concrete command implementation (ICommand).
 */
void CommandManage::addNewCommand(string new_command, unique_ptr<ICommand> command_ptr) {
    // Edge case: trying to add any empty command
    if (new_command.empty()) return;
    // Convert new_command to only upper letters
    std::transform(new_command.begin(), new_command.end(), new_command.begin(), ::toupper);
    // Add new command to the map
    commands[new_command] = std::move(command_ptr);
}

/**
 * @brief Parses and executes a requested command based on the provided input tokens.
 * * Extracts the command name from the first token, converts it to uppercase, and looks it up 
 * in the registered commands map. If the command exists, it delegates execution to the specific 
 * command object. If the tokens are empty or the command is not found in the registry, it returns a syntax error.
 * * @param tokens A vector of strings where the first element is the command name and subsequent elements are arguments.
 * @return std::string The formatted execution result of the command, or "400 Bad Request\n" if the command is invalid or missing.
 */
string CommandManage::executeCommand(const std::vector<std::string>& tokens) {
    // Edge case: check if command is empty:
    if(tokens.empty()) {
        return "400 Bad Request\n";
    }
    // Extract command name
    string command_name=tokens[0];
    std::transform(command_name.begin(), command_name.end(), command_name.begin(), ::toupper);

    // Search command in map
    auto it = commands.find(command_name); 

    // Edge case: Command does not exist
    if (it == commands.end()) {
        return "400 Bad Request\n";
    }

    // Execute command and return it's output
    return it->second->execute(tokens);
}
