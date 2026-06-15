import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import RestaurantModal from '../components/RestaurantModal'; // We need the modal for editing
import api from '../api/api';
import { getUserFromToken } from '../utils/auth';

/**
 * @description Page strictly for owners to view and manage ONLY their own restaurants.
 * Includes full edit and delete functionality.
 */
export default function MyRestaurantsPage() {
  // State to hold only the restaurants owned by the current user
  const [myRestaurants, setMyRestaurants] = useState([]);
  
  // State for loading spinner and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // States for handling the edit modal (copied from HomePage logic)
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  
  const navigate = useNavigate();
  // Get the logged-in user's details
  const currentUser = getUserFromToken();

  // Run this effect exactly once when the page loads
  useEffect(() => {
    // Security check: If someone is not logged in, or not an owner, kick them to the home page
    if (!currentUser || currentUser.role !== 'owner') {
      navigate('/');
      return;
    }
    // Fetch the restaurants if the user is a valid owner
    fetchMyRestaurants();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * @description Fetches all restaurants and filters them by the current user's ID
   */
  async function fetchMyRestaurants() {
    setLoading(true);
    try {
      // Get all restaurants from the server
      const res = await api.get('/api/restaurants');
      if (!res.ok) throw new Error('Failed to fetch restaurants');
      
      const allRestaurants = await res.json();
      
      // Filter logic: Keep only restaurants where the ownerId matches our currentUser.id
      const ownedRestaurants = allRestaurants.filter(r => r.ownerId === currentUser.id);
      
      // Update the state with the filtered list
      setMyRestaurants(ownedRestaurants);
      
    } catch (err) {
      setError(err.message || 'Network Error');
    } finally {
      // Stop the loading spinner
      setLoading(false);
    }
  }

  /**
   * @description Opens the modal with the specific restaurant data loaded into it
   * @param {Object} restaurant - The restaurant to edit
   */
  function handleEdit(restaurant) {
    setEditTarget(restaurant);
    setShowModal(true);
  }

  /**
   * @description Sends a DELETE request to the server and updates the UI
   * @param {string} id - The ID of the restaurant to delete
   */
  async function handleDelete(id) {
    // Prompt the user to confirm before doing permanent damage
    if (!window.confirm('Delete this restaurant and all its menu items?')) return;
    try {
      // Send delete request
      const res = await api.delete(`/api/restaurants/${id}`);
      if (res.ok || res.status === 204) {
        // Remove the deleted restaurant from our local state array so it vanishes from the screen
        setMyRestaurants(prev => prev.filter(r => r.id !== id));
      } else {
        const errData = await res.json().catch(() => ({}));
        setError(errData.error || 'Failed to delete restaurant.');
      }
    } catch {
      setError('Network error.');
    }
  }

  /**
   * @description Saves changes made in the modal (PATCH request)
   * @param {Object} data - The updated restaurant data from the modal
   */
  async function handleSave(data) {
    try {
      if (editTarget) {
        // Send a PATCH request to update the restaurant
        const res = await api.patch(`/api/restaurants/${editTarget.id}`, data);
        if (res.ok) {
          const updated = await res.json();
          // Update the specific restaurant in our state array with the new data
          setMyRestaurants(prev => prev.map(r => r.id === updated.id ? updated : r));
        } else {
          const errData = await res.json().catch(() => ({}));
          setError(errData.error || 'Failed to update restaurant.');
        }
      }
    } catch {
      setError('Network error.');
    } finally {
      // Close the modal and clear the target after saving
      setShowModal(false);
      setEditTarget(null);
    }
  }

  // Show a spinner while waiting for the server
  if (loading) return <div className="loading-container"><div className="spinner" /></div>;

  return (
    <div className="container mt-4 mb-5">
      <h2 className="section-title mb-1">My Restaurants</h2>
      <p className="section-subtitle mb-4">Manage the restaurants you own</p>

      {/* Display errors if they exist */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Conditional rendering: If the array is empty, show a nice empty state */}
      {myRestaurants.length === 0 && !error ? (
        <div className="empty-state">
          <h3>You don't own any restaurants yet</h3>
          <p>Go to the Home page and click the "+ Add a restaurant" button to get started.</p>
          <button className="btn btn-primary mt-2" onClick={() => navigate('/')}>
            Go to Home Page
          </button>
        </div>
      ) : (
        // If we have restaurants, render them in a grid
        <div className="restaurant-grid" style={{ paddingTop: '10px' }}>
          {myRestaurants.map(restaurant => (
            <RestaurantCard 
              key={restaurant.id} 
              restaurant={restaurant} 
              currentUser={currentUser} 
              onEdit={handleEdit}     // Pass our local handleEdit function
              onDelete={handleDelete} // Pass our local handleDelete function
            />
          ))}
        </div>
      )}

      {/* The Modal Component: Only renders when showModal is true */}
      {showModal && (
        <RestaurantModal
          restaurant={editTarget}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditTarget(null); }}
        />
      )}
    </div>
  );
}