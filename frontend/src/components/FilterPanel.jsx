import React, { useState } from 'react';
import '../styles/FilterPanel.css';

const FilterPanel = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    minRating: '',
    minPrice: '',
    maxPrice: '',
    serviceType: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      minRating: '',
      minPrice: '',
      maxPrice: '',
      serviceType: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>🔍 Filters</h3>
        <button onClick={handleReset} className="btn-reset">Reset</button>
      </div>

      <div className="filter-group">
        <label>Minimum Rating</label>
        <select name="minRating" value={filters.minRating} onChange={handleChange}>
          <option value="">All Ratings</option>
          <option value="4">4+ Stars</option>
          <option value="3">3+ Stars</option>
          <option value="2">2+ Stars</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range</label>
        <div className="price-inputs">
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handleChange}
          />
          <span>-</span>
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Service Type</label>
        <select name="serviceType" value={filters.serviceType} onChange={handleChange}>
          <option value="">All Services</option>
          <option value="dineIn">Dine-in</option>
          <option value="takeaway">Takeaway</option>
          <option value="delivery">Delivery</option>
        </select>
      </div>
    </div>
  );
};

export default FilterPanel;
