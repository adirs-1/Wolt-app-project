#pragma once
#include "ICommand.h"
#include "IDataRepository.h"

class PostCommand : public ICommand {
private:
    IDataRepository& repo; // Dependency Injection

public:
    // Constructor
    PostCommand(IDataRepository& r);

    // Overridden methods from ICommand
    std::string execute(const std::vector<std::string>& tokens) override;
    std::string getHelpString() const override;
};