import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/VendorCard.css';

const VendorCard = ({ vendor }) => {
  const navigate = useNavigate();

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<span key={i} className="star filled">★</span>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<span key={i} className="star half">★</span>);
      } else {
        stars.push(<span key={i} className="star">☆</span>);
      }
    }
    return stars;
  };

  return (
    <div className="vendor-card" onClick={() => navigate(`/vendor/${vendor._id}`)}>
      <div className="vendor-image">
        {vendor.images && vendor.images.length > 0 ? (
          <img 
            src={vendor.images[0].startsWith('http') ? vendor.images[0] : `http://localhost:5000${vendor.images[0]}`} 
            alt={vendor.businessName} 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
            }}
          />
        ) : (
          <div className="no-image">📷 No Image</div>
        )}
        
        {vendor.distance && (
          <div className="distance-badge">📍 {vendor.distance} km</div>
        )}
      </div>

      <div className="vendor-info">
        <h3>{vendor.businessName}</h3>
        <p className="vendor-category">🏷️ {vendor.category}</p>
        <p className="vendor-description">{vendor.description.substring(0, 100)}...</p>

        <div className="vendor-rating">
          <div className="stars">{renderStars(vendor.rating?.average || 0)}</div>
          <span className="rating-text">
            {vendor.rating?.average?.toFixed(1) || 0} ({vendor.rating?.count || 0} reviews)
          </span>
        </div>

        <div className="vendor-price">
          💰 ₹{vendor.pricing?.min} - ₹{vendor.pricing?.max}
        </div>

        <div className="service-badges">
          {vendor.serviceOptions?.dineIn && <span className="badge">🍽️ Dine-in</span>}
          {vendor.serviceOptions?.takeaway && <span className="badge">🥡 Takeaway</span>}
          {vendor.serviceOptions?.delivery && <span className="badge">🚗 Delivery</span>}
        </div>
      </div>
    </div>
  );
};

export default VendorCard;
