const UserModel = require('../models/UserModel');

const UserController = {
    /**
     * @description Handles the registration of a new user (POST /api/users)
     */
    registerUser: (req,res) => {
        // The data of the user in JSON format
        const userData = req.body;

        // Check if there is no name
        if(!userData.name) {
            return res.status(400).json({ error: "Name is required" });
        }
        // Check if there is no email
        if(!userData.email) {
            return res.status(400).json({ error: "Email is required" });
        }
        // Check if there is no password
        if(!userData.password) {
            return res.status(400).json({ error: "Password is required" });
        }
        // Check if there is no Phone
        if(!userData.phone) {
            return res.status(400).json({ error: "Phone is required" });
        }
        // Check if a user with the same email already exists:
        const existingUser = UserModel.findUserByUserEmail(userData.email);
        if (existingUser) {
            return res.status(400).json({ error: "User with this email already exists" });
        }

        // If everything is valid we create user (using the function inside modles)
        const newUser = UserModel.createUser(userData);
        // Strip password before sending response
        const { password, ...safeUser } = newUser;
        return res.status(201).json(safeUser);
    },

    /**
     * @description Fetches a user's details by their ID (GET /api/users/:id)
     */
    getUserById: (req, res) => {
        // Get id from the user request
        const userId = req.params.id;
        // Find user by Id (using the function inside modles)
        const user = UserModel.findUserById(userId);

        // Edge case: user does not exist
        if(!user) {
            return res.status(404).json({ error: "User not found" });
        }
        // Strip password before sending response
        const { password, ...safeUser } = user;
        return res.status(200).json(safeUser);
    }
};

module.exports = UserController;