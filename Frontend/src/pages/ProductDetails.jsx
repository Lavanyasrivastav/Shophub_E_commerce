// frontend/src/pages/ProductDetails.jsx
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  Star,
  Heart,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import ReviewForm from "../components/ReviewForm";
import Loader from "../components/Loader";
import api from "../services/api";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingCart, setAddingCart] = useState(false);
  const [addingWishlist, setAddingWishlist] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmitted = () => {
    fetchProduct();
  };

  /* ================= ADD TO CART ================= */
  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please login to add items to cart");
      return;
    }

    try {
      setAddingCart(true);
      await addToCart(product._id, quantity);
      toast.success("Added to cart 🛒");
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setAddingCart(false);
    }
  };

  /* ================= WISHLIST ================= */
  const handleAddToWishlist = async () => {
    if (!user) {
      toast.error("Please login to add items to wishlist");
      return;
    }

    try {
      setAddingWishlist(true);
      await addToWishlist(product._id);
      toast.success(
        isInWishlist(product._id)
          ? "Removed from wishlist 💔"
          : "Added to wishlist ❤️"
      );
    } catch {
      toast.error("Wishlist action failed");
    } finally {
      setAddingWishlist(false);
    }
  };

  /* ================= LOADING ================= */
  if (loading) return <Loader />;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Product not found</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">

        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link to="/" className="text-primary-600 hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-500">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-contain"
            />
          </div>

          {/* Info */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

            <div className="flex items-center mb-4">
              <span className="bg-green-600 text-white px-3 py-1 rounded flex items-center">
                {product.rating?.toFixed(1)}
                <Star className="w-4 h-4 ml-1 fill-white" />
              </span>
              <span className="ml-3 text-gray-500">
                {product.numReviews} reviews
              </span>
            </div>

            <p className="text-3xl font-bold mb-4">₹{product.price}</p>

            {/* Quantity */}
            {product.stock > 0 && (
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-24 px-3 py-2 border rounded mb-6"
              />
            )}

            {/* Buttons */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={addingCart || product.stock === 0}
                className="
                  flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg
                  transition-all duration-300
                  hover:bg-blue-700 hover:scale-105
                  active:scale-95
                  disabled:opacity-60
                "
              >
                {addingCart ? "Adding..." : "Add to Cart"}
              </button>

              <button
                onClick={handleAddToWishlist}
                disabled={addingWishlist}
                className={`
                  p-3 rounded-lg border transition-all duration-300
                  hover:scale-110 active:scale-95
                  ${
                    isInWishlist(product._id)
                      ? "bg-red-500 text-white border-red-500"
                      : "bg-white border-gray-300"
                  }
                `}
              >
                <Heart
                  className="w-6 h-6"
                  fill={isInWishlist(product._id) ? "currentColor" : "none"}
                />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5" /> Free Delivery
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-5 h-5" /> 30 Days Return
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" /> Secure Payment
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow mb-8">
          <h2 className="text-2xl font-bold mb-3">Product Details</h2>
          <p className="text-gray-600">{product.description}</p>
        </div>

        {/* Reviews */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>

          <ReviewForm
            productId={product._id}
            onReviewSubmitted={handleReviewSubmitted}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
