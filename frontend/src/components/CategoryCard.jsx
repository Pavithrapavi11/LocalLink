import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/CategoryCard.css';

const CategoryCard = ({ category, count }) => {
  const navigate = useNavigate();

  return (
    <div className="category-card" onClick={() => navigate(`/category/${category.name}`)}>
      <div className="category-icon">{category.icon}</div>
      <h3>{category.name}</h3>
      {count !== undefined && <p className="vendor-count">{count} vendors</p>}
    </div>
  );
};

export default CategoryCard;
