import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VendorCard from '../components/VendorCard';
import FilterPanel from '../components/FilterPanel';
import { vendorAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/CategoryPage.css';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchVendors();
  }, [categoryName]);

  const fetchVendors = async () => {
    try {
      const response = await vendorAPI.getVendors({
        category: categoryName
        // Removed location filtering to show all vendors
      });
      
      setVendors(response.data.vendors);
      setFilteredVendors(response.data.vendors);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (filters) => {
    try {
      const params = {
        category: categoryName,
        // Removed location filtering to show all vendors
        ...filters
      };
      
      const response = await vendorAPI.getVendors(params);
      setFilteredVendors(response.data.vendors);
    } catch (error) {
      console.error('Error applying filters:', error);
    }
  };

  if (loading) {
    return <div className="loading-spinner"></div>;
  }

  return (
    <div className="category-page">
      <Navbar />
      
      <div className="category-header">
        <div className="container">
          <button onClick={() => navigate(-1)} className="btn-back">
            ← Back
          </button>
          <h1>{categoryName}</h1>
          <p>{filteredVendors.length} vendors found</p>
        </div>
      </div>

      <div className="container category-content">
        <div className="content-header">
          <button
            className="btn btn-outline"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="vendors-layout">
          {showFilters && (
            <div className="filters-sidebar">
              <FilterPanel onFilterChange={handleFilterChange} />
            </div>
          )}

          <div className="vendors-grid">
            {filteredVendors.length === 0 ? (
              <div className="no-results">
                <h2>No vendors found in this category</h2>
                <p>Try adjusting your filters or browse other categories</p>
              </div>
            ) : (
              filteredVendors.map((vendor) => (
                <VendorCard key={vendor._id} vendor={vendor} />
              ))
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;
