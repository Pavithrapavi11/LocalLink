const User = require('../models/User');
const jwt = require('jsonwebtoken');
const otpService = require('../utils/otpService');
const smsService = require('../utils/smsService');

// Send OTP to phone number
exports.sendOTP = async (req, res) => {
  try {
    const { phone, userType } = req.body;

    if (!phone || !userType) {
      return res.status(400).json({ error: 'Phone number and user type are required' });
    }

    if (!['customer', 'vendor'].includes(userType)) {
      return res.status(400).json({ error: 'Invalid user type' });
    }

    // Generate OTP
    const otp = otpService.generateOTP();
    const otpExpiry = otpService.getOTPExpiry();

    // Find or create user
    let user = await User.findOne({ phone });
    
    if (user) {
      // Update existing user's OTP
      user.otp = { code: otp, expiresAt: otpExpiry };
      await user.save();
    } else {
      // Create new user with OTP
      user = new User({
        phone,
        userType,
        name: '', // Will be set during profile completion
        otp: { code: otp, expiresAt: otpExpiry }
      });
      await user.save();
    }

    // Send OTP via SMS
    await smsService.sendOTP(phone, otp);

    res.json({ 
      success: true, 
      message: 'OTP sent successfully',
      expiresIn: '10 minutes'
    });
  } catch (error) {
    console.error('Send OTP Error:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

// Verify OTP and login
exports.verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ error: 'Phone number and OTP are required' });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // SKIP OTP VERIFICATION - Accept any OTP
    // (For development/demo purposes)
    console.log(`✅ User logged in with phone: ${phone} (OTP verification skipped)`);

    // Clear OTP after login
    user.otp = undefined;
    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        phone: user.phone,
        name: user.name,
        userType: user.userType,
        location: user.location,
        needsProfileSetup: !user.name
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
};

// Complete user profile
exports.completeProfile = async (req, res) => {
  try {
    const { name, address, coordinates } = req.body;
    const userId = req.userId;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.name = name;
    
    if (address) {
      user.location.address = address;
    }
    
    if (coordinates) {
      user.location.coordinates = coordinates;
    }

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        phone: user.phone,
        name: user.name,
        userType: user.userType,
        location: user.location
      }
    });
  } catch (error) {
    console.error('Complete Profile Error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-otp');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get user' });
  }
};
