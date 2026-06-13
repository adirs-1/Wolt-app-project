import React, { useState, useRef, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import HomePage            from './pages/HomePage';
import RestaurantMenuPage  from './pages/RestaurantMenuPage';
import SearchResultsPage   from './pages/SearchResultsPage';
import OrderHistoryPage    from './pages/OrderHistoryPage';
import Login from './components/Login';
import Register from './components/Register';
import { getUserFromToken } from './utils/auth';
import api from './api/api';
/**
 * @description A wrapper component that protects private routes.
 * It now checks for the secure JWT token Redirects to /login when the user is not authenticated.
 */
function ProtectedRoute({ children }) {
  // Retrieve the secure token from local storage  
  const token = localStorage.getItem('jwt_token');
  // If the token exists, render the page. Otherwise, redirect to login.
  return token ? children : <Navigate to="/login" replace />;
}

// ─── TOP NAV ─────────────────────────────────────────────────────────────────
/**
 * @description The top navigation bar of the application. 
 * Integrated with JWT logic for conditional rendering of auth buttons.
 */
function TopNav({ theme, onToggleTheme }) {
  const navigate  = useNavigate();
  const searchRef = useRef(null);      // useRef: focuses the input on '/' keypress
  const user = getUserFromToken();
  // If 'user' exists, it means the token exists and is valid
  const token = localStorage.getItem('jwt_token'); // Determine if the user is logged in by checking the JWT token
  const [userImage, setUserImage] = useState(null); // State to hold the user's fetched profile image

    /**
   * @description Logs the user out by clearing all auth data from memory
   */
  function handleLogout() {
    // Clear our secure token
    localStorage.removeItem('jwt_token');
    
    // Clear the teammate's legacy variables to prevent bugs
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    // Clear the image state
    setUserImage(null);
    // Redirect to login page
    navigate('/login');
  }

  // Fetch the full user profile (including the large Base64 image) from the server
  // We do this instead of storing it in the JWT to prevent Token/Header bloat.
  useEffect(() => {
    if (user && user.id) {
      api.get(`/api/users/${user.id}`)
.then(res => {
          // If the server says the user does not exist (e.g., server was reset)
          // or the token is unauthorized, we forcefully log the user out!
          if (res.status === 404 || res.status === 401) {
            handleLogout();
            throw new Error("Ghost session detected. User wiped from DB. Logging out.");
          }
          if (!res.ok) {
             throw new Error("Network response was not ok");
          }
          return res.json();
        })
        .then(data => {
          if (data && data.image) {
            setUserImage(data.image);
          }
        })
        .catch(err => console.error("Session validation failed:", err));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  /**
   * @description Handles the search bar submission on Enter key
   */
  function handleSearch(e) {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  return (
    <nav className="top-nav">
      <span className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        Wolt
      </span>

      <div className="nav-search-wrapper">
        <span className="nav-search-icon">🔍</span>
        <input
          ref={searchRef}
          className="nav-search-input"
          placeholder="Search restaurants or dishes…"
          onKeyDown={handleSearch}
        />
      </div>

      <div className="nav-right">
        {/* Show "My Orders" only if the secure token exists */}
        {token && (
          <span className="nav-orders-link" onClick={() => navigate('/orders')}>
            My Orders
          </span>
        )}

        <button className="theme-btn" onClick={onToggleTheme} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* If token exists show Avatar and Logout, otherwise show Login/Register */}
        {token ? (
          <>
            {/* Display the asynchronously fetched userImage */}
            <div className="nav-avatar" title={user?.name || 'User'}>
              {userImage
                ? <img src={userImage} alt="avatar" />
                : (user?.name?.[0] || '?').toUpperCase()}
            </div>
            <button className="nav-btn" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <button className="nav-btn" onClick={() => navigate('/login')}>Log in</button>
            <button className="nav-btn filled" onClick={() => navigate('/register')}>Sign up</button>
          </>
        )}
      </div>
    </nav>
  );
}
// ─────────────────────────────────────────────────────────────────────────────
/**
 * @description The root application component managing theme and routing
 */
export default function App() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  const [theme, setTheme] = useState(savedTheme);

/**
   * @description Toggles between light and dark themes
   */
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
  }

  // Apply theme to body so CSS variables kick in for every component.
  document.body.setAttribute('data-theme', theme);

  return (
    <Router>
      <TopNav theme={theme} onToggleTheme={toggleTheme} />
      <main className="main-content">
        <Routes>
          <Route path="/"                element={<HomePage />} />
          <Route path="/restaurants/:id" element={<RestaurantMenuPage />} />
          <Route path="/search"          element={<SearchResultsPage />} />
          {/* Protected route for orders */}
          <Route path="/orders"          element={
            <ProtectedRoute><OrderHistoryPage /></ProtectedRoute>
          } />

          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Bridge route: If our Login redirects to /home, send it to / */}
          <Route path="/home" element={<Navigate to="/" replace />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  );
}