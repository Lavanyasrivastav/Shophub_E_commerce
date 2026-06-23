const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const user = await User.findById(req.user._id);

    const existingItem = user.cart.find(
      (item) => item.product.toString() === productId,
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      user.cart.push({ product: productId, quantity: quantity || 1 });
    }

    await user.save();
    await user.populate("cart.product");

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(
      (item) => item.product.toString() !== req.params.productId,
    );

    await user.save();
    await user.populate("cart.product");

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const user = await User.findById(req.user._id);

    const item = user.cart.find(
      (item) => item.product.toString() === req.params.productId,
    );

    if (item) {
      item.quantity = quantity;
      await user.save();
      await user.populate("cart.product");
    }

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("cart.product");
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);

    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }

    await user.populate("wishlist");
    res.json(user.wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== req.params.productId,
    );

    await user.save();
    await user.populate("wishlist");

    res.json(user.wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("wishlist");
    res.json(user.wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.address) user.address = req.body.address;

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      address: updatedUser.address,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Recommended for You
exports.getRecommendations = async (req, res) => {
  try {
    // 1️ Get user with cart & wishlist
    const user = await User.findById(req.user._id)
      .populate("cart.product")
      .populate("wishlist");

    // 2️ Get user orders
    const orders = await Order.find({ user: req.user._id }).populate(
      "items.product",
    );

    // 3️ Collect preferred categories
    const categoryCount = {};

    // From cart
    user.cart.forEach((item) => {
      const category = item.product.category;
      categoryCount[category] = (categoryCount[category] || 0) + 2;
    });

    // From wishlist
    user.wishlist.forEach((product) => {
      const category = product.category;
      categoryCount[category] = (categoryCount[category] || 0) + 1;
    });

    // From orders
    orders.forEach((order) => {
      order.items.forEach((item) => {
        const category = item.product.category;
        categoryCount[category] = (categoryCount[category] || 0) + 3;
      });
    });

    // 4️ Get top 2 preferred categories
    let preferredCategories = Object.keys(categoryCount)
      .sort((a, b) => categoryCount[b] - categoryCount[a])
      .slice(0, 2);

    if (preferredCategories.length === 0) {
      const products = await Product.find().limit(2);
      preferredCategories = products.map((p) => p.category);
    }

    // 5️ Get products user already bought
    const purchasedProductIds = orders.flatMap((order) =>
      order.items.map((item) => item.product._id),
    );

    // 6 Fetch recommended products
    const recommendations = await Product.find({
      category: { $in: preferredCategories },
      _id: { $nin: purchasedProductIds },
    })
      .sort({ rating: -1 })
      .limit(10);

    res.json({
      preferredCategories,
      recommendations,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Admin - Get All Users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (error) {
    console.error("Get all users error:", error);

    res.status(500).json({
      message: "Failed to fetch users",
    });
  }
};
