import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { getUserFromToken } from '../utils/auth';
import api from '../api/api';
import LocationPicker from './LocationPicker';

/**
 * @description The top navigation bar of the application.
 * Manages search, theme toggling, user avatar fetching, and the location picker.
 * @param {Object} props
 * @param {string} props.theme - Current theme ('light' or 'dark')
 * @param {Function} props.onToggleTheme - Function to toggle the theme
 */
export default function TopNav({ theme, onToggleTheme }) {
  const navigate  = useNavigate();
  const searchRef = useRef(null);      
  
  const user = getUserFromToken();
  const token = localStorage.getItem('jwt_token');

  const [userImage, setUserImage] = useState(null);
  
  // States to pass down to the LocationPicker
  const [dbLat, setDbLat] = useState(undefined);
  const [dbLng, setDbLng] = useState(undefined);

  function handleLogout() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    setUserImage(null);
    setDbLat(undefined);
    setDbLng(undefined);
    navigate('/login');
  }
  
// Fetch the full user profile including Image and Location from the server
  useEffect(() => {
    // Wrapped the fetch logic in a function so we can call it dynamically
    function fetchUserProfile() {
      if (!user || !user.id) return;
      
      api.get(`/api/users/${user.id}`)
        .then(res => {
          if (res.status === 404 || res.status === 401) {
            handleLogout();
            throw new Error("Ghost session detected. User wiped from DB. Logging out.");
          }
          if (!res.ok) throw new Error("Network response was not ok");
          return res.json();
        })
        .then(data => {
          if (data && data.image) {
            setUserImage(data.image);
          }
          if (data && data.lat !== undefined && data.lng !== undefined) {
            setDbLat(data.lat);
            setDbLng(data.lng);
          }
        })
        .catch(err => console.error("Session validation failed:", err));
    }

    // 1. Run it immediately when the component mounts
    fetchUserProfile();

    // 2. Add an event listener to re-run it whenever the location is updated globally
    window.addEventListener('userLocationChanged', fetchUserProfile);

    // 3. Cleanup function: remove the listener when the component unmounts to prevent memory leaks
    return () => {
      window.removeEventListener('userLocationChanged', fetchUserProfile);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  function handleSearch(e) {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
    }
  }

  return (
    <nav className="top-nav">
      <div className="d-flex align-items-center">
        <span className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer', marginRight: '20px' }}>
          Wolt
        </span>

        {/* Clean modular usage of the LocationPicker component */}
        {token && user && (
          <LocationPicker 
            userId={user.id} 
            initialLat={dbLat} 
            initialLng={dbLng} 
          />
        )}
      </div>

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
        {token && (
          <span className="nav-orders-link" onClick={() => navigate('/orders')}>
            My Orders
          </span>
        )}

        <button className="theme-btn" onClick={onToggleTheme} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {token ? (
          <>
            {/* NEW (Mission 5): 
              Made the avatar clickable so it navigates the user to their profile page.
              Added inline style { cursor: 'pointer' } to show it's clickable.
              Changed title to hint the action.
            */}
            <div 
              className="nav-avatar" 
              title="Go to profile" 
              onClick={() => navigate('/profile')}
              style={{ cursor: 'pointer' }}
            >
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