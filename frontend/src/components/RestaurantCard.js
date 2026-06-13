import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserFromToken } from '../utils/auth'; // Importing our custom JWT decoder utility

export default function RestaurantCard({ restaurant, onEdit, onDelete }) {
  const navigate = useNavigate();
  // Get the current user to verify roles
  const currentUser = getUserFromToken();

  const { id, name, description, image, category, distance } = restaurant;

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
      {image
        ? <img src={image} alt={name} className="restaurant-card-img" />
        : <div className="restaurant-card-img-placeholder">🍽️</div>
      }

      {currentUser && currentUser.role === 'owner' && (
        <div className="restaurant-card-actions">
          <button className="card-icon-btn edit" onClick={handleEdit} title="Edit">✏️</button>
          <button className="card-icon-btn delete" onClick={handleDelete} title="Delete">🗑️</button>
        </div>
      )}

      <div className="restaurant-card-body">
        <div className="restaurant-card-name">{name}</div>
        
        <div className="restaurant-card-meta d-flex justify-content-between align-items-center">
          {category && <span className="category-badge">{category}</span>}
          
          {/* NEW: Display the distance if it exists and is valid */}
          {distance !== undefined && distance !== Infinity && (
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              📍 {distance < 1 ? '< 1 km' : `${distance.toFixed(1)} km`}
            </span>
          )}
        </div>
        
        {description && (
          <p className="restaurant-card-desc">{description}</p>
        )}
      </div>
    </div>
  );
}
