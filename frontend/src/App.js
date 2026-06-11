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

// ─── STUB PAGES ─────────────────────────────────────────────────────────────
// itay will delete these two stubs and add the real Login / Register pages.
function LoginPageStub() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-secondary)' }}>
      <h2 style={{ color: 'var(--text-primary)' }}>Login Page</h2>
      <p>itay implements this.</p>
    </div>
  );
}
function RegisterPageStub() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px', color: 'var(--text-secondary)' }}>
      <h2 style={{ color: 'var(--text-primary)' }}>Register Page</h2>
      <p>itay implements this.</p>
    </div>
  );
}
// ─────────────────────────────────────────────────────────────────────────────

// Redirects to /login when the user is not authenticated.
function ProtectedRoute({ children }) {
  const userId = localStorage.getItem('userId');
  return userId ? children : <Navigate to="/login" replace />;
}

// ─── TOP NAV ─────────────────────────────────────────────────────────────────
// itay will replace this with their full TopMenu component.
// It already wires the theme toggle and search so both persons can see it work.
function TopNav({ theme, onToggleTheme }) {
  const navigate  = useNavigate();
  const searchRef = useRef(null);      // useRef: focuses the input on '/' keypress
  const user      = JSON.parse(localStorage.getItem('user') || 'null');
  const userId    = localStorage.getItem('userId');

  function handleSearch(e) {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  function handleLogout() {
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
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
        {userId && (
          <span className="nav-orders-link" onClick={() => navigate('/orders')}>
            My Orders
          </span>
        )}

        <button className="theme-btn" onClick={onToggleTheme} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {userId ? (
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
            <button className="nav-btn filled" onClick={() => navigate('/register')}>Register</button>
          </>
        )}
      </div>
    </nav>
  );
}
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  const [theme, setTheme] = useState(savedTheme);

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
          <Route path="/orders"          element={
            <ProtectedRoute><OrderHistoryPage /></ProtectedRoute>
          } />

          {/*  itay replaces these two routes with real components */}
          <Route path="/login"    element={<LoginPageStub />} />
          <Route path="/register" element={<RegisterPageStub />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  );
}
