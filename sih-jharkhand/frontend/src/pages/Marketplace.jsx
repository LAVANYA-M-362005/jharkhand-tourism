import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Marketplace(){
  const [listings, setListings] = useState([]);
  useEffect(()=> {
    axios.get('http://localhost:5000/api/listings')
      .then(r => setListings(r.data))
      .catch(e => console.error(e));
  }, []);
  return (
    <div className="container marketplace-page">
      <h1>Marketplace</h1>
      <p className="small subtitle">Handicrafts, homestays & experiences</p>
      <div className="listing-grid">
        {listings.map(l => (
          <div className="listing-card" key={l._id}>
            {l.images && l.images.length > 0 && (
              <img
                src={l.images[0]} // Display the first image
                alt={l.title}
                className="listing-image"
              />
            )}
            <div className="card-content">
              <h3>{l.title}</h3>
              <p className="small category-price">{l.category} — ₹{l.price ?? 'NA'}</p>
              <p className="listing-description">{l.description?.slice(0,120)}</p>
              <div className="card-footer">
                <Link to="#" className="link">View</Link>
                <div className={`status-badge ${l.verified ? 'verified' : 'not-verified'}`}>
                  {l.verified ? 'Verified' : 'Not verified'}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}