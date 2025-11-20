import React from 'react';
import RatingStars from './RatingStars';
import '../styles/ReviewCard.css';

const ReviewCard = ({ review }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="reviewer-info">
          <div className="reviewer-avatar">
            {review.customerId?.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div>
            <h4>{review.customerId?.name || 'Anonymous'}</h4>
            <p className="review-date">{formatDate(review.createdAt)}</p>
          </div>
        </div>
        <RatingStars rating={review.rating} size="small" />
      </div>
      
      {review.comment && (
        <p className="review-comment">{review.comment}</p>
      )}
    </div>
  );
};

export default ReviewCard;
