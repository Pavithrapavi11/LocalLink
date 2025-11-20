import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { vendorAPI, categoryAPI } from '../services/api';
import '../styles/VendorDashboard.css';

const VendorDashboard = () => {
  const [vendorProfile, setVendorProfile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    businessName: '',
    description: '',
    category: '',
    pricingMin: '',
    pricingMax: '',
    address: '',
    lat: '',
    lng: '',
    dineIn: false,
    takeaway: false,
    delivery: false
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesRes] = await Promise.all([
        categoryAPI.getCategories()
      ]);
      setCategories(categoriesRes.data.categories);

      try {
        const vendorRes = await vendorAPI.getMyProfile();
        const vendor = vendorRes.data.vendor;
        setVendorProfile(vendor);
        setFormData({
          businessName: vendor.businessName,
          description: vendor.description,
          category: vendor.category,
          pricingMin: vendor.pricing.min,
          pricingMax: vendor.pricing.max,
          address: vendor.location.address,
          lat: vendor.location.coordinates.lat,
          lng: vendor.location.coordinates.lng,
          dineIn: vendor.serviceOptions.dineIn,
          takeaway: vendor.serviceOptions.takeaway,
          delivery: vendor.serviceOptions.delivery
        });
      } catch (err) {
        console.log('No existing vendor profile');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('businessName', formData.businessName);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('pricing', JSON.stringify({
        min: parseFloat(formData.pricingMin) || 0,
        max: parseFloat(formData.pricingMax) || 0,
        currency: 'INR'
      }));
      formDataToSend.append('location', JSON.stringify({
        address: formData.address,
        coordinates: {
          lat: parseFloat(formData.lat) || 0,
          lng: parseFloat(formData.lng) || 0
        }
      }));
      formDataToSend.append('serviceOptions', JSON.stringify({
        dineIn: formData.dineIn,
        takeaway: formData.takeaway,
        delivery: formData.delivery
      }));

      if (images.length > 0) {
        for (let i = 0; i < images.length; i++) {
          formDataToSend.append('images', images[i]);
        }
      }

      await vendorAPI.createOrUpdate(formDataToSend);
      setMessage('Profile saved successfully!');
      fetchData();
    } catch (error) {
      setMessage('Error saving profile: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vendor-dashboard">
      <Navbar />
      
      <div className="container dashboard-content">
        <h1>🏪 Vendor Dashboard</h1>
        
        {message && (
          <div className={message.includes('Error') ? 'error-message' : 'success-message'}>
            {message}
          </div>
        )}

        {vendorProfile && (
          <div className="profile-stats">
            <div className="stat-card">
              <h3>⭐ {vendorProfile.rating.average.toFixed(1)}</h3>
              <p>Average Rating</p>
            </div>
            <div className="stat-card">
              <h3>📝 {vendorProfile.rating.count}</h3>
              <p>Total Reviews</p>
            </div>
            <div className="stat-card">
              <h3>📷 {vendorProfile.images.length}</h3>
              <p>Photos</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="vendor-form">
          <div className="form-section">
            <h2>Business Information</h2>
            
            <div className="form-group">
              <label>Business Name *</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat.name}>{cat.icon} {cat.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Pricing</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Min Price (₹)</label>
                <input
                  type="number"
                  name="pricingMin"
                  value={formData.pricingMin}
                  onChange={handleChange}
                  min="0"
                  placeholder="e.g. 50"
                />
              </div>
              <div className="form-group">
                <label>Max Price (₹)</label>
                <input
                  type="number"
                  name="pricingMax"
                  value={formData.pricingMax}
                  onChange={handleChange}
                  min="0"
                  placeholder="e.g. 500"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Location</h2>
            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Latitude</label>
                <input
                  type="number"
                  step="any"
                  name="lat"
                  value={formData.lat}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Longitude</label>
                <input
                  type="number"
                  step="any"
                  name="lng"
                  value={formData.lng}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Service Options</h2>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="dineIn"
                  checked={formData.dineIn}
                  onChange={handleChange}
                />
                🍽️ Dine-in
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="takeaway"
                  checked={formData.takeaway}
                  onChange={handleChange}
                />
                🥡 Takeaway
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="delivery"
                  checked={formData.delivery}
                  onChange={handleChange}
                />
                🚗 Delivery
              </label>
            </div>
          </div>

          <div className="form-section">
            <h2>Photos</h2>
            <div className="form-group">
              <label>Upload Images (Max 10)</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
              />
            </div>
            {vendorProfile && vendorProfile.images.length > 0 && (
              <div className="existing-images">
                <p>Current images: {vendorProfile.images.length}</p>
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default VendorDashboard;
