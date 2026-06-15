import React, { useState, useEffect, useRef } from 'react';
import RestaurantCard   from '../components/RestaurantCard';
import RestaurantModal  from '../components/RestaurantModal';
import api              from '../api/api';
import { getUserFromToken } from '../utils/auth';
import { calculateDistance } from '../utils/geo';

const CATEGORIES = ['All', 'Pizza', 'Sushi', 'Burgers', 'Salads', 'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other'];

const PAGE_SIZE = 4;

// Passed currentUser down so the card knows if it belongs to the logged-in user
function CarouselSection({ title, subtitle, icon, items, onEdit, onDelete, currentUser }) {
  const [showAll,    setShowAll]    = useState(false);
  const [startIndex, setStartIndex] = useState(0);

  if (items.length === 0) return null;

  const page     = items.slice(startIndex, startIndex + PAGE_SIZE);
  const canLeft  = startIndex > 0;
  const canRight = startIndex + PAGE_SIZE < items.length;

  function goLeft()  { setStartIndex(i => Math.max(0, i - PAGE_SIZE)); }
  function goRight() { setStartIndex(i => (i + PAGE_SIZE < items.length ? i + PAGE_SIZE : i)); }

  return (
    <div className="carousel-section">
      <div className="carousel-header">
        <div>
          <div className="carousel-title">{icon} {title}</div>
          <div className="carousel-subtitle">{subtitle}</div>
        </div>
        <div className="carousel-controls">
          <button className="carousel-see-all" onClick={() => setShowAll(s => !s)}>
            {showAll ? 'Show less' : 'See all'}
          </button>
          {!showAll && (
            <>
              <button
                className="carousel-arrow"
                onClick={goLeft}
                disabled={!canLeft}
                style={{ opacity: canLeft ? 1 : 0.3 }}
              >←</button>
              <button
                className="carousel-arrow"
                onClick={goRight}
                disabled={!canRight}
                style={{ opacity: canRight ? 1 : 0.3 }}
              >→</button>
            </>
          )}
        </div>
      </div>

      <div className="restaurant-grid">
        {(showAll ? items : page).map(r => (
          <RestaurantCard 
            key={r.id} 
            restaurant={r} 
            onEdit={onEdit} 
            onDelete={onDelete} 
            currentUser={currentUser} 
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [restaurants,    setRestaurants]    = useState([]);
  const [loading,        setLoading]        = useState(true);
  const [error,          setError]          = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showModal,      setShowModal]      = useState(false);
  const [editTarget,     setEditTarget]     = useState(null);
  const [userLocation,   setUserLocation]   = useState(null);

  // Two states to handle the success toast creation and its fade-out animation.
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastOpacity,     setToastOpacity]     = useState(1);

  const categoryBarRef = useRef(null);
  const currentUser = getUserFromToken();

  useEffect(() => {
    fetchRestaurants();
    fetchUserLocation();
    window.addEventListener('userLocationChanged', fetchUserLocation);
    return () => window.removeEventListener('userLocationChanged', fetchUserLocation);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  async function fetchUserLocation() {
    if (!currentUser?.id) return;
    try {
      const res = await api.get(`/api/users/${currentUser.id}`);
      if (res.ok) {
        const data = await res.json();
        if (data.lat !== undefined && data.lng !== undefined) {
          setUserLocation({ lat: data.lat, lng: data.lng });
        }
      }
    } catch (err) {
      console.error('Could not fetch user location', err);
    }
  }

  async function handleSave(data) {
    try {
      if (editTarget) {
        const res = await api.patch(`/api/restaurants/${editTarget.id}`, data);
        if (res.ok) {
          const updated = await res.json();
          setRestaurants(prev => prev.map(r => r.id === updated.id ? updated : r));
        } else {
          // If the server returns 403 Forbidden (Ownership issue), show it
          const errData = await res.json().catch(() => ({}));
          setError(errData.error || 'Failed to update restaurant.');
        }
      } else {
        const res = await api.post('/api/restaurants', data);
        if (res.ok) {
          const created = await res.json();
          setRestaurants(prev => [...prev, created]);
          
          // Show the success toast when creation is successful.
          setShowSuccessToast(true);
          setToastOpacity(1); // Ensure it starts fully visible
          
          // Wait exactly 1 second, then trigger the fade out
          setTimeout(() => {
            setToastOpacity(0); 
            // Wait 500ms for the CSS fade-out transition to finish before destroying the DOM element
            setTimeout(() => {
                setShowSuccessToast(false);
            }, 500);
          }, 1000);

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

  async function handleDelete(id) {
    if (!window.confirm('Delete this restaurant and all its menu items?')) return;
    try {
      const res = await api.delete(`/api/restaurants/${id}`);
      if (res.ok || res.status === 204) {
        setRestaurants(prev => prev.filter(r => r.id !== id));
      } else {
        // If the server returns 403 Forbidden (Ownership issue), show it
        const errData = await res.json().catch(() => ({}));
        setError(errData.error || 'Failed to delete restaurant.');
      }
    } catch {
      setError('Network error.');
    }
  }

  function handleEdit(restaurant) {
    setEditTarget(restaurant);
    setShowModal(true);
  }

  // Apply category filter
  const filtered = activeCategory === 'All'
    ? restaurants
    : restaurants.filter(r => r.category?.toLowerCase() === activeCategory.toLowerCase());

  // Attach distance if user location is known, then sort nearest first
  const withDistance = userLocation
    ? filtered
        .map(r => ({
          ...r,
          distance: (r.lat !== undefined && r.lng !== undefined)
            ? calculateDistance(userLocation.lat, userLocation.lng, r.lat, r.lng)
            : Infinity
        }))
        .sort((a, b) => a.distance - b.distance)
    : filtered;

  const nearbyRestaurants   = userLocation ? withDistance.filter(r => r.distance <= 10) : [];
  const promotedRestaurants = withDistance.filter(r => r.promoted === true);
  const allRestaurants      = withDistance;

  if (loading) return <div className="loading-container"><div className="spinner" /></div>;
  if (error)   return <div className="container mt-4 alert-danger">{error}</div>;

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

      {nearbyRestaurants.length > 0 && (
        <CarouselSection
          title="Near You"
          subtitle="Restaurants within 10 km"
          icon="📍"
          items={nearbyRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={currentUser}
        />
      )}

      {promotedRestaurants.length > 0 && (
        <CarouselSection
          title="Promoted"
          subtitle="Featured restaurants"
          icon="⭐"
          items={promotedRestaurants}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentUser={currentUser}
        />
      )}

      <CarouselSection
        title="All Restaurants"
        subtitle="Everything available"
        icon="🍽️"
        items={allRestaurants}
        onEdit={handleEdit}
        onDelete={handleDelete}
        currentUser={currentUser}
      />

      {allRestaurants.length === 0 && (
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
      )}

      {currentUser && currentUser.role === 'owner' && (
        <button
          className="fab"
          title="Add restaurant"
          onClick={() => { setEditTarget(null); setShowModal(true); }}
          // Pill-shaped button with text
          style={{
            width: 'auto',
            padding: '0 24px',
            borderRadius: '28px',
            fontWeight: '600',
            fontSize: '1.1rem',
            gap: '8px'
          }}
        >
          <span style={{ fontSize: '1.4rem' }}>+</span> Add a restaurant
        </button>
      )}

      {showModal && (
        <RestaurantModal
          restaurant={editTarget}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditTarget(null); }}
        />
      )}

      {/* LOGIC EXPLANATION: The custom styled Toast Notification. 
          Positioned perfectly in the center, reacting to the opacity state for the fade-out effect. */}
      {showSuccessToast && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'var(--success-bg, #e8f5e9)',
          color: 'var(--success-text, #2e7d32)',
          border: '2px solid var(--success-text, #2e7d32)',
          padding: '20px 40px',
          borderRadius: '12px',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          zIndex: 9999,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          opacity: toastOpacity,
          transition: 'opacity 0.5s ease-out',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          ✅ Restaurant Added Successfully!
        </div>
      )}

    </div>
  );
}