#pragma once
#include <vector>
#include <string>
#include "IDataRepository.h"
#include "RecommendationSystem.h"

// Exercise 1 functions:
void handleAddCommand(const std::vector<std::string>& tokens, IDataRepository& repo);
void handleRecommendCommand(const std::vector<std::string>& tokens, const RecommendationSystem& recSys);
//void handleHelpCommand();

// Exercise 2 new functions:
// The change now is that each time we want to execute a command:
// 1. We call "routeCommand()" which checks which command was called and calls one of the handles.
// 2. Each handler checks the command validty and then executes it 
std::string handlePostCommand(const std::vector<std::string>& tokens, IDataRepository& repo);
std::string handlePatchCommand(const std::vector<std::string>& tokens, IDataRepository& repo);
std::string handleDeleteCommand(const std::vector<std::string>& tokens, IDataRepository& repo);
std::string handleGetCommand(const std::vector<std::string>& tokens, const RecommendationSystem& recSys);
std::string handleHelpCommand();

std::string routeCommand(const std::vector<std::string>& tokens, IDataRepository& repo, const RecommendationSystem& recSys);