import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import '../styles/Login.css';

const Login = () => {
  const [step, setStep] = useState(1); // 1: Select type, 2: Enter phone, 3: Enter OTP
  const [userType, setUserType] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOTP] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleUserTypeSelect = (type) => {
    setUserType(type);
    setStep(2);
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    
    if (!phone || phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await authAPI.sendOTP(phone, userType);
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authAPI.verifyOTP(phone, otp);
      const { token, user } = response.data;
      
      login(user, token);
      
      if (user.needsProfileSetup) {
        navigate('/profile-setup');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>🔗 LocalLink</h1>
          <p>Connecting you to trusted local vendors</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {step === 1 && (
          <div className="user-type-selection fade-in">
            <h2>Select Your Role</h2>
            <div className="type-cards">
              <div
                className="type-card"
                onClick={() => handleUserTypeSelect('customer')}
              >
                <div className="type-icon">👤</div>
                <h3>Customer</h3>
                <p>Discover local vendors</p>
              </div>
              
              <div
                className="type-card"
                onClick={() => handleUserTypeSelect('vendor')}
              >
                <div className="type-icon">🏪</div>
                <h3>Vendor</h3>
                <p>Grow your business</p>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSendOTP} className="phone-form fade-in">
            <h2>Enter Phone Number</h2>
            <p className="selected-type">
              {userType === 'customer' ? '👤 Customer' : '🏪 Vendor'}
            </p>
            <p className="otp-info" style={{background: '#dbeafe', color: '#1e40af'}}>
              📱 Enter with country code (e.g., 919876543210 for India)
            </p>
            
            <input
              type="tel"
              placeholder="919876543210 (country code + number)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={loading}
            />
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
            
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn btn-outline"
            >
              Back
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleVerifyOTP} className="otp-form fade-in">
            <h2>Enter OTP</h2>
            <p>OTP sent to {phone}</p>
            <p className="otp-info">Check console for OTP (development mode)</p>
            
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOTP(e.target.value)}
              maxLength="6"
              disabled={loading}
            />
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn btn-outline"
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
