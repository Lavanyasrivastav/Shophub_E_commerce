const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/User");
const Category = require("./models/Category");

dotenv.config();

/* ================= PRODUCTS ================= */
const products = [
  // ---------- ELECTRONICS ----------
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise cancelling headphones with premium sound.",
    price: 24999,
    image: "https://images.unsplash.com/photo-1518441902117-fc8c5e0f3f62",
    category: "Electronics",
    stock: 50,
  },
  {
    name: "Apple Watch Series 9",
    description: "Advanced smartwatch with health tracking and Retina display.",
    price: 42999,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    category: "Electronics",
    stock: 60,
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Flagship smartphone with 200MP camera and AMOLED display.",
    price: 119999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    category: "Electronics",
    stock: 40,
  },

  // ---------- ACCESSORIES ----------
  {
    name: "Logitech MX Master 3S Mouse",
    description: "Ergonomic wireless mouse with ultra-fast scrolling.",
    price: 999,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46",
    category: "Accessories",
    stock: 100,
  },
  {
    name: "Keychron Mechanical Keyboard",
    description: "Wireless mechanical keyboard with RGB lighting.",
    price: 1099,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    category: "Accessories",
    stock: 70,
  },

  // ---------- CLOTHING ----------
  {
    name: "Men's Casual Cotton T-Shirt",
    description: "Soft cotton t-shirt for daily wear.",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    category: "Clothing",
    stock: 120,
  },
  {
    name: "Women's Denim Jacket",
    description: "Stylish denim jacket for all seasons.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1520975918318-3f99e6d6f1f2",
    category: "Clothing",
    stock: 45,
  },

  // ---------- BOOKS ----------
  {
    name: "Atomic Habits",
    description: "A proven system to build good habits.",
    price: 399,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    category: "Books",
    stock: 200,
  },
  {
    name: "Deep Work",
    description: "Rules for focused success in a distracted world.",
    price: 449,
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    category: "Books",
    stock: 150,
  },

  // ---------- HOME & GARDEN ----------
  {
    name: "Indoor Plant Pot Set",
    description: "Minimalist ceramic plant pots.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    category: "Home & Garden",
    stock: 60,
  },
  {
    name: "Wooden Wall Shelf",
    description: "Modern wooden shelf for home decor.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    category: "Home & Garden",
    stock: 35,
  },

  // ---------- SPORTS ----------
  {
    name: "Professional Football",
    description: "Match-size football for training and matches.",
    price: 799,
    image: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf",
    category: "Sports",
    stock: 90,
  },
  {
    name: "Yoga Mat",
    description: "Non-slip yoga mat for workouts.",
    price: 999,
    image: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    category: "Sports",
    stock: 70,
  },
];

/* ================= CATEGORIES ================= */
const categories = [
  { name: "Electronics", description: "Phones, laptops, gadgets & more" },
  { name: "Accessories", description: "Chargers, keyboards, mouse, bags" },
  { name: "Clothing", description: "Men & women fashion wear" },
  { name: "Books", description: "Educational & non-fiction books" },
  { name: "Home & Garden", description: "Furniture & home decor" },
  { name: "Sports", description: "Fitness & sports equipment" },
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
    name: "Ramesh",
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
    await User.insertMany(users);

    console.log("✅ Database seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDatabase();
