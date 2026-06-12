import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductCard   from '../components/ProductCard';
import Cart          from '../components/Cart';
import ProductModal  from '../components/ProductModal';
import api           from '../api/api';
import { getUserIdFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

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

  const userId = getUserIdFromToken();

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

  const { name, description, imageUrl } = restaurant || {};

  return (
    <div className="restaurant-menu-page">

      {/* ── Hero banner ── */}
      <div className="restaurant-hero">
        {imageUrl && <img src={imageUrl} alt={name} />}
        <div className="restaurant-hero-overlay" />
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <div className="restaurant-hero-info">
          <div className="restaurant-hero-name">{name}</div>
          {description && <div className="restaurant-hero-desc">{description}</div>}
        </div>
      </div>

      {/* ── Main layout: menu list + cart sidebar ── */}
      <div className="menu-layout">

        {/* LEFT: Products */}
        <div>
          {error && <div className="alert-banner alert-danger">{error}</div>}

          <div className="menu-section-title">
            Menu
            {userId && (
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
              <p>{userId ? 'Click "Add item" to build the menu.' : 'This restaurant has no menu items yet.'}</p>
            </div>
          ) : (
            <div className="products-list">
              {products.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={addToCart}
                  onEdit={userId ? handleEditProduct   : null}
                  onDelete={userId ? handleDeleteProduct : null}
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Cart — ref attached so we can scroll to it */}
        <div ref={cartRef}>
          <Cart
            cart={cart}
            restaurantId={id}
            onUpdateQty={updateQty}
            onClearCart={() => setCart([])}
          />
        </div>
      </div>

      {/* Product create / edit modal */}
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
