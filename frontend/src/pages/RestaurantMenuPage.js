import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductCard   from '../components/ProductCard';
import Cart          from '../components/Cart';
import ProductModal  from '../components/ProductModal';
import api           from '../api/api';
import { getUserFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

export default function RestaurantMenuPage() {
  const { id }       = useParams();
  const navigate     = useNavigate();

  const [restaurant,       setRestaurant]       = useState(null);
  const [products,         setProducts]         = useState([]);
  const [cart,             setCart]             = useState([]); // [{ productId, name, price, quantity }]
  const [loading,          setLoading]          = useState(true);
  const [error,            setError]            = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct,   setEditingProduct]   = useState(null);

  // useRef: scroll to cart sidebar when the first item is added
  const cartRef = useRef(null);

  const currentUser = getUserFromToken();

  // ── Fetch restaurant info + menu on mount ─────────────────────────────────
  useEffect(() => {
    fetchAll();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function fetchAll() {
    setLoading(true);
    setError('');
    try {
      const [rRes, pRes] = await Promise.all([
        api.get(`/api/restaurants/${id}`),
        api.get(`/api/restaurants/${id}/products`),
      ]);

      if (!rRes.ok) { setError('Restaurant not found.'); setLoading(false); return; }

      setRestaurant(await rRes.json());
      setProducts(pRes.ok ? await pRes.json() : []);
    } catch {
      setError('Network error — is the server running?');
    } finally {
      setLoading(false);
    }
  }

  // ── Cart operations ───────────────────────────────────────────────────────
  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(i => i.productId === product.id);
      if (existing) {
        return prev.map(i =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      // First item added — scroll to cart
      if (prev.length === 0) {
        setTimeout(() => cartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
      }
      return [...prev, {
        productId: product.id,
        name:      product.name,
        price:     Number(product.price) || 0,
        quantity:  1,
      }];
    });
  }

  function updateQty(productId, delta) {
    setCart(prev =>
      prev
        .map(i => i.productId === productId ? { ...i, quantity: i.quantity + delta } : i)
        .filter(i => i.quantity > 0)
    );
  }

  // ── Product CRUD ──────────────────────────────────────────────────────────
  async function handleSaveProduct(data) {
    try {
      if (editingProduct) {
        // PATCH returns 204 (no body), so re-fetch to get updated list
        const res = await api.patch(
          `/api/restaurants/${id}/products/${editingProduct.id}`,
          data
        );
        if (res.ok || res.status === 204) await fetchAll();
        else setError('Failed to update product.');
      } else {
        // POST returns 201 with empty body — re-fetch to get new product
        const res = await api.post(`/api/restaurants/${id}/products`, data);
        if (res.status === 201) await fetchAll();
        else setError('Failed to add product.');
      }
    } catch {
      setError('Network error.');
    } finally {
      setShowProductModal(false);
      setEditingProduct(null);
    }
  }

  async function handleDeleteProduct(productId) {
    if (!window.confirm('Remove this item from the menu?')) return;
    try {
      const res = await api.delete(`/api/restaurants/${id}/products/${productId}`);
      if (res.ok || res.status === 204) {
        setProducts(prev => prev.filter(p => p.id !== productId));
        setCart(prev => prev.filter(i => i.productId !== productId));
      } else {
        setError('Failed to delete product.');
      }
    } catch {
      setError('Network error.');
    }
  }

  function handleEditProduct(product) {
    setEditingProduct(product);
    setShowProductModal(true);
  }

  // ── Loading / error states ────────────────────────────────────────────────
  if (loading) return <div className="loading-container"><div className="spinner" /></div>;

  if (error && !restaurant) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <h3>Oops!</h3>
        <p>{error}</p>
        <button className="btn-secondary" style={{ width: 'auto', padding: '8px 24px', display: 'inline-block' }} onClick={() => navigate('/')}>
          ← Back to home
        </button>
      </div>
    );
  }

  //const { name, description, imageUrl } = restaurant || {};
  if (loading) return <div className="container mt-4">Loading menu…</div>;
  if (error)   return <div className="container mt-4 alert-danger">{error}</div>;
  if (!restaurant) return <div className="container mt-4">Restaurant not found.</div>;

  // Helper variable to check if the user is a restaurant owner
  const isOwner = currentUser && currentUser.role === 'owner';

  return (
    <div className="container">
      {/* HEADER WITH BANNER STYLING */}
      <div 
        className="restaurant-header mb-4" 
        style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            overflow: 'hidden', 
            borderRadius: '12px',
            backgroundColor: 'var(--bg-card)'
        }}
      >
        {restaurant.image ? (
          <img 
            src={restaurant.image} 
            alt={restaurant.name} 
            style={{ 
                width: '100%', 
                height: '250px', 
                objectFit: 'cover', // Ensures the image crops beautifully like a Facebook cover photo
                display: 'block' 
            }} 
          />
        ) : (
          <div 
            style={{ 
                width: '100%', 
                height: '250px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                backgroundColor: 'var(--bg-card)', 
                fontSize: '4rem' 
            }}
          >
            🍽️
          </div>
        )}
        <div className="restaurant-header-content p-4">
          <h1 className="mb-2">{restaurant.name}</h1>
          <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>{restaurant.description}</p>
          
          {restaurant.lat !== undefined && restaurant.lng !== undefined && (
            <p className="mt-3 mb-0" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
               📍 Location: {restaurant.lat}, {restaurant.lng}
            </p>
          )}
        </div>
      </div>

      <div className="menu-layout">
        <div className="menu-main">
          {/* Added Bootstrap flexbox classes to push the title left and button right */}
          <div className="menu-section-header d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0">Menu</h2>
            {isOwner && (
              <button
                className="add-product-btn"
                onClick={() => { setEditingProduct(null); setShowProductModal(true); }}
              >
                + Add item
              </button>
            )}
          </div>

          {products.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px 0' }}>
              <h3>No items yet</h3>
              <p>{isOwner ? 'Click "Add item" to build the menu.' : 'This restaurant has no menu items yet.'}</p>
            </div>
          ) : (
            <div className="products-list">
              {products.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={addToCart}
                  /* Pass edit/delete handlers ONLY if the user is an owner */
                  onEdit={isOwner ? handleEditProduct : null}
                  onDelete={isOwner ? handleDeleteProduct : null}
                />
              ))}
            </div>
          )}
        </div>

        <div ref={cartRef}>
          <Cart
            cart={cart}
            restaurantId={id}
            onUpdateQty={updateQty}
            onClearCart={() => setCart([])}
          />
        </div>
      </div>

      {showProductModal && (
        <ProductModal
          product={editingProduct}
          onSave={handleSaveProduct}
          onClose={() => { setShowProductModal(false); setEditingProduct(null); }}
        />
      )}
    </div>
  );
}
