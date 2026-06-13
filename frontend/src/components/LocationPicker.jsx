import React, { useState, useEffect } from 'react';
import api from '../api/api';

export default function LocationPicker({ userId, initialLat, initialLng }) {
  const [userLocation, setUserLocation] = useState(null); 
  const [showLocMenu, setShowLocMenu]   = useState(false); 
  const [editLat, setEditLat]           = useState(''); 
  const [editLng, setEditLng]           = useState(''); 
  const [locError, setLocError]         = useState('');

  useEffect(() => {
    if (initialLat !== undefined && initialLng !== undefined) {
      setUserLocation({ lat: initialLat, lng: initialLng });
      setEditLat(initialLat);
      setEditLng(initialLng);
    }
  }, [initialLat, initialLng]);

  async function handleSaveLocation() {
    if (editLat === '' || editLng === '') {
      setLocError('Both fields are required.');
      return;
    }

    const numLat = Number(editLat);
    const numLng = Number(editLng);

    if (isNaN(numLat) || numLat < -90 || numLat > 90) {
      setLocError('Latitude must be between -90 and 90.');
      return;
    }
    if (isNaN(numLng) || numLng < -180 || numLng > 180) {
      setLocError('Longitude must be between -180 and 180.');
      return;
    }

    setLocError('');
    
    try {
      const response = await api.patch(`/api/users/${userId}`, {
        lat: numLat,
        lng: numLng
      });

      if (!response.ok) {
        throw new Error('Failed to update location on server.');
      }

      setUserLocation({ lat: numLat, lng: numLng });
      setShowLocMenu(false); 

      // FIX (Task 1): Dispatch a custom event so other components know the location changed!
      window.dispatchEvent(new Event('userLocationChanged'));
      
    } catch (err) {
      setLocError(err.message);
    }
  }

  return (
    <div className="position-relative">
      <div 
        onClick={() => setShowLocMenu(!showLocMenu)}
        style={{ 
          cursor: 'pointer', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '5px',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          padding: '5px 10px',
          borderRadius: '20px',
          backgroundColor: 'var(--bg-card, #f8f9fa)' // Added solid fallback color
        }}
        title="Set your delivery location"
      >
        <span>📍</span>
        <span>
          {userLocation 
            ? `${userLocation.lat}, ${userLocation.lng}` 
            : 'Set Location'}
        </span>
      </div>

    {showLocMenu && (
        <div 
          className="position-absolute shadow-lg rounded border p-3"
          style={{ 
            top: '120%', 
            left: '0', 
            width: '250px', 
            backgroundColor: 'var(--bg-card)', 
            color: 'var(--text-primary)',
            zIndex: 9999,
            opacity: 1
          }}
        >
          <h6 className="mb-3" style={{ margin: 0 }}>Delivery Location</h6>
          
          {locError && <div className="text-danger mb-2" style={{ fontSize: '0.8rem' }}>{locError}</div>}
          
          <div className="mb-2">
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Latitude (-90 to 90)</label>
            <input 
              type="number" 
              step="any"
              className="form-control form-control-sm" 
              value={editLat} 
              onChange={e => setEditLat(e.target.value)} 
              placeholder="e.g. 32.0853"
            />
          </div>
          
          <div className="mb-3">
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Longitude (-180 to 180)</label>
            <input 
              type="number" 
              step="any"
              className="form-control form-control-sm" 
              value={editLng} 
              onChange={e => setEditLng(e.target.value)} 
              placeholder="e.g. 34.7818"
            />
          </div>
          
          <div className="d-flex justify-content-between">
            <button className="btn btn-sm btn-secondary" onClick={() => setShowLocMenu(false)}>Cancel</button>
            <button className="btn btn-sm btn-primary" onClick={handleSaveLocation}>Save</button>
          </div>
        </div>
      )}
    </div>
  );
}