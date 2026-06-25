const UserModel = require('../models/UserModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const AuthMiddleware = {
    /**
     * @description Express middleware to enforce authentication by checking the user ID in the HTTP headers.
     * @param {Object} req - The Express request object.
     * @param {Object} res - The Express response object.
     * @param {Function} next - The Express next middleware function to pass control to the Controller.
     * @returns {Object|void} 401 Unauthorized if auth fails, otherwise calls next().
     */

    requireAuth: async (req, res, next) => { 
        const authHeader = req.headers['authorization'];

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
        }

        // Extract the actual token string
        const token = authHeader.split(' ')[1];

        try {
            // Verify the token using our secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Check if the user still exists in MongoDB
            const user = await UserModel.findById(decoded.id);
            if (!user) {
                return res.status(401).json({ error: "Unauthorized: Session expired or user deleted." });
            }

            // Attach the decoded user ID to the request in case of sucsess
            req.userId = decoded.id;

            // Pass control to the Controller
            next();
        } catch (error) {
            // Log the exact error to the console for easier debugging
            console.error('Auth Error:', error.message);
            return res.status(401).json({ error: "Unauthorized: Token verification failed." });
        }
    }
};

module.exports = AuthMiddleware;