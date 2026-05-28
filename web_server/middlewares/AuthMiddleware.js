const UserModel = require('../models/UserModel');

const AuthMiddleware = {
    /**
     * @description Express middleware to enforce authentication by checking the user ID in the HTTP headers.
     * @param {Object} req - The Express request object.
     * @param {Object} res - The Express response object.
     * @param {Function} next - The Express next middleware function to pass control to the Controller.
     * @returns {Object|void} 401 Unauthorized if auth fails, otherwise calls next().
     */
    requireAuth: (req, res, next) => {
        // 1. Extract the user ID from the HTTP headers (we expect a custom header named 'x-user-id')
        // Express automatically converts all header keys to lowercase.
        const userId = req.headers['x-user-id'];

        // 2. Edge case: The client did not send the header at all
        if (!userId) {
            return res.status(401).json({ error: "Unauthorized: Missing x-user-id header" });
        }

        // 3. Edge case: The header is present, but does this user actually exist in our memory?
        const user = UserModel.findUserById(userId);
        
        if (!user) {
            return res.status(401).json({ error: "Unauthorized: Invalid user ID" });
        }

        // 4. Success! Attach the valid user ID directly to the request object.
        // This is a powerful Express pattern: the Controller will now be able to read req.userId
        req.userId = userId;

        // 5. Pass control to the next stage (the Controller)
        next();
    }
};

module.exports = AuthMiddleware;