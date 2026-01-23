// frontend/src/context/CartContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import api from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (user) {
      loadCart();
      loadWishlist();
    } else {
      // Clear cart and wishlist when user logs out
      setCart([]);
      setWishlist([]);
    }
  }, [user]);

  const loadCart = async () => {
    try {
      const { data } = await api.get('/users/cart');
      setCart(data);
    } catch (error) {
      console.error('Failed to load cart:', error);
      setCart([]);
    }
  };

  const loadWishlist = async () => {
    try {
      const { data } = await api.get('/users/wishlist');
      setWishlist(data);
    } catch (error) {
      console.error('Failed to load wishlist:', error);
      setWishlist([]);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { data } = await api.post('/users/cart', { productId, quantity });
      setCart(data);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      throw error;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await api.delete(`/users/cart/${productId}`);
      setCart(data);
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      throw error;
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      const { data } = await api.put(`/users/cart/${productId}`, { quantity });
      setCart(data);
    } catch (error) {
      console.error('Failed to update cart:', error);
      throw error;
    }
  };

  const addToWishlist = async (productId) => {
    try {
      const { data } = await api.post('/users/wishlist', { productId });
      setWishlist(data);
    } catch (error) {
      console.error('Failed to add to wishlist:', error);
      throw error;
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      const { data } = await api.delete(`/users/wishlist/${productId}`);
      setWishlist(data);
    } catch (error) {
      console.error('Failed to remove from wishlist:', error);
      throw error;
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item._id === productId);
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateCartItem,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        clearCart,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};