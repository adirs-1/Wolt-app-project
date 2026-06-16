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
        if (!userData.name || !userData.email || !userData.password || !userData.phone || !userData.image) {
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

        // Validation 3.5: Detailed Phone format validation on the server
        const rawPhone = userData.phone.trim();
        const cleanPhone = rawPhone.replace('-', '');

        if (/[^\d-]/.test(rawPhone)) {
            return res.status(400).json({ error: "Phone number can only contain digits and an optional dash." });
        }
        if (!cleanPhone.startsWith('05')) {
            return res.status(400).json({ error: "Phone number must start with '05'." });
        }
        if (cleanPhone.length < 10) {
            return res.status(400).json({ error: "Phone number is too short (must be exactly 10 digits)." });
        }
        if (cleanPhone.length > 10) {
            return res.status(400).json({ error: "Phone number is too long (must be exactly 10 digits)." });
        }
        
        const phoneRegex = /^05\d-?\d{7}$/;
        if (!phoneRegex.test(rawPhone)) {
            return res.status(400).json({ error: "Invalid phone format. Must be 10 digits starting with 05 (e.g., 0521234567 or 054-1234567)." });
        }

        // Validation 4: Strict Geolocation validation on the server (Security check)
        if (userData.lat === undefined || userData.lng === undefined) {
            return res.status(400).json({ error: "Latitude and Longitude are required." });
        }
        
        // Convert to actual Numbers and check validity to prevent server crashes
        const latNum = Number(userData.lat);
        const lngNum = Number(userData.lng);

        if (isNaN(latNum) || latNum < -90 || latNum > 90) {
            return res.status(400).json({ error: "Latitude must be a valid number between -90 and 90." });
        }
        if (isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
            return res.status(400).json({ error: "Longitude must be a valid number between -180 and 180." });
        }

        // Reassign the safely parsed numbers back to the object
        userData.lat = latNum;
        userData.lng = lngNum;

        // Security validation for the 'role' field. 
        // Prevents attackers from sending a custom role like 'admin'.
        if (userData.role && !['regular', 'owner'].includes(userData.role)) {
            return res.status(400).json({ error: "Invalid account type." });
        }

        // If no role is provided (e.g. from an old client), default to 'regular'.
        userData.role = userData.role || 'regular';

        // Validation 5: Check if a user with the same email already exists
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
    },

    /**
     * @description Updates existing fields of a specific user profile (PATCH /api/users/:id)
     */
    updateUser: (req, res) => {
        const userId = req.params.id;
        const updateData = req.body;

        // Prevent updating critical fields
        if (updateData.id || updateData.role || updateData.email) {
            return res.status(400).json({ error: "Cannot update restricted fields like ID, Role, or Email." });
        }

        // ==========================================
        // Allow-listing (Security Filter)
        // ==========================================
        const safeUpdateData = {};

        // Allow updating geographic coordinates with strict server-side validation
        if (updateData.lat !== undefined && updateData.lng !== undefined) {
            const latNum = Number(updateData.lat);
            const lngNum = Number(updateData.lng);

            if (isNaN(latNum) || latNum < -90 || latNum > 90) {
                return res.status(400).json({ error: "Latitude must be a valid number between -90 and 90." });
            }
            if (isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
                return res.status(400).json({ error: "Longitude must be a valid number between -180 and 180." });
            }

            safeUpdateData.lat = latNum;
            safeUpdateData.lng = lngNum;
        } else if (updateData.lat !== undefined || updateData.lng !== undefined) {
            // Edge case: user sends lat without lng or vice-versa
            return res.status(400).json({ error: "Both Latitude and Longitude must be provided together." });
        }

        // Allow updating basic profile details
        if (updateData.name) safeUpdateData.name = updateData.name;
        if (updateData.phone) {
            const rawPhone = updateData.phone.trim();
            const cleanPhone = rawPhone.replace('-', '');

            if (/[^\d-]/.test(rawPhone)) {
                return res.status(400).json({ error: "Phone number can only contain digits and an optional dash." });
            }
            if (!cleanPhone.startsWith('05')) {
                return res.status(400).json({ error: "Phone number must start with '05'." });
            }
            if (cleanPhone.length < 10) {
                return res.status(400).json({ error: "Phone number is too short (must be exactly 10 digits)." });
            }
            if (cleanPhone.length > 10) {
                return res.status(400).json({ error: "Phone number is too long (must be exactly 10 digits)." });
            }
            
            const phoneRegex = /^05\d-?\d{7}$/;
            if (!phoneRegex.test(rawPhone)) {
                return res.status(400).json({ error: "Invalid phone format. Must be 10 digits starting with 05 (e.g., 0521234567 or 054-1234567)." });
            }
            safeUpdateData.phone = updateData.phone;
        }
        
        // Image might be an empty string if the user removes it, so we check for undefined
        if (updateData.image !== undefined) safeUpdateData.image = updateData.image;

        // If the user wants to update their password, we must validate it first
        if (updateData.password) {
            const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
            if (!passwordRegex.test(updateData.password)) {
                return res.status(400).json({ error: "New password must be at least 8 characters long and contain a mix of letters and numbers." });
            }
            safeUpdateData.password = updateData.password;
        }

        // Ensure there is at least one valid field to update
        if (Object.keys(safeUpdateData).length === 0) {
            return res.status(400).json({ error: "No valid fields provided for update." });
        }

        // Update the user in the database
        const updatedUser = UserModel.updateUser(userId, safeUpdateData);

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found." });
        }

        // Strip password before returning the updated profile to the client
        const { password, ...safeUser } = updatedUser;
        return res.status(200).json(safeUser);
    }
};

module.exports = UserController;