import React from 'react';
import { getUserFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

// Displays one menu item.
// onAddToCart — called with the full product object.
// onEdit / onDelete — optional; only shown when passed (logged-in manager).
export default function ProductCard({ product, onAddToCart, onEdit, onDelete }) {
  const { name, description, price, imageUrl } = product;
  const currentUser = getUserFromToken();
  const isOwner = currentUser && currentUser.role === 'owner';

  const formattedPrice = price !== undefined && price !== null
    ? `₪${Number(price).toFixed(2)}`
    : 'Price N/A';

  return (
    <div className="product-card">

      <div className="product-card-info">
        <div className="product-card-name">{name}</div>
        {description && (
          <p className="product-card-desc">{description}</p>
        )}
        <div className="product-card-price">{formattedPrice}</div>
      </div>

      {imageUrl
        ? <img src={imageUrl} alt={name} className="product-card-img" />
        : <div className="product-card-img-placeholder">🍴</div>
      }

      <div className="product-card-actions">
        <button
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
          title="Add to cart"
        >
          +
        </button>

        {/* ROLE-BASED ACCESS: Edit / Delete only for owners when handlers are provided */}
        {isOwner && onEdit && (
          <button className="card-icon-btn edit" onClick={() => onEdit(product)} title="Edit">✏️</button>
        )}
        {isOwner && onDelete && (
          <button className="card-icon-btn delete" onClick={() => onDelete(product.id)} title="Delete">🗑️</button>
        )}
      </div>
    </div>
  );
}
