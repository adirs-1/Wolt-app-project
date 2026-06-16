import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { getUserFromToken } from '../utils/auth';

/**
 * @description Renders the user profile page, allowing users to view and edit their details including location.
 */
export default function ProfilePage() {
  const navigate = useNavigate();
  const currentUser = getUserFromToken();

  const [isEditing, setIsEditing] = useState(false);
  
  // Expanded state to include lat and lng
  const [formData, setFormData]   = useState({ 
    name: '', 
    phone: '', 
    image: '', 
    password: '', 
    confirmPassword: '',
    lat: '',
    lng: ''
  });
  
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState('');

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!currentUser || !currentUser.id) return;

    api.get(`/api/users/${currentUser.id}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to load profile.");
        return res.json();
      })
      .then(data => {
        setFormData({
          name: data.name || '',
          phone: data.phone || '',
          image: data.image || '',
          email: data.email || '', 
          role: data.role || 'regular',
          password: '', 
          confirmPassword: '',
          // Load coordinates if they exist, otherwise empty string
          lat: data.lat !== undefined ? data.lat : '',
          lng: data.lng !== undefined ? data.lng : ''
        });
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [currentUser?.id]); // Dependency correctly set to primitive ID to prevent infinite loops

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError('Image is too large. Max 5MB.');
      e.target.value = ''; return;
    }
    
    if (file.type !== 'image/jpeg' && file.type !== 'image/jpg') {
      setError('Only JPG images are allowed.');
      e.target.value = ''; return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
      setError('');
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Name and Phone are required fields.');
      return;
    }

    const rawPhone = formData.phone.trim();
    const cleanPhone = rawPhone.replace('-', '');

    if (/[^\d-]/.test(rawPhone)) {
        setError('Phone number can only contain digits and an optional dash (no letters or spaces).');
        return;
    }
    if (!cleanPhone.startsWith('05')) {
        setError('Phone number must start with "05".');
        return;
    }
    if (cleanPhone.length < 10) {
        setError('Phone number is too short (must be exactly 10 digits).');
        return;
    }
    if (cleanPhone.length > 10) {
        setError('Phone number is too long (must be exactly 10 digits).');
        return;
    }
    
    const phoneRegex = /^05\d-?\d{7}$/;
    if (!phoneRegex.test(rawPhone)) {
        setError('Invalid phone format. Must be 10 digits starting with 05 (e.g., 0521234567 or 054-1234567).');
        return;
    }

    // Password validation logic
    if (formData.password.trim() || formData.confirmPassword.trim()) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      if (!passwordRegex.test(formData.password)) {
        setError('New password must be at least 8 characters long and contain letters and numbers.');
        return;
      }
    }

    const updatePayload = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      image: formData.image
    };

    if (formData.password.trim()) {
      updatePayload.password = formData.password;
    }

    // Geolocation Validation Logic
    if (formData.lat !== '' || formData.lng !== '') {
      if (formData.lat === '' || formData.lng === '') {
         setError('Both Latitude and Longitude must be provided together.');
         return;
      }
      
      const numLat = Number(formData.lat);
      const numLng = Number(formData.lng);

      if (isNaN(numLat) || numLat < -90 || numLat > 90) {
        setError('Latitude must be a valid number between -90 and 90.');
        return;
      }
      if (isNaN(numLng) || numLng < -180 || numLng > 180) {
        setError('Longitude must be a valid number between -180 and 180.');
        return;
      }

      // Add to payload if valid
      updatePayload.lat = numLat;
      updatePayload.lng = numLng;
    }

    try {
      const res = await api.patch(`/api/users/${currentUser.id}`, updatePayload);
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to update profile.');
      }

      setSuccess('Profile updated successfully!');
      setIsEditing(false); 
      setFormData({ ...formData, password: '', confirmPassword: '' }); 
      
      // Dispatch event to globally update TopNav and HomePage
      window.dispatchEvent(new Event('userLocationChanged')); 

    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <div className="loading-container"><div className="spinner" /></div>;

  return (
    <div className="container mt-5 mb-5">
      <div className="border rounded p-4 shadow-sm" style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'var(--bg-card)' }}>
        
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">My Profile</h2>
          {!isEditing ? (
            <button className="btn btn-outline-primary btn-sm" onClick={() => { setIsEditing(true); setSuccess(''); }}>
              ✏️ Edit Profile
            </button>
          ) : (
            <button className="btn btn-outline-secondary btn-sm" onClick={() => { setIsEditing(false); setFormData({...formData, password: '', confirmPassword: ''}); }}>
              Cancel
            </button>
          )}
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="text-center mb-4">
          {formData.image ? (
            <img 
              src={formData.image} 
              alt="Profile" 
              className="rounded-circle border" 
              style={{ width: '120px', height: '120px', objectFit: 'cover' }} 
            />
          ) : (
            <div className="rounded-circle border d-inline-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px', backgroundColor: 'var(--bg-body)', fontSize: '3rem' }}>
              👤
            </div>
          )}
          
          {isEditing && (
            <div className="mt-3">
              <input type="file" accept=".jpg, .jpeg" onChange={handleFileChange} ref={fileInputRef} style={{ display: 'none' }} />
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => fileInputRef.current.click()}>
                📁 Change Image
              </button>
              {formData.image && (
                <span className="ms-2 text-danger fw-bold" style={{ cursor: 'pointer', fontSize: '0.85rem' }} onClick={() => setFormData({...formData, image: ''})}>
                  🗑️ Remove
                </span>
              )}
            </div>
          )}
        </div>

        <form onSubmit={handleSave}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label" style={{ color: 'var(--text-secondary)' }}>Full Name</label>
              <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} disabled={!isEditing} />
            </div>
            <div className="col-md-6">
              <label className="form-label" style={{ color: 'var(--text-secondary)' }}>Phone Number</label>
              <input type="text" className="form-control" name="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label" style={{ color: 'var(--text-secondary)' }}>Email (Cannot be changed)</label>
            <input type="email" className="form-control" value={formData.email} disabled />
          </div>

          <div className="mb-4">
            <label className="form-label" style={{ color: 'var(--text-secondary)' }}>Account Type</label>
            <input type="text" className="form-control" value={formData.role === 'owner' ? '🏪 Restaurant Owner' : '👤 Regular User'} disabled />
          </div>

          {/* Location Fields Section */}
          <div className="mb-4 border-top pt-3">
            <label className="form-label text-info">Saved Location (Coordinates)</label>
            <div className="row">
              <div className="col-md-6 mb-2">
                <label className="form-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Latitude</label>
                <input 
                  type="number" 
                  step="any"
                  className="form-control" 
                  name="lat" 
                  value={formData.lat} 
                  onChange={handleChange} 
                  disabled={!isEditing} 
                  placeholder="e.g. 32.0853" 
                />
              </div>
              <div className="col-md-6 mb-2">
                <label className="form-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Longitude</label>
                <input 
                  type="number" 
                  step="any"
                  className="form-control" 
                  name="lng" 
                  value={formData.lng} 
                  onChange={handleChange} 
                  disabled={!isEditing} 
                  placeholder="e.g. 34.7818" 
                />
              </div>
            </div>
          </div>

          {/* Password fields section (Visible only in Edit Mode) */}
          {isEditing && (
            <div className="mb-4 border-top pt-3">
              <label className="form-label text-warning">Change Password (Optional)</label>
              <div className="row">
                <div className="col-md-6 mb-2">
                  <input type="password" className="form-control" name="password" value={formData.password} onChange={handleChange} placeholder="New password" />
                </div>
                <div className="col-md-6 mb-2">
                  <input type="password" className="form-control" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm new password" />
                </div>
              </div>
              <div className="form-text" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Leave these empty if you don't want to change your current password.
              </div>
            </div>
          )}

          {isEditing && (
            <div className="d-grid">
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </div>
          )}
        </form>

      </div>
    </div>
  );
}