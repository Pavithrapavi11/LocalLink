import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import ProfileSetup from './pages/ProfileSetup';
import CustomerHome from './pages/CustomerHome';
import VendorDashboard from './pages/VendorDashboard';
import VendorDetail from './pages/VendorDetail';
import CategoryPage from './pages/CategoryPage';
import './styles/App.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedType }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <div className="loading-spinner"></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedType && user?.userType !== allowedType) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// App Routes
const AppRoutes = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/" replace /> : <Login />
      } />
      
      <Route path="/profile-setup" element={
        <ProtectedRoute>
          <ProfileSetup />
        </ProtectedRoute>
      } />

      <Route path="/" element={
        <ProtectedRoute>
          {user?.userType === 'customer' ? <CustomerHome /> : <VendorDashboard />}
        </ProtectedRoute>
      } />

      <Route path="/category/:categoryName" element={
        <ProtectedRoute allowedType="customer">
          <CategoryPage />
        </ProtectedRoute>
      } />

      <Route path="/vendor/:id" element={
        <ProtectedRoute allowedType="customer">
          <VendorDetail />
        </ProtectedRoute>
      } />

      <Route path="/dashboard" element={
        <ProtectedRoute allowedType="vendor">
          <VendorDashboard />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <AppRoutes />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
