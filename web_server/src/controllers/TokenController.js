const UserModel = require('../models/UserModel');
const jwt = require('jsonwebtoken'); // For JST

// A secret key used to sign the JWT. 
// In a real production app, this should be in a .env file, not hardcoded!
// Load the environment variables from the .env file into process.env
require('dotenv').config();

const TokenController = {
/**
     * @description Handles user login by verifying credentials and returning a signed JWT
     * @param {Object} req - The Express request object containing the user credentials in the body
     * @param {Object} res - The Express response object used to return the status and the token
     * @returns {Object} JSON response containing the generated JWT or an error message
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

        // If credentials are correct, generate a JWT
        // The payload contains the user's ID
        const payload = {
            id: user.id,
            name: user.name,
            role: user.role || 'regular'
        };

        // Access the secret key securely from the environment variables
        const secretKey = process.env.JWT_SECRET;

        // Sign the token with our secret key and set it to expire in 24 hours
        const token = jwt.sign(payload, secretKey, { expiresIn: '24h' });

        // Return the JWT to the client instead of the raw ID
        return res.status(200).json({ token: token });
    }
};
module.exports = TokenController;