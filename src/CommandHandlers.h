#pragma once
#include <vector>
#include <string>
#include "IDataRepository.h"
#include "RecommendationSystem.h"

// Function declarations
void handleAddCommand(const std::vector<std::string>& tokens, IDataRepository& repo);
void handleRecommendCommand(const std::vector<std::string>& tokens, const RecommendationSystem& recSys);
void handleHelpCommand();