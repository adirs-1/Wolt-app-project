#include <gtest/gtest.h>
#include <map>
#include <memory>
#include "../src/HelpCommand.h"
#include "../src/CommandManage.h"
#include "../src/PostCommand.h"
#include "../src/FileDataRepository.h"

// No file manipulation needed for HELP, standard tests are fine

// Test 1: HELP returns the correct string format for registered commands
TEST(HelpCommandTest, ReturnsAllHelpStrings) {
    FileDataRepository repo("dummy.txt");
    CommandManage manager;
    
    manager.addNewCommand("POST", std::make_unique<PostCommand>(repo));
    manager.addNewCommand("HELP", std::make_unique<HelpCommand>(manager.getCommandsMap()));
    
    std::string response = manager.executeCommand({"HELP"});
    
    EXPECT_TRUE(response.find("POST") != std::string::npos);
    // Help must always be the last word
    EXPECT_TRUE(response.find("help\n") == response.length() - 5);
}

// Test 2: HELP fails if extra arguments are provided
TEST(HelpCommandTest, HelpFailsWithExtraArguments) {
    std::map<std::string, std::unique_ptr<ICommand>> commands;
    HelpCommand cmd(commands);
    
    std::string response = cmd.execute({"HELP", "EXTRA"});
    
    EXPECT_EQ(response, "400 Bad Request\n");
}

// Test 3: HELP works even if it is the only command in the system
TEST(HelpCommandTest, HelpWorksWhenIsolated) {
    std::map<std::string, std::unique_ptr<ICommand>> commands;
    // Injecting itself just to simulate the state
    commands["HELP"] = std::make_unique<HelpCommand>(commands);
    
    HelpCommand cmd(commands);
    std::string response = cmd.execute({"HELP"});
    
    EXPECT_EQ(response, "help\n");
}