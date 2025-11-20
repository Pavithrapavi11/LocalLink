import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryCard from '../components/CategoryCard';
import VendorCard from '../components/VendorCard';
import FilterPanel from '../components/FilterPanel';
import { categoryAPI, vendorAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/CustomerHome.css';

const CustomerHome = () => {
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  const { user } = useAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesRes, vendorsRes] = await Promise.all([
        categoryAPI.getCategories(),
        vendorAPI.getVendors({})
        // Removed location filtering to show all vendors
      ]);
      
      setCategories(categoriesRes.data.categories);
      setVendors(vendorsRes.data.vendors);
      setFilteredVendors(vendorsRes.data.vendors);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (!term) {
      setFilteredVendors(vendors);
      return;
    }
    
    const filtered = vendors.filter(vendor =>
      vendor.businessName.toLowerCase().includes(term.toLowerCase()) ||
      vendor.category.toLowerCase().includes(term.toLowerCase()) ||
      vendor.description.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredVendors(filtered);
  };

  const handleFilterChange = async (filters) => {
    try {
      const params = {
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
    <div className="customer-home">
      <Navbar />
      
      <div className="hero-section">
        <div className="container">
          <h1>Discover Local Vendors Near You</h1>
          <p>Support local businesses in your community</p>
          
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for vendors, categories..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>
      </div>

      <div className="container main-content">
        <section className="categories-section">
          <h2>Browse by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        </section>

        <section className="vendors-section">
          <div className="section-header">
            <h2>All Vendors ({filteredVendors.length})</h2>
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
                  <p>No vendors found</p>
                </div>
              ) : (
                filteredVendors.map((vendor) => (
                  <VendorCard key={vendor._id} vendor={vendor} />
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default CustomerHome;
