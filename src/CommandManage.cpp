#include "CommandManage.h"
#include <algorithm>
#include <cctype>
using namespace std;

// Getter for commands
const std::map<std::string, std::unique_ptr<ICommand>>& CommandManage::getCommandsMap() const {
    return commands;
}

void CommandManage::addNewCommand(string new_command, unique_ptr<ICommand> command_ptr) {
    // Convert new_command to only upper letters
    std::transform(new_command.begin(), new_command.end(), new_command.begin(), ::toupper);
    // Add new command to the map
    commands[new_command] = std::move(command_ptr);
}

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
