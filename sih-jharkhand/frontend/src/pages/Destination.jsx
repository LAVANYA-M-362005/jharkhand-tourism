import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Map from '../components/Map';

export default function DestinationPage() {
  const { id } = useParams();
  const [dest, setDest] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/destinations/${id}`)
      .then(r => setDest(r.data))
      .catch(e => console.error(e));
  }, [id]);

  if (!dest) {
    return (
      <div className="container destination-page">
        <div className="card loading-card">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container destination-page">
      <div className="card destination-details">
        <h2 className="destination-title">{dest.name}</h2>
        <p className="destination-short-desc small">{dest.shortDescription}</p>
        <p className="destination-long-desc">{dest.longDescription}</p>

        {dest.location?.coordinates && (
          <div className="destination-location">
            <h3 className="location-heading">Location</h3>
            <Map coordinates={dest.location.coordinates} />
          </div>
        )}

        <div className="action-links">
          <a className="link" href="#">Preview 360° (demo)</a>
        </div>
      </div>
    </div>
  );
}