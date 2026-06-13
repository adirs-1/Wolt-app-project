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
  const [image,       setImage]    = useState(product?.image    ?? '');
  const [error,       setError]       = useState('');

  const nameInputRef = useRef(null);   // useRef: auto-focus on open
  const fileInputRef = useRef(null);
  
  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size BEFORE reading it (Limit: 3MB)
    const maxSize = 3 * 1024 * 1024; // 3MB in bytes
    if (file.size > maxSize) {
        setError('Image file is too large. Please upload an image smaller than 5MB.');
        e.target.value = ''; 
        return;
    }

    const fileType = file.type;
    if (fileType !== 'image/jpeg' && fileType !== 'image/jpg') {
        setError('Please upload a valid JPG image file.');
        e.target.value = ''; 
        return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
        setImage(reader.result);
        setError('');
    };
    reader.readAsDataURL(file);
  }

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
    // Make price mandatory and validate it
    if (price === '') {
      setError('Price is mandatory.');
      return;
    }
    if (isNaN(price) || Number(price) < 0) {
      setError('Price must be a valid non-negative number.');
      return;
    }
    setError('');
    onSave({
      name: name.trim(),
      description,
      price: price !== '' ? Number(price) : undefined,
      image,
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
            <input ref={nameInputRef} className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Margherita Pizza" />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the dish…" rows={3} />
          </div>

          <div className="form-group">
            <label className="form-label">Price (₪)</label>
            <input className="form-input" type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00" />
          </div>

          {/* Elegant File Upload for Products */}
          <div className="form-group">
            <label className="form-label">Product Image (JPG only)</label>
            <input type="file" accept=".jpg, .jpeg" onChange={handleFileChange} ref={fileInputRef} style={{ display: 'none' }} />
            <button type="button" className="btn-secondary w-100 mb-2" style={{ borderStyle: 'dashed' }} onClick={() => fileInputRef.current.click()}>
                📁 Click to browse image...
            </button>
            {/* Added an option to remove the image and revert to default */}
            {image && (
              <div className="mt-2 d-flex justify-content-between align-items-center">
                <span className="text-success" style={{ fontSize: '0.85rem' }}>✓ Image loaded successfully!</span>
                <span 
                    className="text-danger fw-bold" 
                    style={{ cursor: 'pointer', fontSize: '0.85rem' }}
                    onClick={() => { setImage(''); if(fileInputRef.current) fileInputRef.current.value = ''; }}
                >
                    🗑️ Remove
                </span>
              </div>
            )}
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
