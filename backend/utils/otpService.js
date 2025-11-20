// OTP Service - Generates and validates OTP codes
const crypto = require('crypto');

class OTPService {
  // Generate a 6-digit OTP
  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  // Get OTP expiration time (10 minutes from now)
  getOTPExpiry() {
    return new Date(Date.now() + 10 * 60 * 1000);
  }

  // Verify if OTP is valid and not expired
  verifyOTP(storedOTP, storedExpiry, providedOTP) {
    if (!storedOTP || !storedExpiry) {
      return { valid: false, message: 'No OTP found' };
    }

    if (new Date() > new Date(storedExpiry)) {
      return { valid: false, message: 'OTP has expired' };
    }

    if (storedOTP !== providedOTP) {
      return { valid: false, message: 'Invalid OTP' };
    }

    return { valid: true, message: 'OTP verified successfully' };
  }
}

module.exports = new OTPService();
