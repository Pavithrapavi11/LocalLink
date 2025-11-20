const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendorController');
const { auth, isVendor } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get all vendors (public)
router.get('/', vendorController.getVendors);

// Get vendor by ID (public)
router.get('/:id', vendorController.getVendorById);

// Get my vendor profile (vendor only)
router.get('/my/profile', auth, isVendor, vendorController.getMyVendorProfile);

// Create or update vendor profile (vendor only)
router.post(
  '/',
  auth,
  isVendor,
  upload.array('images', 10),
  vendorController.createOrUpdateVendor
);

// Delete vendor image (vendor only)
router.delete('/image', auth, isVendor, vendorController.deleteVendorImage);

module.exports = router;
