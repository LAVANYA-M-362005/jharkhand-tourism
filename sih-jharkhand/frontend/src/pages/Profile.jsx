import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Profile() {
  const [listings, setListings] = useState([]);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('You must be logged in to view your profile.');
      return;
    }

    // Decode the token to get user info (basic, for display purposes)
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const decoded = JSON.parse(window.atob(base64));
      setUser(decoded);
    } catch (error) {
      console.error('Failed to decode token:', error);
      setMessage('Failed to load user information.');
      return;
    }

    // Fetch the user's listings
    axios.get('http://localhost:5000/api/listings/my', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      setListings(res.data);
    })
    .catch(err => {
      console.error(err);
      setMessage('Failed to fetch your listings. Please log in again.');
    });
  }, []);

  return (
    <div className="container">
      <h1>My Profile</h1>
      {message ? (
        <p className="small">{message}</p>
      ) : (
        <>
          {user && (
            <div className="card" style={{ marginBottom: 20 }}>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </div>
          )}
          <h2>My Listings</h2>
          <div className="grid">
            {listings.length === 0 ? (
              <p className="small">You have not created any listings yet.</p>
            ) : (
              listings.map(l => (
                <div className="card" key={l._id}>
                  <h3>{l.title}</h3>
                  <p className="small">{l.category} — ₹{l.price ?? 'NA'}</p>
                  <p>{l.description?.slice(0, 120)}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                    <span className="small">{l.verified ? 'Verified' : 'Pending Verification'}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}