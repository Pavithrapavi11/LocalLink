import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <div className="navbar-brand">
          <h2>🔗 LocalLink</h2>
        </div>
        
        <div className="navbar-user">
          <span className="user-name">👋 {user?.name}</span>
          <span className="user-type-badge">
            {user?.userType === 'vendor' ? '🏪 Vendor' : '👤 Customer'}
          </span>
          <button onClick={logout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
