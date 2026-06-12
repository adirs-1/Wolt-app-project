import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserIdFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

export default function RestaurantCard({ restaurant, onEdit, onDelete }) {
  const navigate = useNavigate();
  // Extract the userId from the JWT token instead of raw localStorage
  const userId = getUserIdFromToken();
  const { id, name, description, imageUrl, category } = restaurant;

  function handleClick() {
    navigate(`/restaurants/${id}`);
  }

  function handleEdit(e) {
    e.stopPropagation();   // don't navigate when clicking edit
    onEdit(restaurant);
  }

  function handleDelete(e) {
    e.stopPropagation();   // don't navigate when clicking delete
    onDelete(id);
  }

  return (
    <div className="restaurant-card" onClick={handleClick}>

      {/* ── Image ── */}
      {imageUrl
        ? <img src={imageUrl} alt={name} className="restaurant-card-img" />
        : <div className="restaurant-card-img-placeholder">🍽️</div>
      }

      {/* ── Edit / Delete (only visible for logged-in users, appear on hover) ── */}
      {userId && (
        <div className="restaurant-card-actions">
          <button className="card-icon-btn edit"   onClick={handleEdit}   title="Edit">✏️</button>
          <button className="card-icon-btn delete" onClick={handleDelete} title="Delete">🗑️</button>
        </div>
      )}

      {/* ── Info ── */}
      <div className="restaurant-card-body">
        <div className="restaurant-card-name">{name}</div>

        <div className="restaurant-card-meta">
          {category && <span className="category-badge">{category}</span>}
        </div>

        {description && (
          <p className="restaurant-card-desc">{description}</p>
        )}
      </div>
    </div>
  );
}
