import { BASE_URL } from '../config';

// module level token so we dont pass it into every call
let authToken = null;
let authUserId = null;

export function setAuthToken(token, userId) {
  authToken = token;
  authUserId = userId;
}

function getHeaders() {
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  if (authUserId) {
    headers['x-user-id'] = authUserId;
  }
  return headers;
}

const api = {
  get: (endpoint) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: getHeaders(),
    }),

  post: (endpoint, body) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(body),
    }),

  patch: (endpoint, body) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(body),
    }),

  delete: (endpoint) =>
    fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: getHeaders(),
    }),
};

export default api;
