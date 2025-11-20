import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ReviewCard from '../components/ReviewCard';
import RatingStars from '../components/RatingStars';
import { vendorAPI, reviewAPI } from '../services/api';
import '../styles/VendorDetail.css';

const VendorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vendor, setVendor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchVendorDetails();
  }, [id]);

  const fetchVendorDetails = async () => {
    try {
      const [vendorRes, reviewsRes] = await Promise.all([
        vendorAPI.getVendorById(id),
        reviewAPI.getVendorReviews(id)
      ]);
      
      setVendor(vendorRes.data.vendor);
      setReviews(reviewsRes.data.reviews);
    } catch (error) {
      console.error('Error fetching vendor:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      setMessage('Please select a rating');
      return;
    }

    setSubmitting(true);
    setMessage('');

    try {
      await reviewAPI.createReview({
        vendorId: id,
        rating,
        comment
      });
      
      setMessage('Review submitted successfully!');
      setShowReviewForm(false);
      setRating(0);
      setComment('');
      fetchVendorDetails();
    } catch (error) {
      setMessage('Error submitting review: ' + (error.response?.data?.error || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading-spinner"></div>;
  }

  if (!vendor) {
    return (
      <div className="container">
        <h2>Vendor not found</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="vendor-detail-page">
      <Navbar />
      
      <div className="container vendor-detail-content">
        <button onClick={() => navigate(-1)} className="btn-back">
          ← Back
        </button>

        <div className="vendor-header">
          <div className="vendor-images">
            {vendor.images && vendor.images.length > 0 ? (
              <div className="image-gallery">
                <img 
                  src={vendor.images[0].startsWith('http') ? vendor.images[0] : `http://localhost:5000${vendor.images[0]}`} 
                  alt={vendor.businessName}
                  className="main-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/600x400?text=No+Image';
                  }}
                />
                <div className="thumbnail-grid">
                  {vendor.images.slice(1, 5).map((img, idx) => (
                    <img 
                      key={idx}
                      src={img.startsWith('http') ? img : `http://localhost:5000${img}`} 
                      alt={`${vendor.businessName} ${idx + 2}`}
                      className="thumbnail"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/150x150?text=No+Image';
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="no-images">📷 No images available</div>
            )}
          </div>

          <div className="vendor-info-main">
            <h1>{vendor.businessName}</h1>
            <p className="category">🏷️ {vendor.category}</p>
            
            <div className="rating-section">
              <RatingStars rating={vendor.rating.average} size="large" />
              <span className="rating-text">
                {vendor.rating.average.toFixed(1)} ({vendor.rating.count} reviews)
              </span>
            </div>

            <div className="price-range">
              💰 ₹{vendor.pricing.min} - ₹{vendor.pricing.max}
            </div>

            <div className="service-badges">
              {vendor.serviceOptions.dineIn && <span className="badge">🍽️ Dine-in</span>}
              {vendor.serviceOptions.takeaway && <span className="badge">🥡 Takeaway</span>}
              {vendor.serviceOptions.delivery && <span className="badge">🚗 Delivery</span>}
            </div>

            <div className="location-info">
              <h3>📍 Location</h3>
              <p>{vendor.location.address}</p>
              {vendor.distance && <p className="distance">Distance: {vendor.distance} km away</p>}
            </div>
          </div>
        </div>

        <div className="vendor-description">
          <h2>About</h2>
          <p>{vendor.description}</p>
        </div>

        <div className="reviews-section">
          <div className="reviews-header">
            <h2>Reviews ({reviews.length})</h2>
            {!showReviewForm && (
              <button 
                onClick={() => setShowReviewForm(true)}
                className="btn btn-primary"
              >
                Write a Review
              </button>
            )}
          </div>

          {message && (
            <div className={message.includes('Error') ? 'error-message' : 'success-message'}>
              {message}
            </div>
          )}

          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="review-form">
              <h3>Write Your Review</h3>
              
              <div className="form-group">
                <label>Rating</label>
                <RatingStars 
                  rating={rating} 
                  interactive={true} 
                  onRate={setRating}
                  size="large"
                />
              </div>

              <div className="form-group">
                <label>Comment (Optional)</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows="4"
                  placeholder="Share your experience..."
                />
              </div>

              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
                <button 
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="reviews-list">
            {reviews.length === 0 ? (
              <p className="no-reviews">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map(review => (
                <ReviewCard key={review._id} review={review} />
              ))
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VendorDetail;
