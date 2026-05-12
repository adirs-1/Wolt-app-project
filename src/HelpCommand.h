#pragma once
#include "ICommand.h"
#include <map>
#include <memory>

class HelpCommand : public ICommand {
private:
    // Reference to the map containing all registered commands in the system
    const std::map<std::string, std::unique_ptr<ICommand>>& allCommands;

public:
    // Constructor
    HelpCommand(const std::map<std::string, std::unique_ptr<ICommand>>& commands);

    // Overridden methods from ICommand
    std::string execute(const std::vector<std::string>& tokens) override;
    std::string getHelpString() const override;
};