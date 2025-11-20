const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { auth, isCustomer } = require('../middleware/auth');

// Create or update review (customer only)
router.post('/', auth, isCustomer, reviewController.createReview);

// Get reviews for a vendor (public)
router.get('/vendor/:vendorId', reviewController.getVendorReviews);

// Delete review (customer only)
router.delete('/:reviewId', auth, isCustomer, reviewController.deleteReview);

module.exports = router;
