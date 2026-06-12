import React, { useState, useEffect, useRef } from 'react';

// Modal for creating or editing a menu product inside a restaurant.
// Props:
//   product     — existing product when editing, null when creating
//   onSave(data) — called with the form data object
//   onClose()    — called when the user cancels
export default function ProductModal({ product, onSave, onClose }) {
  const isEditing = Boolean(product);

  const [name,        setName]        = useState(product?.name        ?? '');
  const [description, setDescription] = useState(product?.description ?? '');
  const [price,       setPrice]       = useState(product?.price       ?? '');
  const [imageUrl,    setImageUrl]    = useState(product?.imageUrl    ?? '');
  const [error,       setError]       = useState('');

  const nameInputRef = useRef(null);   // useRef: auto-focus on open

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    if (price !== '' && (isNaN(price) || Number(price) < 0)) {
      setError('Price must be a non-negative number.');
      return;
    }

    setError('');
    onSave({
      name: name.trim(),
      description,
      price: price !== '' ? Number(price) : undefined,
      imageUrl,
    });
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-box">
        <div className="modal-title">
          {isEditing ? '✏️ Edit Product' : '➕ Add to Menu'}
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
              placeholder="e.g. Margherita Pizza"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the dish…"
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Price (₪)</label>
            <input
              className="form-input"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input
              className="form-input"
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              placeholder="https://example.com/dish.jpg"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit"  className="btn-primary">
              {isEditing ? 'Save changes' : 'Add to menu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
