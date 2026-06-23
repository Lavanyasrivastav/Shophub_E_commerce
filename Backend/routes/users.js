const express = require('express');
const router = express.Router();
const { admin } = require('../middleware/auth');
const { protect } = require('../middleware/auth');
const {
  addToCart,
  removeFromCart,
  updateCartItem,
  getCart,
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  updateProfile,
  getRecommendations,
  getAllUsers
} = require('../controllers/userController');

// Cart Routes
router.post('/cart', protect, addToCart);
router.delete('/cart/:productId', protect, removeFromCart);
router.put('/cart/:productId', protect, updateCartItem);
router.get('/cart', protect, getCart);

// Wishlist Routes
router.post('/wishlist', protect, addToWishlist);
router.delete('/wishlist/:productId', protect, removeFromWishlist);
router.get('/wishlist', protect, getWishlist);

// Profile Routes
router.put('/profile', protect, updateProfile);

//recommendations
// Recommendations
router.get('/recommendations', protect, getRecommendations);

router.get('/all', protect, admin, getAllUsers);


module.exports = router;