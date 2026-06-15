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
  const [image,       setImage]       = useState(restaurant?.image       ?? '');
  const [error,       setError]       = useState('');
  
  // LOGIC EXPLANATION: If editing, use existing lat/lng. 
  // If creating new, default to Tel Aviv center coordinates.
  const [lat,         setLat]         = useState(restaurant?.lat         ?? '32.0853');
  const [lng,         setLng]         = useState(restaurant?.lng         ?? '34.7818');
  
  const [promoted,    setPromoted]    = useState(restaurant?.promoted    ?? false);
  const nameInputRef = useRef(null);   // useRef: auto-focus the name field when modal opens
  const fileInputRef = useRef(null); // A reference to the hidden file input

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);
  
  /**
   * @description Handles the file upload, validates it is a JPG, and converts it to a Base64 string.
   */
  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size BEFORE reading it (Limit: 3MB)
    const maxSize = 3 * 1024 * 1024; // 3MB in bytes
    if (file.size > maxSize) {
        setError('Image file is too large. Please upload an image smaller than 3MB.');
        e.target.value = ''; 
        return;
    }

    const fileType = file.type;
    if (fileType !== 'image/jpeg' && fileType !== 'image/jpg') {
        setError('Please upload a valid JPG image file.');
        e.target.value = ''; 
        return;
    }

    // Convert the image to a Base64 string to store it in our current JSON-friendly DB setup
    const reader = new FileReader();
    reader.onloadend = () => {
        setImage(reader.result);
        setError(''); // Clear error if upload is successful
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Restaurant name is required.');
      return;
    }
    if (!category) {
      setError('Please select a category.');
      return;
    }
    // Validate lat/lng numerical boundaries if provided
    if (lat !== '') {
        const numLat = Number(lat);
        if (isNaN(numLat) || numLat < -90 || numLat > 90) {
            setError('Latitude must be a valid number between -90 and 90.');
            return;
        }
    }
    
    if (lng !== '') {
        const numLng = Number(lng);
        if (isNaN(numLng) || numLng < -180 || numLng > 180) {
            setError('Longitude must be a valid number between -180 and 180.');
            return;
        }
    }

    setError('');
    
    const dataToSave = { 
        name: name.trim(), 
        description, 
        category, 
        image 
    };

    // Only append coordinates if the user actually typed them (or left the default)
    if (lat !== '') dataToSave.lat = Number(lat);
    if (lng !== '') dataToSave.lng = Number(lng);
    dataToSave.promoted = promoted;

    onSave(dataToSave);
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
            <label className="form-label">Name <span className="text-danger">*</span></label>
            <input ref={nameInputRef} className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Mario's Pizza" />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the restaurant…" rows={3} />
          </div>

          <div className="form-group">
            <label className="form-label">Category <span className="text-danger">*</span></label>
            <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="">— Select category —</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="d-flex" style={{ gap: '15px' }}>
            <div className="form-group flex-fill">
              <label className="form-label">Latitude (lat)</label>
              <input type="number" step="any" className="form-input" value={lat} onChange={e => setLat(e.target.value)} placeholder="e.g. 32.0853" />
              {/* Show a hint only when creating a new restaurant so the user understands why the value is pre-filled */}
              {!isEditing && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Default: Tel Aviv Center</div>}
            </div>
            <div className="form-group flex-fill">
              <label className="form-label">Longitude (lng)</label>
              <input type="number" step="any" className="form-input" value={lng} onChange={e => setLng(e.target.value)} placeholder="e.g. 34.7818" />
              {!isEditing && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Default: Tel Aviv Center</div>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Restaurant Image (JPG only)</label>
            
            {/* The hidden ugly file input */}
            <input 
              type="file" 
              accept=".jpg, .jpeg" 
              onChange={handleFileChange} 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
            />
            
            {/* The beautiful button that triggers the hidden input */}
            <button 
                type="button" 
                className="btn-secondary w-100 mb-2" 
                style={{ borderStyle: 'dashed' }}
                onClick={() => fileInputRef.current.click()}
            >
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

          <div className="form-group">
            <label className="form-label">Promotion</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                id="promoted"
                checked={promoted}
                onChange={e => setPromoted(e.target.checked)}
                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
              />
              <label htmlFor="promoted" style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'none', letterSpacing: 'normal', fontWeight: '500', cursor: 'pointer' }}>
                Promote this restaurant
              </label>
            </div>
            {promoted && (
              <p style={{ fontSize: '0.78rem', color: 'var(--danger-text)', marginTop: '8px' }}>
                ⚠️ Promoting your restaurant will cost an extra 300₪
              </p>
            )}
          </div>

          <div className="modal-actions mt-4">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Save changes' : 'Create restaurant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}