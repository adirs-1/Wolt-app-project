const UserModel = require('../models/UserModel');

const TokenController = {
    /**
     * @description Handles user login by verifying credentials and returning the user ID
     */
    login: (req, res) => {
        // The data the user entered
        const credentials = req.body;
        // Edge case: Check if user entered email
        if (!credentials.email) {
            return res.status(400).json({ error: "Email is required" });
        }
        // Edge case: Check if user entered password
        if (!credentials.password) {
            return res.status(400).json({ error: "Password is required" });
        }
        // Search for the user in the data base
        const user = UserModel.findUserByUserEmail(credentials.email);

        // Edge case: user not found
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        // Edge case: if user was found, check if the password he entered matches the password in the data base
        if (user.password !== credentials.password) {
            return res.status(401).json({ error: "Incorrect password" });
        }
        // Return the id
        return res.status(200).json({ id: user.id });
    }
};
module.exports = TokenController;