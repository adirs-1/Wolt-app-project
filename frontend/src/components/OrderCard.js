import React from 'react';

// Displays one past order from GET /api/orders.
// The server stores whatever the client sent in the body, so we read
// order.items (array), order.total, and order.restaurantId.
export default function OrderCard({ order }) {
  const { items = [], total, restaurantId, id } = order;

  // Format the order ID as a short reference (last 8 chars of UUID)
  const shortId = id ? `#${id.slice(-8).toUpperCase()}` : '';

  const formattedTotal = total !== undefined
    ? `₪${Number(total).toFixed(2)}`
    : null;

  return (
    <div className="order-card">
      <div className="order-card-header">
        <div>
          <div className="order-restaurant-name">
            ש🍽️ Restaurant order {shortId}
          </div>
          <div className="order-date" style={{ marginTop: 2 }}>
            Restaurant ID: {restaurantId?.slice(-8) ?? '—'}
          </div>
        </div>
        <span className="order-status-badge">Delivered</span>
      </div>

      {/* ── Items list ── */}
      {items.length > 0 ? (
        <div className="order-items-list">
          {items.map((item, idx) => (
            <div key={idx}>
              {item.quantity}× {item.name}
              {item.price !== undefined && (
                <span style={{ color: 'var(--text-muted)', marginLeft: 6 }}>
                  (₪{(item.price * item.quantity).toFixed(2)})
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="order-items-list">No item details available.</p>
      )}

      <div className="order-card-footer">
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>
        {formattedTotal && (
          <span className="order-total">Total: {formattedTotal}</span>
        )}
      </div>
    </div>
  );
}
