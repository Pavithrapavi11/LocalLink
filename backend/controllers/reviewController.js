const Review = require('../models/Review');
const Vendor = require('../models/Vendor');

// Create a review
exports.createReview = async (req, res) => {
  try {
    const { vendorId, rating, comment } = req.body;
    const customerId = req.userId;

    if (!vendorId || !rating) {
      return res.status(400).json({ error: 'Vendor ID and rating are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Check if vendor exists
    const vendor = await Vendor.findById(vendorId);
    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    // Check if user already reviewed this vendor
    const existingReview = await Review.findOne({ customerId, vendorId });
    if (existingReview) {
      // Update existing review
      existingReview.rating = rating;
      existingReview.comment = comment || '';
      await existingReview.save();

      // Recalculate vendor rating
      await updateVendorRating(vendorId);

      return res.json({
        success: true,
        message: 'Review updated successfully',
        review: existingReview
      });
    }

    // Create new review
    const review = new Review({
      customerId,
      vendorId,
      rating,
      comment: comment || ''
    });

    await review.save();

    // Update vendor rating
    await updateVendorRating(vendorId);

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      review
    });
  } catch (error) {
    console.error('Create Review Error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
};

// Get reviews for a vendor
exports.getVendorReviews = async (req, res) => {
  try {
    const { vendorId } = req.params;

    const reviews = await Review.find({ vendorId })
      .populate('customerId', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get reviews' });
  }
};

// Delete a review
exports.deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const customerId = req.userId;

    const review = await Review.findOne({ _id: reviewId, customerId });

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    const vendorId = review.vendorId;
    await review.deleteOne();

    // Update vendor rating
    await updateVendorRating(vendorId);

    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review' });
  }
};

// Helper function to update vendor rating
async function updateVendorRating(vendorId) {
  const reviews = await Review.find({ vendorId });
  
  if (reviews.length === 0) {
    await Vendor.findByIdAndUpdate(vendorId, {
      'rating.average': 0,
      'rating.count': 0
    });
    return;
  }

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating = totalRating / reviews.length;

  await Vendor.findByIdAndUpdate(vendorId, {
    'rating.average': averageRating,
    'rating.count': reviews.length
  });
}
