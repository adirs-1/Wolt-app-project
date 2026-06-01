// Library that can generate unique id
const crypto = require('crypto');

// Our In-Memory database (array)
const users = [];

const UserModel = {
    /**
     * @description Creates a new user in the system and stores it in memory.
     * @param {Object} userData - An object containing the raw data entered by the user (e.g., name, email, password).
     * @returns {Object} The newly created user object, including the generated unique ID.
     */
    createUser: (userData) => {
        // Create new user object
        // Random a user id and unload user data to the object
        const newUser = {
            ...userData,
            id: crypto.randomUUID()
        }
        // Save the user in the memory
        users.push(newUser);
        return newUser
    },
    
    /**
     * @description Searches for a user in the database using their unique ID.
     * @param {string} id - The unique UUID string of the user to find.
     * @returns {Object|undefined} The user object if found, or undefined if no matching user exists.
     */
    findUserById: (id) => {
        return users.find(user => user.id === id);
    },

    /**
     * @description Searches for a user in the database using their email address.
     * @param {string} email - The email address of the user to find.
     * @returns {Object|undefined} The user object if found, or undefined if no user with this email exists.
     */
    findUserByUserEmail: (email) => {
        return users.find(user => user.email === email)
    }
};
// Export this file so other files (controllers) could use it
module.exports = UserModel;