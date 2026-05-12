#pragma once
#include <string>
#include <vector>
#include <map>
#include <memory>
#include "ICommand.h"

class CommandManage {
    private:
    std::map<std::string, std::unique_ptr<ICommand>> commands;

    public:
    // Constructor
    CommandManage() = default;

    // Getter for commands
    const std::map<std::string, std::unique_ptr<ICommand>>& getCommandsMap() const;

    // Register a new command
    void addNewCommand(std::string new_command, std::unique_ptr<ICommand> command_ptr);

    // Execute a command
    std::string executeCommand(const std::vector<std::string>& tokens);
};