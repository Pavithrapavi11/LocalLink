const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// Get all categories
router.get('/', categoryController.getCategories);

// Seed categories (development only)
router.post('/seed', categoryController.seedCategories);

module.exports = router;
