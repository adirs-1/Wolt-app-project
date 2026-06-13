import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { getUserIdFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

// Cart sidebar shown alongside the restaurant menu.
// Props:
//   cart           — array of { productId, name, price, quantity }
//   restaurantId   — string, needed for POST /api/orders
//   onUpdateQty    — (productId, delta) updates quantity in parent
//   onClearCart    — empties the cart after a successful order
export default function Cart({ cart, restaurantId, onUpdateQty, onClearCart }) {
  const [placing, setPlacing]   = useState(false);
  const [error,   setError]     = useState('');
  const [success, setSuccess]   = useState(false);
  const [deliveryLat, setDeliveryLat] = useState('');
  const [deliveryLng, setDeliveryLng] = useState('');
  const orderBtnRef             = useRef(null);   // useRef: scroll into view after adding first item
  const navigate                = useNavigate();

  const userId = getUserIdFromToken();
  const totalQty  = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);


  // Fetch user's saved location when the cart loads
  useEffect(() => {
    if (userId) {
      api.get(`/api/users/${userId}`)
        .then(res => {
          if (res.ok) return res.json();
          throw new Error('Failed to fetch user');
        })
        .then(data => {
          if (data && data.lat !== undefined && data.lng !== undefined) {
            setDeliveryLat(data.lat);
            setDeliveryLng(data.lng);
          }
        })
        .catch(err => console.error("Could not fetch user location for cart:", err));
    }
  }, [userId]);

  async function handlePlaceOrder() {
    if (!userId) {
      navigate('/login');
      return;
    }

    // Validate Location
    const latNum = Number(deliveryLat);
    const lngNum = Number(deliveryLng);

    if (deliveryLat === '' || deliveryLng === '') {
      setError('Delivery location is required.');
      return;
    }
    if (isNaN(latNum) || latNum < -90 || latNum > 90) {
      setError('Latitude must be between -90 and 90.');
      return;
    }
    if (isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
      setError('Longitude must be between -180 and 180.');
      return;
    }

    setPlacing(true);
    setError('');
    setSuccess(false);

    const body = {
      restaurantId,
      items: cart.map(({ productId, name, quantity, price }) => ({
        productId, name, quantity, price,
      })),
      total: totalPrice,
      // Send the delivery coordinates to the server
      deliveryLat: latNum,
      deliveryLng: lngNum
    };

    try {
      const res = await api.post('/api/orders', body);
      if (res.status === 201) {
        setSuccess(true);
        onClearCart();
        // Scroll the button into view so user sees the confirmation
        orderBtnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Failed to place order.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="cart-container">
      <div className="cart-title">
        🛒 Your order
        {totalQty > 0 && <span className="cart-count">{totalQty}</span>}
      </div>

      {cart.length === 0 && !success && (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛍️</div>
          <p>Add items from the menu to start your order.</p>
        </div>
      )}

      {cart.map(item => (
        <div key={item.productId} className="cart-item">
          <span className="cart-item-name">{item.name}</span>

          <div className="cart-qty-controls">
            <button className="qty-btn" onClick={() => onUpdateQty(item.productId, -1)}>−</button>
            <span  className="qty-num">{item.quantity}</span>
            <button className="qty-btn" onClick={() => onUpdateQty(item.productId, +1)}>+</button>
          </div>

          <span className="cart-item-price">
            ₪{(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <div className="cart-total-row">
            <span>Total</span>
            <span>₪{totalPrice.toFixed(2)}</span>
          </div>

          {/* NEW: Delivery Location Fields inside the Cart */}
          <div className="delivery-location-box mt-3 mb-3 p-3 border rounded" style={{ backgroundColor: 'var(--bg-card)' }}>
            <h6 className="mb-2" style={{ fontSize: '0.9rem' }}>📍 Delivery Location</h6>
            <div className="d-flex" style={{ gap: '10px' }}>
              <div className="flex-fill">
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Lat</label>
                <input 
                  type="number" 
                  step="any"
                  className="form-control form-control-sm" 
                  value={deliveryLat} 
                  onChange={e => setDeliveryLat(e.target.value)} 
                  placeholder="32.0853"
                />
              </div>
              <div className="flex-fill">
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Lng</label>
                <input 
                  type="number" 
                  step="any"
                  className="form-control form-control-sm" 
                  value={deliveryLng} 
                  onChange={e => setDeliveryLng(e.target.value)} 
                  placeholder="34.7818"
                />
              </div>
            </div>
          </div>

          {error && <div className="alert-banner alert-danger">{error}</div>}

          <button
            ref={orderBtnRef}
            className="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={placing}
          >
            {placing ? 'Placing order…' : userId ? 'Place order' : 'Log in to order'}
          </button>
        </>
      )}

      {success && (
        <div className="order-success-box">
          ✅ Order placed successfully!
          <br />
          <span
            style={{ cursor: 'pointer', textDecoration: 'underline', marginTop: 6, display: 'inline-block' }}
            onClick={() => navigate('/orders')}
          >
            View my orders →
          </span>
        </div>
      )}
    </div>
  );
}
