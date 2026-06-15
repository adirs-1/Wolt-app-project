import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import our isolated components
import ProtectedRoute      from './components/ProtectedRoute';
import TopNav              from './components/TopNav';

// Import Pages
import HomePage            from './pages/HomePage';
import RestaurantMenuPage  from './pages/RestaurantMenuPage';
import SearchResultsPage   from './pages/SearchResultsPage';
import OrderHistoryPage    from './pages/OrderHistoryPage';
import Login               from './components/Login';
import Register            from './components/Register';
import ProfilePage         from './pages/ProfilePage';

// Import the actual My Restaurants Page that we just created
import MyRestaurantsPage   from './pages/MyRestaurantsPage';

/**
 * @description The root application component managing theme and routing.
 */
export default function App() {
  // Logic: Force 'dark' mode as the absolute default for new users.
  // If the user hasn't actively saved a theme before, it defaults to 'dark'.
  const savedTheme = localStorage.getItem('theme') || 'dark';
  const [theme, setTheme] = useState(savedTheme);

  // Apply the theme to the body immediately on mount so CSS variables kick in
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    // Explicitly save the default state to localStorage just in case it's a first-time visit
    localStorage.setItem('theme', theme);
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }

  return (
    <Router>
      <TopNav theme={theme} onToggleTheme={toggleTheme} />
      <main className="main-content">
        <Routes>
          <Route path="/"                element={<HomePage />} />
          <Route path="/restaurants/:id" element={<RestaurantMenuPage />} />
          <Route path="/search"          element={<SearchResultsPage />} />
          
          <Route path="/orders" element={
            <ProtectedRoute>
              <OrderHistoryPage />
            </ProtectedRoute>
          } />

          {/* Protected Route for the owner's restaurant management page. 
              Now points directly to our new MyRestaurantsPage component! */}
          <Route path="/my-restaurants" element={
            <ProtectedRoute>
              <MyRestaurantsPage />
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />

          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Bridge routes and catch-all */}
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*"     element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  );
}