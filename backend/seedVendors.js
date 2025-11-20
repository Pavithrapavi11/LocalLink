require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Vendor = require('./models/Vendor');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const sampleVendors = [
  // FOOD VENDORS
  {
    phone: '919876543210',
    name: 'Raju Kumar',
    businessName: 'Delhi Street Food Corner',
    description: 'Authentic Delhi street food - Golgappa, Chaat, Samosa, Pav Bhaji and more! Fresh and hygienic food prepared daily. Best street food in the locality with 15 years of experience.',
    category: 'Food',
    images: [
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500',
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500',
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500'
    ],
    pricing: { min: 20, max: 150, currency: 'INR' },
    location: {
      address: 'Main Market, Near You',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },
  {
    phone: '919876543211',
    name: 'Ahmed Khan',
    businessName: 'Royal Biryani House',
    description: 'Famous for Hyderabadi Biryani, Mughlai cuisine, Kebabs. Family restaurant with authentic taste. Home delivery available across the city.',
    category: 'Food',
    images: [
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      'https://images.unsplash.com/photo-1633945274309-e07d29a1f2e6?w=500',
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500'
    ],
    pricing: { min: 150, max: 500, currency: 'INR' },
    location: {
      address: 'City Center, Local Area',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // DRINKS VENDORS
  {
    phone: '919876543212',
    name: 'Priya Sharma',
    businessName: 'Fresh Chai & Bakery',
    description: 'Fresh chai, samosas, and baked goods daily. Special masala chai, cutting chai, coffee and variety of snacks. Best evening snacks spot in the area.',
    category: 'Drinks',
    images: [
      'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500',
      'https://images.unsplash.com/photo-1588595130647-d74c23bfe7f8?w=500',
      'https://images.unsplash.com/photo-1597318281675-76d3e007f93c?w=500'
    ],
    pricing: { min: 10, max: 100, currency: 'INR' },
    location: {
      address: 'Market Road, Nearby',
      coordinates: { lat: 28.5494, lng: 77.2501 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },
  {
    phone: '919876543213',
    name: 'Suresh Patel',
    businessName: 'Cool Drinks & Juice Center',
    description: 'Fresh fruit juices, lassi, milkshakes, cold coffee. Healthy and fresh drinks. No artificial flavors. Best in town!',
    category: 'Drinks',
    images: [
      'https://images.unsplash.com/photo-1546173159-315724a31696?w=500',
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=500',
      'https://images.unsplash.com/photo-1628273032841-7d8b7c93d4b7?w=500'
    ],
    pricing: { min: 30, max: 150, currency: 'INR' },
    location: {
      address: 'Main Street, Your City',
      coordinates: { lat: 28.5494, lng: 77.2501 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // JEWELRY VENDORS
  {
    phone: '919876543214',
    name: 'Mohan Jewellers',
    businessName: 'Golden Jewelry Mart',
    description: 'Certified gold and diamond jewelry. Latest designs in traditional and modern jewelry. Guaranteed purity. Exchange and repair services available. Trusted since 1995.',
    category: 'Jewelry',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=500',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=500'
    ],
    pricing: { min: 2000, max: 500000, currency: 'INR' },
    location: {
      address: 'Jewelry Market, Local',
      coordinates: { lat: 28.6514, lng: 77.1905 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: false }
  },
  {
    phone: '919876543215',
    name: 'Ramesh Soni',
    businessName: 'Shree Ram Ornaments',
    description: 'Silver jewelry, artificial jewelry, temple jewelry. Bridal collection. Custom designs. Wholesale and retail both available.',
    category: 'Jewelry',
    images: [
      'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=500',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500'
    ],
    pricing: { min: 500, max: 50000, currency: 'INR' },
    location: {
      address: 'Shopping Complex, Nearby',
      coordinates: { lat: 28.6514, lng: 77.1905 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: false }
  },

  // CLOTHES VENDORS
  {
    phone: '919876543216',
    name: 'Lakshmi Devi',
    businessName: 'Traditional Saree Palace',
    description: 'Wide collection of traditional and designer sarees. Banarasi, Kanjivaram, Cotton, Silk sarees at best prices. Custom stitching available. Wedding collection.',
    category: 'Clothes',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500',
      'https://images.unsplash.com/photo-1583391265271-4d6d72c27bf0?w=500',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e1297?w=500'
    ],
    pricing: { min: 500, max: 15000, currency: 'INR' },
    location: {
      address: 'Cloth Market, Your Area',
      coordinates: { lat: 28.6506, lng: 77.2303 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: false }
  },
  {
    phone: '919876543217',
    name: 'Vijay Kumar',
    businessName: 'Fashion Point',
    description: 'Latest trending clothes for men, women, and kids. Jeans, shirts, kurtas, ethnic wear. Affordable prices. New stock every week.',
    category: 'Clothes',
    images: [
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=500',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500'
    ],
    pricing: { min: 300, max: 3000, currency: 'INR' },
    location: {
      address: 'Main Road, Near You',
      coordinates: { lat: 28.6506, lng: 77.2303 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // WEAVERS
  {
    phone: '919876543218',
    name: 'Kamal Das',
    businessName: 'Handloom Weavers Co-op',
    description: 'Authentic handloom products. Khadi cloth, handwoven sarees, dupattas. Supporting local artisans. Pure cotton and silk products.',
    category: 'Weavers',
    images: [
      'https://images.unsplash.com/photo-1623352890035-14e3a0e88d4f?w=500',
      'https://images.unsplash.com/photo-1622519407686-c4d53a2df87e?w=500',
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500'
    ],
    pricing: { min: 400, max: 5000, currency: 'INR' },
    location: {
      address: 'Artisan Colony, Local',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // CRAFTS
  {
    phone: '919876543219',
    name: 'Anita Crafts',
    businessName: 'Handicrafts Emporium',
    description: 'Beautiful handicraft items, home decor, wall hangings, pottery. Handmade by local artists. Perfect for gifting. Customization available.',
    category: 'Crafts',
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500',
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=500',
      'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=500'
    ],
    pricing: { min: 100, max: 5000, currency: 'INR' },
    location: {
      address: 'Handicraft Market, Nearby',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },
  {
    phone: '919876543220',
    name: 'Rajesh Artisan',
    businessName: 'Traditional Crafts Studio',
    description: 'Wooden crafts, bamboo products, paper mache, traditional artwork. Everything handmade with love. Eco-friendly products.',
    category: 'Crafts',
    images: [
      'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=500',
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=500',
      'https://images.unsplash.com/photo-1616457439083-c37aada9ac9d?w=500'
    ],
    pricing: { min: 150, max: 3000, currency: 'INR' },
    location: {
      address: 'Craft Village, Your City',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // BAKERY
  {
    phone: '919876543221',
    name: 'Sanjay Baker',
    businessName: 'Freshly Baked',
    description: 'Fresh cakes, pastries, cookies, bread daily. Custom cakes for all occasions. Birthday cakes, anniversary cakes. Eggless options available.',
    category: 'Bakery',
    images: [
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
      'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500'
    ],
    pricing: { min: 50, max: 2000, currency: 'INR' },
    location: {
      address: 'Bakery Street, Near You',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // ELECTRONICS
  {
    phone: '919876543222',
    name: 'Amit Electronics',
    businessName: 'Digital World Electronics',
    description: 'Mobile phones, laptops, tablets, accessories. Authorized dealer. Best prices. Warranty and after-sales service. EMI available.',
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
      'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=500',
      'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=500'
    ],
    pricing: { min: 500, max: 100000, currency: 'INR' },
    location: {
      address: 'Electronics Hub, Local',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // BOOKS
  {
    phone: '919876543223',
    name: 'Neha Bookstore',
    businessName: 'Knowledge Corner Books',
    description: 'New and second-hand books. Textbooks, novels, competitive exam books. Stationery items. Book exchange available. Discount on bulk purchase.',
    category: 'Books',
    images: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500'
    ],
    pricing: { min: 50, max: 2000, currency: 'INR' },
    location: {
      address: 'Book Market, Nearby',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  },

  // FLOWERS
  {
    phone: '919876543224',
    name: 'Pooja Florist',
    businessName: 'Rose Garden Flowers',
    description: 'Fresh flowers daily. Wedding decorations, bouquets, garlands. Rose, jasmine, marigold, orchids. Home delivery for all occasions.',
    category: 'Flowers',
    images: [
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500',
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500',
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500'
    ],
    pricing: { min: 50, max: 5000, currency: 'INR' },
    location: {
      address: 'Flower Market, Your Area',
      coordinates: { lat: 28.6315, lng: 77.2167 }
    },
    serviceOptions: { dineIn: true, takeaway: true, delivery: true }
  }
];

const seedVendors = async () => {
  try {
    await connectDB();

    console.log('🌱 Starting to seed vendors...\n');

    for (const vendorData of sampleVendors) {
      // Create user
      let user = await User.findOne({ phone: vendorData.phone });
      
      if (!user) {
        user = new User({
          phone: vendorData.phone,
          name: vendorData.name,
          userType: 'vendor',
          location: vendorData.location
        });
        await user.save();
        console.log(`✅ Created user: ${vendorData.name}`);
      } else {
        console.log(`ℹ️  User exists: ${vendorData.name}`);
      }

      // Create vendor profile
      let vendor = await Vendor.findOne({ userId: user._id });
      
      if (!vendor) {
        vendor = new Vendor({
          userId: user._id,
          businessName: vendorData.businessName,
          description: vendorData.description,
          category: vendorData.category,
          images: vendorData.images,
          pricing: vendorData.pricing,
          location: vendorData.location,
          serviceOptions: vendorData.serviceOptions,
          rating: {
            average: Math.random() * 2 + 3, // Random rating between 3-5
            count: Math.floor(Math.random() * 50) + 10 // Random reviews 10-60
          }
        });
        await vendor.save();
        console.log(`✅ Created vendor: ${vendorData.businessName}\n`);
      } else {
        console.log(`ℹ️  Vendor exists: ${vendorData.businessName}\n`);
      }
    }

    console.log('🎉 Successfully seeded all vendors!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding vendors:', error);
    process.exit(1);
  }
};

seedVendors();
