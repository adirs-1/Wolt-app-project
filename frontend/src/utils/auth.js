/**
 * @description Extracts the user ID from the stored JWT token.
 * @returns {string|null} The user ID if token exists and is valid, otherwise null.
 */
export const getUserIdFromToken = () => {
    // 1. Fetch the token from the browser's memory
    const token = localStorage.getItem('jwt_token');
    
    // 2. If no token exists, the user is definitely not logged in
    if (!token) return null;

    try {
        // 3. A JWT is split into 3 parts by dots. The payload is the second part (index 1).
        const payloadBase64 = token.split('.')[1];
        
        // 4. Decode the Base64 string into a regular JSON text string
        // Note: atob() is a built-in browser function for decoding Base64 format
        const payloadJson = atob(payloadBase64);
        
        // 5. Parse the JSON text string back into a real JavaScript object
        const payload = JSON.parse(payloadJson);
        
        // 6. Return the user ID that the Node.js server packed into this token
        return payload.id;
    } catch (error) {
        // If the token is corrupted or malformed, fail gracefully
        console.error('Failed to decode JWT token', error);
        return null;
    }
};

/**
 * @description Extracts the entire decoded payload from the JWT token.
 * This is useful for getting the user's name, email, and other profile details.
 * @returns {Object|null} The parsed JSON object of the token's payload.
 */
export const getUserFromToken = () => {
    // 1. Fetch the token from memory
    const token = localStorage.getItem('jwt_token');
    if (!token) return null;

    try {
        // 2. Extract the middle part (payload)
        const payloadBase64 = token.split('.')[1];
        
        // 3. Decode from Base64 and parse to a JavaScript Object
        // This will return an object like: { id: "123", name: "Itay", email: "..." }
        return JSON.parse(atob(payloadBase64));
    } catch (error) {
        return null;
    }
};