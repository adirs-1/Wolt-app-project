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
    requireAuth: (req, res, next) => {
        // 1. Extract the Authorization header (JWT standard)
        const authHeader = req.headers['authorization'];

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
        }

        // 2. Extract the actual token string
        const token = authHeader.split(' ')[1];

        try {
            // 3. Verify the token using our secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // 4. Check if the user still exists in our memory (e.g., in case the server restarted)
            const user = UserModel.findUserById(decoded.id);
            if (!user) {
                return res.status(401).json({ error: "Unauthorized: Session expired or user deleted." });
            }

            // 5. Success! Attach the decoded user ID to the request
            req.userId = decoded.id;

            // 6. Pass control to the Controller
            next();
        } catch (error) {
            return res.status(401).json({ error: "Unauthorized: Token verification failed." });
        }
    }
};

module.exports = AuthMiddleware;