import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

export default function RestaurantCard({ restaurant, onEdit, onDelete }) {
  const navigate = useNavigate();
  // Get the current user to verify roles
  const currentUser = getUserFromToken();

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

      {imageUrl
        ? <img src={imageUrl} alt={name} className="restaurant-card-img" />
        : <div className="restaurant-card-img-placeholder">🍽️</div>
      }

      {/* NEW ROLE-BASED ACCESS: Only an 'owner' can see edit and delete buttons */}
      {currentUser && currentUser.role === 'owner' && (
        <div className="restaurant-card-actions">
          <button className="card-icon-btn edit"   onClick={handleEdit}   title="Edit">✏️</button>
          <button className="card-icon-btn delete" onClick={handleDelete} title="Delete">🗑️</button>
        </div>
      )}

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
