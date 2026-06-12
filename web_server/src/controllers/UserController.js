const UserModel = require('../models/UserModel');
// We must import jsonwebtoken to generate a token upon successful registration
const jwt = require('jsonwebtoken');

const UserController = {
    /**
     * @description Handles the registration of a new user (POST /api/users)
     */
    registerUser: (req,res) => {
        // The data of the user in JSON format
        const userData = req.body;

        // Validation 1: Check if any mandatory field is missing (Security check)
        if (!userData.name || !userData.email || !userData.password || !userData.phone || !userData.imageUrl) {
            return res.status(400).json({ error: "All fields are required, including Image." });
        }

        // Validation 2: Email format validation using Regex on the server
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            return res.status(400).json({ error: "Invalid email format." });
        }

        // Validation 3: Password complexity validation on the server
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if (!passwordRegex.test(userData.password)) {
            return res.status(400).json({ error: "Password must be at least 8 characters long and contain a mix of letters and numbers." });
        }
        // Security validation for the 'role' field. 
        // Prevents attackers from sending a custom role like 'admin'.
        if (userData.role && !['regular', 'owner'].includes(userData.role)) {
            return res.status(400).json({ error: "Invalid account type." });
        }

        // If no role is provided (e.g. from an old client), default to 'regular'.
        userData.role = userData.role || 'regular';

        // Validation 4: Check if a user with the same email already exists
        const existingUser = UserModel.findUserByUserEmail(userData.email);
        if (existingUser) {
            return res.status(400).json({ error: "User with this email already exists." });
        }

        // If everything is valid we create user (using the function inside modles)
        const newUser = UserModel.createUser(userData);
        // Strip password before sending response
        const { password, ...safeUser } = newUser;
        // --- Auto-Login Logic ---
        // Create the payload for the JWT using the new user's generated ID and Name
        const payload = {
            id: newUser.id,
            name: newUser.name,
            role: newUser.role
        };

        // Access the secret key from the Docker environment variables
        const secretKey = process.env.JWT_SECRET;

        // Generate the token valid for 24 hours
        const token = jwt.sign(payload, secretKey, { expiresIn: '24h' });

        // Return 201 Created status, the stripped user object, AND the login token
        return res.status(201).json({ 
            user: safeUser, 
            token: token 
        });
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