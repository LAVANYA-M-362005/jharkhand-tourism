import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// A simple fix for Leaflet's default icon issue with bundlers like Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

export default function Map({ coordinates }) {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (!mapContainer.current || !coordinates || coordinates.length < 2) return;

    // Initialize the map only once
    if (map.current) {
      map.current.remove();
    }

    const initialCoordinates = [coordinates[1], coordinates[0]]; // Leaflet uses [lat, lng]
    map.current = L.map(mapContainer.current).setView(initialCoordinates, 12);

    // Add the OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map.current);

    // Add a marker to the map
    L.marker(initialCoordinates).addTo(map.current)
      .bindPopup('Destination Location').openPopup();

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, [coordinates]);

  return (
    <div ref={mapContainer} className="map-container" />
  );
}