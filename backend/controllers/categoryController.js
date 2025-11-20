const Category = require('../models/Category');

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get categories' });
  }
};

// Create default categories (seed function)
exports.seedCategories = async (req, res) => {
  try {
    const defaultCategories = [
      { name: 'Food', icon: '🍔' },
      { name: 'Drinks', icon: '🍹' },
      { name: 'Jewelry', icon: '💎' },
      { name: 'Clothes', icon: '👕' },
      { name: 'Weavers', icon: '🧵' },
      { name: 'Crafts', icon: '🎨' },
      { name: 'Bakery', icon: '🍰' },
      { name: 'Electronics', icon: '📱' },
      { name: 'Books', icon: '📚' },
      { name: 'Flowers', icon: '🌸' }
    ];

    for (const cat of defaultCategories) {
      await Category.findOneAndUpdate(
        { name: cat.name },
        cat,
        { upsert: true, new: true }
      );
    }

    const categories = await Category.find();
    res.json({ success: true, message: 'Categories seeded successfully', categories });
  } catch (error) {
    res.status(500).json({ error: 'Failed to seed categories' });
  }
};
