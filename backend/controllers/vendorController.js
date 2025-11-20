const Vendor = require('../models/Vendor');
const User = require('../models/User');

// Create or update vendor profile
exports.createOrUpdateVendor = async (req, res) => {
  try {
    const {
      businessName,
      description,
      category,
      pricing,
      location,
      serviceOptions
    } = req.body;

    const userId = req.userId;

    // Validate required fields
    if (!businessName || !description || !category || !location) {
      return res.status(400).json({ 
        error: 'Business name, description, category, and location are required' 
      });
    }

    // Handle uploaded images
    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    // Check if vendor profile exists
    let vendor = await Vendor.findOne({ userId });

    if (vendor) {
      // Update existing vendor
      vendor.businessName = businessName;
      vendor.description = description;
      vendor.category = category;
      vendor.pricing = pricing || vendor.pricing;
      vendor.location = location;
      vendor.serviceOptions = serviceOptions || vendor.serviceOptions;
      
      if (images.length > 0) {
        vendor.images = [...vendor.images, ...images];
      }

      await vendor.save();
    } else {
      // Create new vendor
      vendor = new Vendor({
        userId,
        businessName,
        description,
        category,
        images,
        pricing: pricing || { min: 0, max: 0, currency: 'USD' },
        location,
        serviceOptions: serviceOptions || { dineIn: false, takeaway: false, delivery: false }
      });

      await vendor.save();
    }

    res.json({
      success: true,
      message: 'Vendor profile saved successfully',
      vendor
    });
  } catch (error) {
    console.error('Create/Update Vendor Error:', error);
    res.status(500).json({ error: 'Failed to save vendor profile' });
  }
};

// Get vendor by ID
exports.getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id).populate('userId', 'name phone');

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json({ success: true, vendor });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get vendor' });
  }
};

// Get current user's vendor profile
exports.getMyVendorProfile = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ userId: req.userId });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    res.json({ success: true, vendor });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get vendor profile' });
  }
};

// Get all vendors with filters
exports.getVendors = async (req, res) => {
  try {
    const {
      category,
      minRating,
      maxPrice,
      minPrice,
      lat,
      lng,
      radius,
      search,
      serviceType
    } = req.query;

    let query = {};

    // Category filter
    if (category) {
      query.category = new RegExp(category, 'i');
    }

    // Search filter
    if (search) {
      query.$or = [
        { businessName: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { category: new RegExp(search, 'i') }
      ];
    }

    // Rating filter
    if (minRating) {
      query['rating.average'] = { $gte: parseFloat(minRating) };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query['pricing.min'] = {};
      if (minPrice) query['pricing.min'].$gte = parseFloat(minPrice);
      if (maxPrice) query['pricing.max'] = { $lte: parseFloat(maxPrice) };
    }

    // Service type filter
    if (serviceType) {
      if (serviceType === 'dineIn') query['serviceOptions.dineIn'] = true;
      if (serviceType === 'takeaway') query['serviceOptions.takeaway'] = true;
      if (serviceType === 'delivery') query['serviceOptions.delivery'] = true;
    }

    let vendors = await Vendor.find(query).populate('userId', 'name phone');

    // Location-based filtering (if coordinates provided)
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);
      const maxRadius = radius ? parseFloat(radius) : 50; // Default 50km

      vendors = vendors.map(vendor => {
        const distance = calculateDistance(
          userLat,
          userLng,
          vendor.location.coordinates.lat,
          vendor.location.coordinates.lng
        );

        return {
          ...vendor.toObject(),
          distance: distance.toFixed(2)
        };
      }).filter(vendor => vendor.distance <= maxRadius)
        .sort((a, b) => a.distance - b.distance);
    }

    res.json({ success: true, count: vendors.length, vendors });
  } catch (error) {
    console.error('Get Vendors Error:', error);
    res.status(500).json({ error: 'Failed to get vendors' });
  }
};

// Delete vendor image
exports.deleteVendorImage = async (req, res) => {
  try {
    const { imageUrl } = req.body;
    const vendor = await Vendor.findOne({ userId: req.userId });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    vendor.images = vendor.images.filter(img => img !== imageUrl);
    await vendor.save();

    res.json({ success: true, message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete image' });
  }
};

// Helper function to calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of Earth in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
}

function toRad(degrees) {
  return degrees * (Math.PI / 180);
}
