#pragma once
#include "ICommand.h"
#include "IDataRepository.h"

class DeleteCommand : public ICommand {
private:
    IDataRepository& repo; // Dependency Injection

public:
    // Constructor
    DeleteCommand(IDataRepository& r);

    // Overridden methods from ICommand
    std::string execute(const std::vector<std::string>& tokens) override;
    std::string getHelpString() const override;
};