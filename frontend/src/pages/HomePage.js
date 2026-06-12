import React, { useState, useEffect, useRef } from 'react';
import RestaurantCard   from '../components/RestaurantCard';
import RestaurantModal  from '../components/RestaurantModal';
import api              from '../api/api';
import { getUserIdFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility
import { getUserFromToken } from '../utils/auth'; // Import the function that extracts the FULL user object (including role)
const CATEGORIES = ['All', 'Pizza', 'Sushi', 'Burgers', 'Salads', 'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other'];

export default function HomePage() {
  const [restaurants,    setRestaurants]    = useState([]);
  const [loading,        setLoading]        = useState(true);
  const [error,          setError]          = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showModal,      setShowModal]      = useState(false);
  const [editTarget,     setEditTarget]     = useState(null); // restaurant being edited

  // useRef: scroll the active category button into view automatically
  const categoryBarRef = useRef(null);
  // Get the current user to check their role
  const currentUser = getUserFromToken();

  // Extract the secure userId from our JWT token instead of raw localStorage
  //const userId = getUserIdFromToken();

  // ── Fetch all restaurants when the page first mounts ──────────────────────
  useEffect(() => {
    fetchRestaurants();
  }, []);

  // Scroll the selected category chip into the visible area of the bar
  useEffect(() => {
    const bar = categoryBarRef.current;
    if (!bar) return;
    const active = bar.querySelector('.category-btn.active');
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeCategory]);

  async function fetchRestaurants() {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/api/restaurants');
      if (!res.ok) { setError('Failed to load restaurants.'); return; }
      setRestaurants(await res.json());
    } catch {
      setError('Network error — is the server running?');
    } finally {
      setLoading(false);
    }
  }

  // ── Create or update restaurant ───────────────────────────────────────────
  async function handleSave(data) {
    try {
      if (editTarget) {
        // Editing existing
        const res = await api.patch(`/api/restaurants/${editTarget.id}`, data);
        if (res.ok) {
          const updated = await res.json();
          setRestaurants(prev => prev.map(r => r.id === updated.id ? updated : r));
        } else {
          setError('Failed to update restaurant.');
        }
      } else {
        // Creating new
        const res = await api.post('/api/restaurants', data);
        if (res.ok) {
          const created = await res.json();
          setRestaurants(prev => [...prev, created]);
        } else {
          setError('Failed to create restaurant.');
        }
      }
    } catch {
      setError('Network error.');
    } finally {
      setShowModal(false);
      setEditTarget(null);
    }
  }

  // ── Delete restaurant ─────────────────────────────────────────────────────
  async function handleDelete(id) {
    if (!window.confirm('Delete this restaurant and all its menu items?')) return;
    try {
      const res = await api.delete(`/api/restaurants/${id}`);
      if (res.ok || res.status === 204) {
        setRestaurants(prev => prev.filter(r => r.id !== id));
      } else {
        setError('Failed to delete restaurant.');
      }
    } catch {
      setError('Network error.');
    }
  }

  // ── Open edit modal ───────────────────────────────────────────────────────
  function handleEdit(restaurant) {
    setEditTarget(restaurant);
    setShowModal(true);
  }

  // ── Filter by category ────────────────────────────────────────────────────
  const visible = activeCategory === 'All'
    ? restaurants
    : restaurants.filter(r => r.category?.toLowerCase() === activeCategory.toLowerCase());

  // ── Render ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner" />
      </div>
    );
  }
  if (error) return <div className="container mt-4 alert-danger">{error}</div>;

  return (
    <div className="container">
      <div className="category-bar" ref={categoryBarRef}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="hero-banner">
        <h2>Craving something delicious?</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Explore {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <h3>No restaurants here yet</h3>
          <p>
            {activeCategory !== 'All'
              ? 'No restaurants in this category.'
              : 'Click + to add the first restaurant!'}
          </p>
          {activeCategory !== 'All' && (
            <button
              className="btn-secondary"
              style={{ width: 'auto', padding: '8px 24px', margin: '0 auto', display: 'block' }}
              onClick={() => setActiveCategory('All')}
            >
              View all
            </button>
          )}
        </div>
      ) : (
        <div className="restaurant-grid">
          {visible.map(r => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* NEW ROLE-BASED ACCESS: Show FAB only if user exists AND is an owner */}
      {currentUser && currentUser.role === 'owner' && (
        <button
          className="fab"
          title="Add restaurant"
          onClick={() => { setEditTarget(null); setShowModal(true); }}
        >
          +
        </button>
      )}

      {showModal && (
        <RestaurantModal
          restaurant={editTarget}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditTarget(null); }}
        />
      )}
    </div>
  );
}
