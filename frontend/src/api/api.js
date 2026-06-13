import { getUserFromToken } from '../utils/auth';

const BASE_URL = 'http://localhost:8000';
const getToken = () => localStorage.getItem('jwt_token');

/**
 * @description Helper function to build headers dynamically
 */
const getHeaders = () => {
    const headers = { 'Content-Type': 'application/json' };
    const token = getToken();
    const user = getUserFromToken();

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    // Backward compatibility for controllers expecting the raw ID header
    if (user && user.id) {
        headers['x-user-id'] = user.id;
    }
    return headers;
};

const api = {
    get: async (endpoint) => {
        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'GET',
            headers: getHeaders()
        });
    },

    post: async (endpoint, body) => {
        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(body)
        });
    },

    delete: async (endpoint) => {
        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
    },

    patch: async (endpoint, body) => {
        return fetch(`${BASE_URL}${endpoint}`, {
            method: 'PATCH',
            headers: getHeaders(),
            body: JSON.stringify(body)
        });
    }
};

export default api;