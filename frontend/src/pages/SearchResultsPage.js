import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../api/api';

// Reads the ?q= query param that TopNav sets when the user presses Enter.
// Calls GET /api/search/:query and shows two sections: restaurants + products.
export default function SearchResultsPage() {
  const [searchParams]                  = useSearchParams();
  const query                           = searchParams.get('q') || '';
  const navigate                        = useNavigate();

  const [results,  setResults]  = useState({ restaurants: [], products: [] });
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  // useRef: focus / scroll the results container into view after fetch
  const resultsRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) return;
    fetchResults(query.trim());
  }, [query]);

  async function fetchResults(q) {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/api/search/${encodeURIComponent(q)}`);
      if (!res.ok) { setError('Search failed. Please try again.'); return; }
      const data = await res.json();
      setResults(data);
      // Scroll to results after they load
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch {
      setError('Network error — is the server running?');
    } finally {
      setLoading(false);
    }
  }

  const { restaurants = [], products = [] } = results;
  const total = restaurants.length + products.length;

  return (
    <div className="search-page" ref={resultsRef}>

      {/* ── Heading ── */}
      <h2 className="search-heading">
        {query ? `Results for "${query}"` : 'Search'}
      </h2>
      {!loading && query && (
        <p className="search-subheading">
          {total === 0 ? 'No results found.' : `${total} result${total !== 1 ? 's' : ''} found`}
        </p>
      )}

      {/* ── Loading ── */}
      {loading && (
        <div className="loading-container" style={{ minHeight: 200 }}>
          <div className="spinner" />
        </div>
      )}

      {/* ── Error ── */}
      {error && <div className="alert-banner alert-danger">{error}</div>}

      {/* ── No query yet ── */}
      {!query && !loading && (
        <div className="empty-state">
          <h3>Start searching</h3>
          <p>Use the search bar at the top to find restaurants or dishes.</p>
        </div>
      )}

      {/* ── Restaurants section ── */}
      {!loading && restaurants.length > 0 && (
        <section>
          <div className="results-section-title">
            🍽️ Restaurants
            <span className="result-count">({restaurants.length})</span>
          </div>
          {restaurants.map(r => (
            <div
              key={r.id}
              className="search-restaurant-row"
              onClick={() => navigate(`/restaurants/${r.id}`)}
            >
              <div className="search-restaurant-emoji">🍽️</div>
              <div className="search-restaurant-info">
                <div className="search-restaurant-name">{r.name}</div>
                {r.description && (
                  <div className="search-restaurant-desc">{r.description}</div>
                )}
              </div>
              {r.category && <span className="category-badge">{r.category}</span>}
              <span style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>›</span>
            </div>
          ))}
        </section>
      )}

      {/* ── Products section ── */}
      {!loading && products.length > 0 && (
        <section>
          <div className="results-section-title">
            🍴 Dishes
            <span className="result-count">({products.length})</span>
          </div>
          <div className="search-products-grid">
            {products.map(p => (
              <div
                key={p.id}
                className="search-product-card"
                onClick={() => navigate(`/restaurants/${p.restaurantId}`)}
                title="Go to restaurant"
              >
                <div className="search-product-name">{p.name}</div>
                {p.description && (
                  <div className="search-product-desc">{p.description}</div>
                )}
                {p.price !== undefined && (
                  <div className="search-product-price">₪{Number(p.price).toFixed(2)}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Zero results ── */}
      {!loading && query && total === 0 && !error && (
        <div className="empty-state">
          <h3>No results for "{query}"</h3>
          <p>Try a different search term.</p>
          <button
            className="btn-secondary"
            style={{ width: 'auto', padding: '8px 24px', display: 'inline-block' }}
            onClick={() => navigate('/')}
          >
            ← Back to home
          </button>
        </div>
      )}
    </div>
  );
}
