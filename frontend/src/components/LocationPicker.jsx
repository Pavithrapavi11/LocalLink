import React, { useState } from 'react';
import '../styles/LocationPicker.css';

const LocationPicker = ({ onLocationSelect }) => {
  const [address, setAddress] = useState('');
  const [useGPS, setUseGPS] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleManualLocation = () => {
    if (!address.trim()) {
      setError('Please enter an address');
      return;
    }
    
    // For demo: use default coordinates
    onLocationSelect({
      address,
      coordinates: { lat: 40.7128, lng: -74.0060 }
    });
    setError('');
  };

  const handleGPSLocation = () => {
    setLoading(true);
    setError('');

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          
          onLocationSelect({
            address: `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`,
            coordinates: coords
          });
          
          setUseGPS(true);
          setLoading(false);
        },
        (error) => {
          setError('Failed to get location. Please enable GPS.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
    }
  };

  return (
    <div className="location-picker">
      <h3>📍 Set Your Location</h3>
      
      <div className="location-method">
        <label>Enter Address Manually</label>
        <div className="manual-location">
          <input
            type="text"
            placeholder="Enter your address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <button onClick={handleManualLocation} className="btn btn-primary">
            Set Location
          </button>
        </div>
      </div>

      <div className="divider">OR</div>

      <button
        onClick={handleGPSLocation}
        disabled={loading}
        className="btn btn-secondary gps-button"
      >
        {loading ? '🔄 Getting Location...' : '🎯 Use GPS Location'}
      </button>

      {error && <p className="error-message">{error}</p>}
      {useGPS && <p className="success-message">✅ Location detected successfully!</p>}
    </div>
  );
};

export default LocationPicker;
