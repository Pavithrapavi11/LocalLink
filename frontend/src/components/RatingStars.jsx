import React from 'react';
import '../styles/RatingStars.css';

const RatingStars = ({ rating, size = 'medium', interactive = false, onRate }) => {
  const handleClick = (value) => {
    if (interactive && onRate) {
      onRate(value);
    }
  };

  return (
    <div className={`rating-stars ${size} ${interactive ? 'interactive' : ''}`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <span
          key={value}
          className={`star ${value <= rating ? 'filled' : ''}`}
          onClick={() => handleClick(value)}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default RatingStars;
