import React from 'react';
import { useNavigate } from 'react-router-dom';

// BUG FIX: Removed the local import of getUserFromToken. 
// We rely entirely on the 'currentUser' prop passed from HomePage to prevent conflicts.
export default function RestaurantCard({ restaurant, onEdit, onDelete, currentUser }) {
  const navigate = useNavigate();

  // Extract the necessary fields, specifically adding 'ownerId' which comes from the server
  const { id, name, description, image, category, distance, ownerId } = restaurant;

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

  // Check if someone is logged in AND if their exact unique ID matches the ownerId of THIS specific restaurant.
  const isOwnerOfThisRestaurant = currentUser && currentUser.id === ownerId;

  return (
    <div className="restaurant-card" onClick={handleClick}>
      {image
        ? <img src={image} alt={name} className="restaurant-card-img" />
        : <div className="restaurant-card-img-placeholder">🍽️</div>
      }

      {/* Conditionally render the edit/delete buttons ONLY if the user actually owns this restaurant */}
      {isOwnerOfThisRestaurant && (
        <div className="restaurant-card-actions">
          <button className="card-icon-btn edit" onClick={handleEdit} title="Edit">✏️</button>
          <button className="card-icon-btn delete" onClick={handleDelete} title="Delete">🗑️</button>
        </div>
      )}

      <div className="restaurant-card-body">
        <div className="restaurant-card-name">{name}</div>
        
        <div className="restaurant-card-meta d-flex justify-content-between align-items-center">
          {category && <span className="category-badge">{category}</span>}
          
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