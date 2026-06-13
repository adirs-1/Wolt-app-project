import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import OrderCard from '../components/OrderCard';
import api       from '../api/api';

// Protected page — only reachable when logged in (ProtectedRoute in App.js).
// Fetches GET /api/orders which returns only the current user's orders
// because the Authorization header is attached by api.js automatically.
export default function OrderHistoryPage() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const navigate              = useNavigate();

  // useRef: scroll to page top when component mounts (useful on mobile)
  const pageTopRef = useRef(null);

  useEffect(() => {
    pageTopRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    // Moved the fetch function inside useEffect to fix React exhaust-deps warnings
    async function fetchOrders() {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/api/orders');
        if (res.status === 401) {
          // Token expired or missing — send back to login
          navigate('/login');
          return;
        }
        if (!res.ok) { setError('Failed to load orders.'); return; }
        const data = await res.json();
        // Show newest first
        setOrders(data.reverse());
      } catch {
        setError('Network error — is the server running?');
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [navigate]);

  // ── Delete an order ───────────────────────────────────────────────────────
  async function handleDeleteOrder(orderId) {
    if (!window.confirm('Remove this order from your history?')) return;
    try {
      const res = await api.delete(`/api/orders/${orderId}`);
      if (res.ok || res.status === 204) {
        setOrders(prev => prev.filter(o => o.id !== orderId));
      } else {
        setError('Failed to delete order.');
      }
    } catch {
      setError('Network error.');
    }
  }

  if (loading) return <div className="loading-container"><div className="spinner" /></div>;

  return (
    <div className="orders-page" ref={pageTopRef}>
      <h2 className="section-title" style={{ marginBottom: 6 }}>My Orders</h2>
      <p className="section-subtitle">
        {orders.length === 0
          ? 'No orders yet.'
          : `${orders.length} order${orders.length !== 1 ? 's' : ''} total`}
      </p>

      {error && <div className="alert-banner alert-danger">{error}</div>}

      {orders.length === 0 && !error && (
        <div className="empty-state">
          <h3>No orders yet</h3>
          <p>Browse restaurants and place your first order!</p>
          <button
            className="btn-primary"
            style={{ width: 'auto', padding: '10px 28px', display: 'inline-block' }}
            onClick={() => navigate('/')}
          >
            Browse restaurants
          </button>
        </div>
      )}

      {orders.map(order => (
        <div key={order.id} style={{ position: 'relative' }}>
          <OrderCard order={order} />
          {/* Trash button — floated top-right of each card */}
          <button
            onClick={() => handleDeleteOrder(order.id)}
            title="Remove order"
            style={{
              position:   'absolute',
              top:        18,
              right:      18,
              background: 'transparent',
              border:     'none',
              cursor:     'pointer',
              fontSize:   '1rem',
              opacity:    0.5,
              transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = 1}
            onMouseLeave={e => e.currentTarget.style.opacity = 0.5}
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  );
}