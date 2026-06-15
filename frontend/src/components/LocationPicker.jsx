import React, { useState, useEffect } from 'react';
import api from '../api/api';

// LOGIC EXPLANATION: A predefined dictionary mapping exact coordinates from seedData to human-readable names.
const KNOWN_LOCATIONS = [
  { name: 'Tel Aviv Center', lat: 32.0853, lng: 34.7818 },
  { name: 'Tel Aviv', lat: 32.0733, lng: 34.7700 },
  { name: 'Ramat Aviv', lat: 32.1093, lng: 34.8030 },
  { name: 'Haifa', lat: 32.8191, lng: 34.9983 },
  { name: 'Jerusalem', lat: 31.7683, lng: 35.2137 },
  { name: 'Florentin, TLV', lat: 32.0645, lng: 34.7705 },
  { name: 'Holon', lat: 32.0104, lng: 34.7758 },
  { name: 'Rishon LeZion', lat: 31.9616, lng: 34.8021 },
  { name: 'Herzliya', lat: 32.1663, lng: 34.8432 },
  { name: 'Neve Tzedek, TLV', lat: 32.0592, lng: 34.7634 },
  { name: 'Beer Sheva', lat: 34.8878, lng: 31.2530 },
  { name: 'Dizengoff, TLV', lat: 32.0722, lng: 34.7735 },
  { name: 'Ibn Gabirol, TLV', lat: 32.0830, lng: 34.7800 },
  { name: 'Rothschild Blvd', lat: 32.0792, lng: 34.7738 }
];

/**
 * @description Compares user coordinates to the dictionary and returns a beautiful display name.
 * Uses Math.abs to prevent tiny floating-point inconsistencies.
 */
function getDisplayLocation(userLat, userLng) {
  if (userLat === undefined || userLng === undefined) return 'Set Location';
  
  const numLat = Number(userLat);
  const numLng = Number(userLng);

  const matchedCity = KNOWN_LOCATIONS.find(loc => 
    Math.abs(loc.lat - numLat) < 0.0001 && Math.abs(loc.lng - numLng) < 0.0001
  );

  // Return the friendly name if found, otherwise return the raw coordinates formatted nicely
  return matchedCity ? matchedCity.name : `${numLat.toFixed(4)}, ${numLng.toFixed(4)}`;
}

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
          backgroundColor: 'var(--bg-card, #f8f9fa)'
        }}
        title="Set your delivery location"
      >
        <span>📍</span>
        <span style={{ fontWeight: '500' }}>
          {/* LOGIC EXPLANATION: We call our helper function instead of raw printing */}
          {userLocation 
            ? getDisplayLocation(userLocation.lat, userLocation.lng) 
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