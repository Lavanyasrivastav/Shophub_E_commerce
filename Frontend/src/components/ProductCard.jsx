// frontend/src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, isRecommended = false }) => {
  const { user } = useAuth();
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }
    await addToCart(product._id);
  };

  const handleAddToWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to add items to wishlist');
      return;
    }
    await addToWishlist(product._id);
  };

  return (
    <Link to={`/product/${product._id}`}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 h-full flex flex-col">
        <div className="relative bg-gray-50 dark:bg-gray-700 overflow-hidden group">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {isRecommended && (
            <div className="absolute bottom-3 left-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded">
              Recommended
            </div>
          )}

          {user && (
            <button
              onClick={handleAddToWishlist}
              className={`absolute top-3 right-3 p-2 rounded-full ${
                isInWishlist(product._id)
                  ? 'bg-red-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'
              }`}
            >
              <Heart className="w-5 h-5" fill={isInWishlist(product._id) ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1">
          <span className="text-xs text-primary-600 font-semibold uppercase">
            {product.category}
          </span>

          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {product.name}
          </h3>

          <div className="flex items-center mb-2">
            <span className="bg-green-600 text-white text-sm px-2 py-0.5 rounded flex items-center">
              {product.rating?.toFixed(1)}
              <Star className="w-3 h-3 ml-1 fill-white" />
            </span>
            <span className="text-sm ml-2 text-gray-500">
              ({product.numReviews})
            </span>
          </div>

          <div className="mt-auto">
            <p className="text-2xl font-bold">₹{product.price}</p>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full mt-3 bg-secondary-500 text-white py-2 rounded flex justify-center items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
