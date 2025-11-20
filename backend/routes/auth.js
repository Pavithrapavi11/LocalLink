const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth } = require('../middleware/auth');

// Send OTP
router.post('/send-otp', authController.sendOTP);

// Verify OTP
router.post('/verify-otp', authController.verifyOTP);

// Complete profile (requires authentication)
router.post('/complete-profile', auth, authController.completeProfile);

// Get current user
router.get('/me', auth, authController.getCurrentUser);

module.exports = router;
