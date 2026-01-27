// frontend/src/pages/Wishlist.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Trash2, Heart } from 'lucide-react';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  const handleMoveToCart = async (productId) => {
    try {
      await addToCart(productId);
      await removeFromWishlist(productId);
      alert('Moved to cart!');
    } catch (error) {
      alert('Failed to move to cart');
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 text-center transition-colors">
          <Heart className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Save items you love for later</p>
          <Link
            to="/"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 font-semibold transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{wishlist.length} items saved</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div key={product._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-all">
              {/* Product Image */}
              <Link to={`/product/₹{product._id}`} className="block">
                <div className="relative bg-gray-50 dark:bg-gray-700">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover"
                  />
                  {product.stock < 10 && product.stock > 0 && (
                    <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                      Only {product.stock} left
                    </div>
                  )}
                </div>
              </Link>
              
              {/* Product Info */}
              <div className="p-4">
                <div className="text-xs text-primary-600 dark:text-primary-400 font-semibold mb-1 uppercase">
                  {product.category}
                </div>
                
                <Link 
                  to={`/product/₹{product._id}`}
                  className="text-base font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 mb-2 block line-clamp-2 min-h-[48px]"
                >
                  {product.name}
                </Link>
                
                {/* Price */}
                <div className="flex items-baseline mb-4">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ₹{product.price}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-2 line-through">
                    ₹{(product.price * 1.2).toFixed(2)}
                  </span>
                </div>

                {/* Stock Status */}
                <div className="mb-3">
                  {product.stock > 0 ? (
                    <span className="text-sm text-green-600 dark:text-green-400 font-semibold">In Stock</span>
                  ) : (
                    <span className="text-sm text-red-600 dark:text-red-400 font-semibold">Out of Stock</span>
                  )}
                </div>
                
                {/* Action Buttons */}
                <div className="space-y-2">
                  <button
                    onClick={() => handleMoveToCart(product._id)}
                    disabled={product.stock === 0}
                    className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-semibold py-2.5 rounded-lg transition-colors disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    onClick={() => removeFromWishlist(product._id)}
                    className="w-full border-2 border-red-600 dark:border-red-400 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <Trash2 className="w-5 h-5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;