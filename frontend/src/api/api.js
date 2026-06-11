// Central API utility.
// Reads the userId stored after login and attaches it as x-user-id header
// on every request so protected routes (orders) work automatically.
// Person 1 stores userId in localStorage after POST /api/tokens succeeds.

async function apiFetch(path, options = {}) {
  const userId = localStorage.getItem('userId');
  const headers = {
    'Content-Type': 'application/json',
    ...(userId ? { 'x-user-id': userId } : {}),
    ...(options.headers || {}),
  };
  return fetch(path, { ...options, headers });
}

const api = {
  get:    (path)        => apiFetch(path),
  post:   (path, body)  => apiFetch(path, { method: 'POST',   body: JSON.stringify(body) }),
  patch:  (path, body)  => apiFetch(path, { method: 'PATCH',  body: JSON.stringify(body) }),
  delete: (path)        => apiFetch(path, { method: 'DELETE' }),
};

export default api;