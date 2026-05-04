#include <iostream>
#include <string>
#include <vector>
#include "CommandParser.h"
#include "IDataRepository.h"
#include "FileDataRepository.h"
#include "RecommendationSystem.h"
#include "CommandHandlers.h"

using namespace std;

int main() {
    // 1. Create the data repository BEFORE the loop
    FileDataRepository repo("data/user_views.txt");

    // 2. Create the recommendation system.
    // The constructor expects a pointer (*), so we use the Address-Of operator (&) 
    // to pass the physical memory address of the 'repo' object.
    RecommendationSystem recSystem(&repo);

    string line;
    
    // Infinite loop reading lines from standard input
    while (getline(cin, line)) {
        
        vector<string> tokens = CommandParser::parseCommandLine(line);
        
        // Ignore empty lines or invalid commands (e.g., lines with tabs)
        if (tokens.empty()) {
            continue;
        }

        const string& command = tokens[0];

        // Route the command based on the first token
        if (command == "add") {
            // Valid 'add' command must have: command, userid, and at least 1 productid (Total >= 3)
            if (tokens.size() >= 3) {
                // Add logic will go here
                handleAddCommand(tokens, repo);
            }
        } 
        else if (command == "recommend") {
            // Valid 'recommend' command must have exactly: command, userid, productid (Total == 3)
            if (tokens.size() == 3) {
                // Recommend logic will go here
                handleRecommendCommand(tokens, recSystem);
            }
        }
        else if (command == "help") {
            // Valid 'help' command must stand alone (Total == 1)
            if (tokens.size() == 1) {
                // Print help menu
                handleHelpCommand();
            }
        }
        // Any other command falls through and is silently ignored
    }

    return 0;
}