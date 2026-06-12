// Central API utility.
// Reads the userId stored after login and attaches it as x-user-id header
// on every request so protected routes (orders) work automatically.
// Person 1 stores userId in localStorage after POST /api/tokens succeeds.

// async function apiFetch(path, options = {}) {
//   const userId = localStorage.getItem('userId');
//   const headers = {
//     'Content-Type': 'application/json',
//     ...(userId ? { 'x-user-id': userId } : {}),
//     ...(options.headers || {}),
//   };
//   return fetch(path, { ...options, headers });
// }

// const api = {
//   get:    (path)        => apiFetch(path),
//   post:   (path, body)  => apiFetch(path, { method: 'POST',   body: JSON.stringify(body) }),
//   patch:  (path, body)  => apiFetch(path, { method: 'PATCH',  body: JSON.stringify(body) }),
//   delete: (path)        => apiFetch(path, { method: 'DELETE' }),
// };

// export default api;

/**
 * @description Base URL for our Node.js server.
 * Note: Docker-compose maps internal port 5000 to external port 8000.
 */
const BASE_URL = 'http://localhost:8000';

/**
 * @description Helper function to retrieve the secure JWT token from local storage.
 * @returns {string|null} The JWT token, or null if the user is not logged in.
 */
const getToken = () => localStorage.getItem('jwt_token');

/**
 * @description A global utility object for making HTTP requests to the backend.
 * It automatically injects the Authorization header with the JWT token for every request.
 */
const api = {
    /**
     * @description Performs a GET request
     * @param {string} endpoint - The API route (e.g., '/api/restaurants')
     * @returns {Promise<Response>} The fetch Response object
     */
    get: async (endpoint) => {
        const token = getToken();
        const headers = {
            'Content-Type': 'application/json'
        };
        
        // If the user is logged in, attach the JWT token
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'GET',
            headers: headers
        });
    },

    /**
     * @description Performs a POST request with a JSON body
     * @param {string} endpoint - The API route
     * @param {Object} body - The data to send to the server
     * @returns {Promise<Response>} The fetch Response object
     */
    post: async (endpoint, body) => {
        const token = getToken();
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(body)
        });
    },

    /**
     * @description Performs a DELETE request
     * @param {string} endpoint - The API route
     * @returns {Promise<Response>} The fetch Response object
     */
    delete: async (endpoint) => {
        const token = getToken();
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'DELETE',
            headers: headers
        });
    },

    /**
     * @description Performs a PATCH request to update existing data
     * @param {string} endpoint - The API route
     * @param {Object} body - The updated data
     * @returns {Promise<Response>} The fetch Response object
     */
    patch: async (endpoint, body) => {
        const token = getToken();
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'PATCH',
            headers: headers,
            body: JSON.stringify(body)
        });
    }
};

export default api;