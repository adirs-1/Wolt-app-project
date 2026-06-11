import React, { useState, useEffect, useRef } from 'react';

const CATEGORIES = ['Pizza', 'Sushi', 'Burgers', 'Salads', 'Asian', 'Desserts', 'Vegan', 'Mexican', 'Italian', 'Other'];

// Modal for creating or editing a restaurant.
// Props:
//   restaurant — existing restaurant object when editing, null when creating
//   onSave(data) — called with the form data object
//   onClose()    — called when the user cancels
export default function RestaurantModal({ restaurant, onSave, onClose }) {
  const isEditing = Boolean(restaurant);

  const [name,        setName]        = useState(restaurant?.name        ?? '');
  const [description, setDescription] = useState(restaurant?.description ?? '');
  const [category,    setCategory]    = useState(restaurant?.category    ?? '');
  const [imageUrl,    setImageUrl]    = useState(restaurant?.imageUrl    ?? '');
  const [error,       setError]       = useState('');

  const nameInputRef = useRef(null);   // useRef: auto-focus the name field when modal opens

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Restaurant name is required.');
      return;
    }
    setError('');
    onSave({ name: name.trim(), description, category, imageUrl });
  }

  // Close when clicking the backdrop
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-box">
        <div className="modal-title">
          {isEditing ? '✏️ Edit Restaurant' : '🍽️ Add Restaurant'}
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert-banner alert-danger">{error}</div>}

          <div className="form-group">
            <label className="form-label">Name *</label>
            <input
              ref={nameInputRef}
              className="form-input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Mario's Pizza"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the restaurant…"
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="">— Select category —</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input
              className="form-input"
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit"  className="btn-primary">
              {isEditing ? 'Save changes' : 'Create restaurant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
