const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');
const Category = require('./models/Category');

dotenv.config();

const products = [
  {
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise canceling headphones with premium sound quality. Features 30-hour battery life, multipoint connection, and exceptional comfort for all-day wear.',
    price: 2499,
    image: 'https://cdn.mos.cms.futurecdn.net/Gy3mKpvtHjBJJ2MgstvHE9-970-80.jpg.webp',
    category: 'Electronics',
    stock: 50,
    rating: 4.8,
    numReviews: 1250
  },
  {
    name: 'Apple Watch Series 9 GPS',
    description: 'Advanced health and fitness tracking smartwatch with always-on Retina display, heart rate monitoring, ECG app, and seamless iPhone integration.',
    price: 429.99,
    image: 'https://www.apple.com/newsroom/images/2023/09/apple-introduces-the-advanced-new-apple-watch-series-9/article/Apple-Watch-S9-hero-230912_Full-Bleed-Image.jpg.xlarge_2x.jpg',
    category: 'Electronics',
    stock: 75,
    rating: 4.7,
    numReviews: 2100
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Flagship smartphone with 200MP camera, S Pen included, 6.8" Dynamic AMOLED display, and powerful Snapdragon processor for ultimate performance.',
    price: 1199.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    category: 'Electronics',
    stock: 40,
    rating: 4.9,
    numReviews: 890
  },
  {
    name: 'Dell XPS 13 Laptop',
    description: 'Ultra-portable 13.4" laptop with Intel Core i7, 16GB RAM, 512GB SSD, and stunning InfinityEdge display. Perfect for professionals on the go.',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500',
    category: 'Electronics',
    stock: 30,
    rating: 4.6,
    numReviews: 567
  },
  {
    name: 'Bose QuietComfort Earbuds II',
    description: 'Premium true wireless earbuds with world-class noise cancellation, rich sound quality, and comfortable all-day fit. Includes charging case.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
    category: 'Electronics',
    stock: 100,
    rating: 4.5,
    numReviews: 780
  },
  {
    name: 'Canon EOS R6 Mark II Camera',
    description: 'Professional mirrorless camera with 24.2MP full-frame sensor, 4K 60fps video, and advanced autofocus. Perfect for photography enthusiasts.',
    price: 2499.99,
    image: 'https://cdn.media.amplience.net/i/canon/eos-r6-mark-iii_hero_6e6734dcfbca48ad807877dd9d944764?$70-30-header-4by3-dt$',
    category: 'Electronics',
    stock: 20,
    rating: 4.9,
    numReviews: 345
  },
  {
    name: 'JBL Charge 5 Bluetooth Speaker',
    description: 'Portable waterproof speaker with powerful bass, 20-hour battery life, and PartyBoost feature to connect multiple speakers.',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    category: 'Electronics',
    stock: 85,
    rating: 4.7,
    numReviews: 1456
  },
  {
    name: 'Fitbit Charge 6 Fitness Tracker',
    description: 'Advanced fitness and health tracker with built-in GPS, heart rate monitoring, sleep tracking, and 7-day battery life.',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
    category: 'Electronics',
    stock: 120,
    rating: 4.4,
    numReviews: 892
  },
  {
    name: 'Logitech MX Master 3S Wireless Mouse',
    description: 'Ergonomic wireless mouse with ultra-fast scrolling, customizable buttons, and works on any surface including glass. 70-day battery life.',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
    category: 'Accessories',
    stock: 150,
    rating: 4.8,
    numReviews: 2340
  },
  {
    name: 'Anker 737 Power Bank (PowerCore 24K)',
    description: 'High-capacity 24,000mAh portable charger with 140W output, charges laptops and multiple devices simultaneously.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
    category: 'Accessories',
    stock: 95,
    rating: 4.6,
    numReviews: 567
  },
  {
    name: 'Keychron K8 Pro Mechanical Keyboard',
    description: 'Wireless mechanical keyboard with hot-swappable switches, RGB backlighting, and Mac/Windows compatibility. Premium typing experience.',
    price: 109.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    category: 'Accessories',
    stock: 70,
    rating: 4.7,
    numReviews: 445
  },
  {
    name: 'Samsung T7 Portable SSD 1TB',
    description: 'Ultra-fast external SSD with read speeds up to 1,050MB/s, shock-resistant design, and USB-C connectivity. Compact and durable.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500',
    category: 'Accessories',
    stock: 110,
    rating: 4.8,
    numReviews: 1890
  },
  {
    name: 'Peak Design Everyday Backpack 20L',
    description: 'Premium camera and laptop backpack with customizable dividers, weatherproof exterior, and quick-access side openings.',
    price: 259.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    category: 'Accessories',
    stock: 45,
    rating: 4.9,
    numReviews: 678
  },
  {
    name: 'Razer DeathAdder V3 Pro Gaming Mouse',
    description: 'Wireless gaming mouse with Focus Pro 30K optical sensor, 90-hour battery life, and ultra-lightweight design at 63g.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1563297007-0686b7003af7?w=500',
    category: 'Electronics',
    stock: 60,
    rating: 4.8,
    numReviews: 723
  },
  {
    name: 'LG 27" UltraGear Gaming Monitor',
    description: '27-inch QHD gaming monitor with 165Hz refresh rate, 1ms response time, NVIDIA G-SYNC compatible, and HDR10 support.',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    category: 'Electronics',
    stock: 35,
    rating: 4.7,
    numReviews: 456
  },
  {
    name: 'iPad Air 11" (M2 Chip)',
    description: 'Powerful tablet with M2 chip, 11-inch Liquid Retina display, Apple Pencil Pro support, and all-day battery life.',
    price: 599.99,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    category: 'Electronics',
    stock: 55,
    rating: 4.8,
    numReviews: 1234
  },
  {
    name: 'GoPro HERO12 Black Action Camera',
    description: 'Waterproof 4K action camera with HyperSmooth 6.0 stabilization, 5.3K60 video, and rugged durability for extreme adventures.',
    price: 399.99,
    image: 'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=500',
    category: 'Electronics',
    stock: 48,
    rating: 4.6,
    numReviews: 890
  },
  {
    name: 'Belkin 3-in-1 Wireless Charger',
    description: 'Charge iPhone, Apple Watch, and AirPods simultaneously. Fast charging with sleek design and non-slip base.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1591290619762-9e56dbdd0a01?w=500',
    category: 'Accessories',
    stock: 80,
    rating: 4.5,
    numReviews: 567
  },
  {
    name: 'Elgato Stream Deck MK.2',
    description: '15 customizable LCD keys for streaming, content creation, and productivity. Control apps, scenes, and more with a tap.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    category: 'Electronics',
    stock: 42,
    rating: 4.9,
    numReviews: 1123
  },
  {
    name: 'Sennheiser HD 660S2 Headphones',
    description: 'Audiophile open-back headphones with exceptional sound clarity, comfortable design, and detachable cable.',
    price: 599.99,
    image: 'image/headphone.png',
    category: 'Electronics',
    stock: 28,
    rating: 4.9,
    numReviews: 234
  }
];

