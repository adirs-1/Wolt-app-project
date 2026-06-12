import React, { useState, useRef } from 'react';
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

  /**
   * @description Handles the search bar submission on Enter key
   */
  function handleSearch(e) {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  /**
   * @description Logs the user out by clearing all auth data from memory
   */
  function handleLogout() {
    // Clear our secure token
    localStorage.removeItem('jwt_token');
    
    // Clear the teammate's legacy variables to prevent bugs
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    
    // Redirect to login page
    navigate('/login');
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
            <div className="nav-avatar" title={user?.name || 'User'}>
              {user?.imageUrl
                ? <img src={user.imageUrl} alt="avatar" />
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
// import React from 'react';
// // Importing the routing components from the library
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// import Register from './components/Register'; // Importing the Register component we built earlier
// import Login from './components/Login';
// import HomePage from './components/HomePage';
// import ProtectedRoute from './components/ProtectedRoute';
// import Header from './components/Header';
// /**
//  * @description The root component of the React application. It acts as the main container.
//  * @returns {JSX.Element} The main layout and active screens of the app
//  */
// const App = () => {
// return (
//         // BrowserRouter wraps our app and gives it the ability to read the URL
//         <BrowserRouter>
//         <div className="bg-body text-body min-vh-100">
//             {/* Place the Header BEFORE the Routes. This ensures the Header is always visible on every screen. */}
//             <Header />
//             {/* Routes acts like a switchboard. It looks at all the Route children and picks the one that matches the URL */}
//             <Routes>
//                 {/* When the URL ends with /login, render the Login component */}
//                 <Route path="/login" element={<Login />} />
                
//                 {/* When the URL ends with /register, render the Register component */}
//                 <Route path="/register" element={<Register />} />
                
//                 {/* The Home route is now PROTECTED. 
//                   We wrap the HomePage inside the ProtectedRoute. 
//                 */}
//                 <Route 
//                     path="/home" 
//                     element={
//                         <ProtectedRoute>
//                             <HomePage />
//                         </ProtectedRoute>
//                     } 
//                 />

//                 {/* Default route changed: If going to root (/), send to /home instead of login. 
//                     The ProtectedRoute will decide if they actually get to see home, or get kicked to login. */}
//                 <Route path="/" element={<Navigate to="/home" />} />
                
//                 <Route path="*" element={<Navigate to="/login" />} />
//                 {/* Catch-all route: If the user types a URL that doesn't exist, redirect to login (or a 404 page) */}
//                 <Route path="*" element={<Navigate to="/login" />} />
//             </Routes>
//         </div>
//         </BrowserRouter>
//     );
// };

// export default App;