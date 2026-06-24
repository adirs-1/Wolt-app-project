const UserModel = require('../models/UserModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const TokenController = {
    /**
     * @description Authenticates a user and generates a JWT token (POST /api/tokens)
     */
    login: async (req, res) => {
        const credentials = req.body;
        
        if (!credentials.email) return res.status(400).json({ error: "Email is required" });
        if (!credentials.password) return res.status(400).json({ error: "Password is required" });
        
        try {
            // Ask MongoDB to find one user with this specific email
            const user = await UserModel.findOne({ email: credentials.email });

            // Edge case: user not found
            if (!user) return res.status(404).json({ error: "User not found" });
            
            // Edge case: incorrect password
            if (user.password !== credentials.password) return res.status(401).json({ error: "Incorrect password" });

            // Create the payload for the JWT
            const payload = {
                id: user.id, // Mongoose virtual 'id'
                name: user.name,
                role: user.role
            };

            const secretKey = process.env.JWT_SECRET;
            const token = jwt.sign(payload, secretKey, { expiresIn: '24h' });

            return res.status(200).json({ token: token });
        } catch (error) {
            return res.status(500).json({ error: "Server error during login" });
        }
    }
};

module.exports = TokenController;