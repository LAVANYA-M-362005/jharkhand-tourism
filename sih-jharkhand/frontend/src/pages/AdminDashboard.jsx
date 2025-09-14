import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [listings, setListings] = useState([]);
  const [message, setMessage] = useState('');

  const fetchListings = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('Not authorized. Please log in as an admin.');
      return;
    }

    try {
      const res = await axios.get('http://localhost:5000/api/listings/unverified', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setListings(res.data);
      setMessage('');
    } catch (err) {
      console.error(err);
      setMessage('Failed to fetch listings. Are you logged in as an admin?');
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const verifyListing = async (id) => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      await axios.post(`http://localhost:5000/api/listings/${id}/verify`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setMessage('Listing verified successfully.');
      fetchListings(); // Refresh the list
    } catch (err) {
      console.error(err);
      setMessage('Failed to verify listing.');
    }
  };

  return (
    <div className="admin-dashboard-container">
      <h1>Admin Dashboard</h1>
      <p className="small">Review unverified listings.</p>
      {message && <div className="status-message">{message}</div>}
      <div className="listings-grid">
        {listings.length === 0 ? (
          <p className="no-listings-message">No unverified listings found.</p>
        ) : (
          listings.map(l => (
            <div className="listing-card" key={l._id}>
              <h3>{l.title}</h3>
              <p className="small">By: {l.owner?.name || 'N/A'}</p>
              <p>{l.description?.slice(0, 100)}...</p>
              <button onClick={() => verifyListing(l._id)} className="verify-button">Verify</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}