const categories = [
  {
    name: 'Electronics',
    description: 'Smartphones, laptops, cameras, audio equipment, and all your tech needs'
  },
  {
    name: 'Accessories',
    description: 'Tech accessories including cases, chargers, cables, bags, and more'
  },
  {
    name: 'Clothing',
    description: 'Fashion and apparel for men, women, and children'
  },
  {
    name: 'Books',
    description: 'Physical and digital books across all genres and categories'
  },
  {
    name: 'Home & Garden',
    description: 'Home improvement, furniture, decor, and garden supplies'
  },
  {
    name: 'Sports & Outdoors',
    description: 'Sports equipment, fitness gear, and outdoor recreation products'
  }
];

const users = [
  {
    name: 'Admin User',
    email: 'admin@shophub.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'Ramesh',
    email: 'ramesh@example.com',
    password: '098765',
    role: 'customer'
  },
  {
    name: 'Example',
    email: 'ex@example.com',
    password: 'password',
    role: 'customer'
  },
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    console.log('\n🗑️  Clearing existing data...');
    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();
    console.log('✅ Existing data cleared!');

    // Insert categories
    console.log('\n📁 Inserting categories...');
    const insertedCategories = await Category.insertMany(categories);
    console.log(`✅ ${insertedCategories.length} categories inserted!`);

    // Insert products
    console.log('\n📦 Inserting products...');
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ ${insertedProducts.length} products inserted!`);

    // Insert users
    console.log('\n👥 Inserting users...');
    const insertedUsers = await User.insertMany(users);
    console.log(`✅ ${insertedUsers.length} users inserted!`);

    console.log('\n' + '='.repeat(60));
    console.log('🎉 DATABASE SEEDED SUCCESSFULLY! 🎉');
    console.log('='.repeat(60));
    
    console.log('\n📋 TEST ACCOUNTS:');
    console.log('─'.repeat(60));
    console.log('👑 Admin Account:');
    console.log('   Email: admin@shophub.com');
    console.log('   Password: admin123');
    console.log('\n👤 Customer Accounts:');
    console.log('   Email: ramesh@example.com | Password: 098765');
    console.log('   Email: ex@example.com | Password: password');
    console.log('─'.repeat(60));
    
    console.log('\n📊 DATABASE STATS:');
    console.log(`   Products: ${insertedProducts.length}`);
    console.log(`   Categories: ${insertedCategories.length}`);
    console.log(`   Users: ${insertedUsers.length}`);
    console.log('='.repeat(60) + '\n');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();