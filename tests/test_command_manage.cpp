#include <gtest/gtest.h>
#include "../src/CommandManage.h"
#include "../src/HelpCommand.h"

TEST(CommandManageTest, IgnoresEmptyCommandName) {
    CommandManage manager;
    std::map<std::string, std::unique_ptr<ICommand>> dummyMap;
    
    // Test 1: Trying to add an empty command string
    manager.addNewCommand("", std::make_unique<HelpCommand>(dummyMap));
    
    // Test 2: Verify the map is still empty
    EXPECT_TRUE(manager.getCommandsMap().empty());
}