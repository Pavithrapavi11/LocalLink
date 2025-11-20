import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import LocationPicker from '../components/LocationPicker';
import '../styles/ProfileSetup.css';

const ProfileSetup = () => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { updateUser } = useAuth();
  const navigate = useNavigate();

  const handleLocationSelect = (loc) => {
    setLocation(loc);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!location) {
      setError('Please set your location');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authAPI.completeProfile({
        name,
        address: location.address,
        coordinates: location.coordinates
      });
      
      updateUser(response.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-setup-page">
      <div className="profile-setup-container">
        <div className="setup-header">
          <h1>Complete Your Profile</h1>
          <p>Let's get to know you better</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="setup-form">
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
            />
          </div>

          <LocationPicker onLocationSelect={handleLocationSelect} />

          {location && (
            <div className="location-preview">
              <p>✅ Location set: {location.address}</p>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !name || !location}
          >
            {loading ? 'Saving...' : 'Continue'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;
