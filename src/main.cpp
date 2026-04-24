#include <iostream>
#include <string>
#include <vector>
#include "CommandParser.h"

using namespace std;

int main() {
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
                cout << "valid add command" << endl; // REMOVE THIS LATER ###########
            }
        } 
        else if (command == "recommend") {
            // Valid 'recommend' command must have exactly: command, userid, productid (Total == 3)
            if (tokens.size() == 3) {
                // Recommend logic will go here
                cout << "valid recommend command" << endl; // REMOVE THIS LATER ###########
            }
        }
        else if (command == "help") {
            // Valid 'help' command must stand alone (Total == 1)
            if (tokens.size() == 1) {
                // Print help menu
                cout << "valid help command" << endl; // REMOVE THIS LATER ###########
            }
        }
        
        // Any other command falls through and is silently ignored
    }

    return 0;
}