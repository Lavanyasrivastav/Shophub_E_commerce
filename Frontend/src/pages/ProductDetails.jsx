// frontend/src/pages/ProductDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw } from 'lucide-react';
import ReviewForm from '../components/ReviewForm';
import api from '../services/api';

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error('Failed to fetch product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmitted = () => {
    // Refresh product data to show new review
    fetchProduct();
  };

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    try {
      await addToCart(product._id, quantity);
      alert('Added to cart!');
    } catch (error) {
      alert('Failed to add to cart');
    }
  };

  const handleAddToWishlist = async () => {
    if (!user) {
      alert('Please login to add items to wishlist');
      return;
    }
    try {
      await addToWishlist(product._id);
      alert('Added to wishlist!');
    } catch (error) {
      alert('Failed to add to wishlist');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <p className="text-center text-xl text-gray-900 dark:text-white">Product not found</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link to="/" className="text-primary-600 dark:text-primary-400 hover:underline">Home</Link>
          <span className="mx-2 text-gray-600 dark:text-gray-400">/</span>
          <Link to={`/?category=${product.category}`} className="text-primary-600 dark:text-primary-400 hover:underline">
            {product.category}
          </Link>
          <span className="mx-2 text-gray-600 dark:text-gray-400">/</span>
          <span className="text-gray-600 dark:text-gray-400">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm transition-colors">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-contain rounded-lg mb-4"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm transition-colors">
              {/* Category Badge */}
              <span className="inline-block bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {product.category}
              </span>

              {/* Product Name */}
              <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded">
                  <span className="font-bold mr-1">{product.rating?.toFixed(1)}</span>
                  <Star className="w-4 h-4 fill-white" />
                </div>
                <span className="ml-3 text-gray-600 dark:text-gray-400">
                  {product.numReviews} ratings & reviews
                </span>
              </div>

              {/* Price */}
              <div className="mb-6 border-t border-b border-gray-200 dark:border-gray-700 py-4">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    ${product.price}
                  </span>
                  <span className="text-xl text-gray-500 dark:text-gray-400 ml-3 line-through">
                    ${(product.price * 1.2).toFixed(2)}
                  </span>
                  <span className="text-lg text-green-600 dark:text-green-400 font-semibold ml-3">
                    17% off
                  </span>
                </div>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <p className="text-green-600 dark:text-green-400 font-semibold text-lg">
                    In Stock ({product.stock} available)
                  </p>
                ) : (
                  <p className="text-red-600 dark:text-red-400 font-semibold text-lg">Out of Stock</p>
                )}
              </div>

              {/* Quantity Selector */}
              {product.stock > 0 && (
                <div className="mb-6">
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">Quantity:</label>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="w-24 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white transition-colors"
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-4 rounded-lg disabled:bg-gray-400 dark:disabled:bg-gray-600 flex items-center justify-center space-x-2 transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>ADD TO CART</span>
                </button>
                <button
                  onClick={handleAddToWishlist}
                  className={`px-6 py-4 rounded-lg border-2 ${
                    isInWishlist(product._id)
                      ? 'bg-red-500 text-white border-red-500'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-red-500'
                  } transition-colors`}
                >
                  <Heart className="w-6 h-6" fill={isInWishlist(product._id) ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Delivery Info */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Truck className="w-6 h-6 text-primary-600 dark:text-primary-400 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Free Delivery</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <RotateCcw className="w-6 h-6 text-primary-600 dark:text-primary-400 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">30 Days Return</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Easy return policy</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="w-6 h-6 text-primary-600 dark:text-primary-400 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Secure Payment</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">100% secure transaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm mb-8 transition-colors">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Product Details</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm transition-colors">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Customer Reviews</h2>
          
          {/* Review Form */}
          <div className="mb-8">
            <ReviewForm 
              productId={product._id} 
              onReviewSubmitted={handleReviewSubmitted}
            />
          </div>

          {/* Existing Reviews */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
              All Reviews ({product.reviews?.length || 0})
            </h3>
            
            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-6">
                {product.reviews.map((review) => (
                  <div key={review._id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                        <span>{review.rating}</span>
                        <Star className="w-3 h-3 ml-1 fill-white" />
                      </div>
                      <span className="ml-3 font-semibold text-gray-900 dark:text-white">{review.name}</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-2">{review.comment}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      {new Date(review.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;