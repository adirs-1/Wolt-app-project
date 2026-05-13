#pragma once
#include "ICommand.h"
#include "IDataRepository.h"
#include "RecommendationSystem.h"

class GetCommand : public ICommand {
private:
    IDataRepository& repo;
    const RecommendationSystem& recSys;

public:
    // Constructor requires both dependencies
    GetCommand(IDataRepository& r, const RecommendationSystem& rs);

    // Overridden methods from ICommand
    std::string execute(const std::vector<std::string>& tokens) override;
    std::string getHelpString() const override;
};