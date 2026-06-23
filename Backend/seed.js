const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const Category = require("./models/Category");

dotenv.config();

/* ================= PRODUCTS ================= */
const products = [
  // ---------- ELECTRONICS ----------
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise cancelling with 30-hour battery, multipoint connection, and premium Hi-Res Audio. Perfect for travel, work, and daily commutes.",
    price: 24999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    category: "Electronics",
    stock: 50,
    rating: 4.7,
    numReviews: 128,
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced health tracking with blood oxygen sensor, ECG app, crash detection, and always-on Retina display. Water-resistant up to 50 metres.",
    price: 42999,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80",
    category: "Electronics",
    stock: 60,
    rating: 4.8,
    numReviews: 95,
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Flagship smartphone with 200MP camera, titanium frame, integrated S Pen, and 6.8-inch Dynamic AMOLED 2X display. AI-powered features built in.",
    price: 119999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80",
    category: "Electronics",
    stock: 40,
    rating: 4.6,
    numReviews: 74,
  },
  {
    name: "MacBook Air M3",
    description: "Supercharged by M3 chip with 18-hour battery life, fanless design, and Liquid Retina display. Incredibly thin and light at just 1.24 kg.",
    price: 114900,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    category: "Electronics",
    stock: 25,
    rating: 4.9,
    numReviews: 210,
  },
  {
    name: "Sony 65-inch 4K OLED TV",
    description: "Stunning OLED panel with XR Cognitive Processor, Acoustic Surface Audio+, and HDMI 2.1 for gaming. Perfect for home theatre setups.",
    price: 189999,
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&q=80",
    category: "Electronics",
    stock: 15,
    rating: 4.5,
    numReviews: 43,
  },
  {
    name: "Canon EOS R50 Mirrorless Camera",
    description: "24.2MP APS-C sensor, Dual Pixel CMOS AF II, 4K video, and eye-tracking autofocus. Great for vloggers, content creators, and photography beginners.",
    price: 64990,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    category: "Electronics",
    stock: 20,
    rating: 4.4,
    numReviews: 58,
  },
  {
    name: "iPad Pro 12.9-inch M4",
    description: "Ultra Retina XDR display, M4 chip, Apple Pencil Pro support, and all-day battery. The most powerful iPad ever made.",
    price: 109900,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
    category: "Electronics",
    stock: 30,
    rating: 4.8,
    numReviews: 87,
  },

  // ---------- ACCESSORIES ----------
  {
    name: "Logitech MX Master 3S Mouse",
    description: "Ergonomic wireless mouse with MagSpeed electromagnetic scrolling, 8K DPI sensor, and 70-day battery life. Works on any surface including glass.",
    price: 9999,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    category: "Accessories",
    stock: 100,
    rating: 4.6,
    numReviews: 312,
  },
  {
    name: "Keychron K2 Mechanical Keyboard",
    description: "Compact 75% wireless mechanical keyboard with hot-swappable switches, RGB backlight, and Mac/Windows compatibility. Built for developers.",
    price: 7999,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    category: "Accessories",
    stock: 70,
    rating: 4.5,
    numReviews: 189,
  },
  {
    name: "Apple AirPods Pro (2nd Gen)",
    description: "Active Noise Cancellation, Transparency mode, Adaptive Audio, and Personalised Spatial Audio. Up to 6 hours of listening time.",
    price: 24900,
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80",
    category: "Accessories",
    stock: 80,
    rating: 4.7,
    numReviews: 425,
  },
  {
    name: "Anker 65W USB-C Charger",
    description: "3-port desktop charger with GaN technology — charges a MacBook Pro, iPad, and iPhone simultaneously. Compact and travel-friendly design.",
    price: 3499,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
    category: "Accessories",
    stock: 150,
    rating: 4.4,
    numReviews: 203,
  },
  {
    name: "Samsung T7 Portable SSD 1TB",
    description: "Transfer speeds up to 1,050 MB/s, password protection with AES 256-bit encryption, and shock-resistant metal body. Fits in your pocket.",
    price: 8499,
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=600&q=80",
    category: "Accessories",
    stock: 60,
    rating: 4.5,
    numReviews: 156,
  },

  // ---------- CLOTHING ----------
  {
    name: "Men's Premium Cotton Polo Shirt",
    description: "100% Pima cotton polo with ribbed collar, two-button placket, and vented hem. Machine washable and available in 8 colours.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    category: "Clothing",
    stock: 120,
    rating: 4.2,
    numReviews: 67,
  },
  {
    name: "Women's Denim Jacket",
    description: "Classic five-pocket design in premium stretch denim. Features a relaxed fit, button-down front, and chest pockets. Pairs with anything.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    category: "Clothing",
    stock: 45,
    rating: 4.3,
    numReviews: 89,
  },
  {
    name: "Men's Running Shoes",
    description: "Lightweight mesh upper with responsive foam midsole and rubber outsole. Engineered for daily runs and gym sessions with superior cushioning.",
    price: 4999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    category: "Clothing",
    stock: 85,
    rating: 4.4,
    numReviews: 134,
  },
  {
    name: "Women's Yoga Leggings",
    description: "4-way stretch fabric with moisture-wicking technology, wide waistband, and hidden pocket. High-rise fit for coverage and support during any workout.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    category: "Clothing",
    stock: 100,
    rating: 4.5,
    numReviews: 211,
  },
  {
    name: "Men's Formal Blazer",
    description: "Slim-fit blazer in premium wool-blend fabric. Features notched lapels, two front buttons, and three-pocket design. Perfect for office and events.",
    price: 5999,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    category: "Clothing",
    stock: 35,
    rating: 4.3,
    numReviews: 48,
  },

  // ---------- BOOKS ----------
  {
    name: "Atomic Habits – James Clear",
    description: "An easy and proven way to build good habits and break bad ones. Millions of copies sold worldwide. The most comprehensive guide on habit formation.",
    price: 399,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
    category: "Books",
    stock: 200,
    rating: 4.9,
    numReviews: 890,
  },
  {
    name: "Deep Work – Cal Newport",
    description: "Rules for focused success in a distracted world. Learn to develop a high-value skill, produce elite-level work, and thrive in the knowledge economy.",
    price: 449,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
    category: "Books",
    stock: 150,
    rating: 4.7,
    numReviews: 523,
  },
  {
    name: "The Pragmatic Programmer",
    description: "Anniversary edition of the classic software development guide. Covers modern tooling, agile practices, and timeless programming wisdom.",
    price: 799,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80",
    category: "Books",
    stock: 80,
    rating: 4.8,
    numReviews: 342,
  },
  {
    name: "Zero to One – Peter Thiel",
    description: "Notes on startups, or how to build the future. Essential reading for founders and innovators on creating breakthrough technology and business.",
    price: 349,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80",
    category: "Books",
    stock: 110,
    rating: 4.6,
    numReviews: 418,
  },

  // ---------- HOME & GARDEN ----------
  {
    name: "Indoor Plant Pot Set (3 Pcs)",
    description: "Minimalist matte ceramic plant pots in small, medium, and large. Drainage holes with bamboo trays included. Perfect for succulents and herbs.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80",
    category: "Home & Garden",
    stock: 60,
    rating: 4.3,
    numReviews: 76,
  },
  {
    name: "Wooden Floating Wall Shelf",
    description: "Solid pine wood shelf with industrial metal brackets. Easy-mount design holds up to 15 kg. Ideal for books, plants, and décor accents.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    category: "Home & Garden",
    stock: 35,
    rating: 4.2,
    numReviews: 54,
  },
  {
    name: "Aromatherapy Diffuser & Essential Oils Kit",
    description: "Ultrasonic cool-mist diffuser with 7 LED colours and 4 timer settings. Includes lavender, eucalyptus, and peppermint essential oils.",
    price: 1599,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80",
    category: "Home & Garden",
    stock: 45,
    rating: 4.4,
    numReviews: 92,
  },
  {
    name: "Stainless Steel Kitchen Knife Set",
    description: "8-piece professional knife set with German high-carbon stainless steel blades. Full tang design with ergonomic handles. Includes acacia wood block.",
    price: 3999,
    image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&q=80",
    category: "Home & Garden",
    stock: 40,
    rating: 4.6,
    numReviews: 138,
  },

  // ---------- SPORTS ----------
  {
    name: "Nivia Storm Football – Size 5",
    description: "Match-standard PU football with hand-stitched panels, butyl bladder for superior air retention, and vibrant high-visibility design.",
    price: 799,
    image: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=600&q=80",
    category: "Sports",
    stock: 90,
    rating: 4.3,
    numReviews: 67,
  },
  {
    name: "Lifelong Yoga Mat 6mm",
    description: "Non-slip textured surface with alignment lines, moisture-resistant foam, and carrying strap. Ideal for yoga, Pilates, stretching, and meditation.",
    price: 999,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
    category: "Sports",
    stock: 70,
    rating: 4.4,
    numReviews: 193,
  },
  {
    name: "Adjustable Dumbbell Set 20kg",
    description: "Space-saving adjustable dumbbells from 2 to 20 kg in 2 kg increments. Chrome knurled grip and spin-lock collars for secure weight changes.",
    price: 4999,
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80",
    category: "Sports",
    stock: 30,
    rating: 4.5,
    numReviews: 84,
  },
  {
    name: "Garmin Forerunner 265 GPS Watch",
    description: "Advanced running watch with AMOLED display, training load insights, HRV status, and 13-day battery life. Maps and music included.",
    price: 44999,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
    category: "Sports",
    stock: 20,
    rating: 4.7,
    numReviews: 112,
  },
];

/* ================= CATEGORIES ================= */
const categories = [
  { name: "Electronics", description: "Phones, laptops, cameras, TVs & more" },
  { name: "Accessories", description: "Keyboards, mice, chargers, storage & audio" },
  { name: "Clothing", description: "Men & women fashion — casual, formal & sportswear" },
  { name: "Books", description: "Business, tech, self-help & fiction" },
  { name: "Home & Garden", description: "Furniture, décor, kitchen & garden essentials" },
  { name: "Sports", description: "Fitness equipment, sportswear & outdoor gear" },
];

/* ================= USERS ================= */
const users = [
  {
    name: "Admin User",
    email: "admin@shophub.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Ramesh Kumar",
    email: "ramesh@example.com",
    password: "098765",
    role: "customer",
  },
];

/* ================= SEED FUNCTION ================= */
const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await Product.deleteMany();
    await User.deleteMany();
    await Category.deleteMany();

    await Category.insertMany(categories);
    await Product.insertMany(products);
    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
  }))
);

await User.insertMany(hashedUsers);

    console.log(`✅ Database seeded: ${products.length} products, ${categories.length} categories, ${users.length} users`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDatabase();
