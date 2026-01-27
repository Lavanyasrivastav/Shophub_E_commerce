// frontend/src/pages/Checkout.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Wallet, DollarSign, Lock } from 'lucide-react';
import api from '../services/api';

const Checkout = () => {
  const { cart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('credit-card');

  const handleInputChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        items: cart.map(item => ({
          product: item.product._id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.image
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice: cartTotal,
        taxPrice: cartTotal * 0.1,
        shippingPrice: 0,
        totalPrice: cartTotal * 1.1
      };

      const { data } = await api.post('/orders', orderData);
      alert('Order placed successfully!');
      navigate('/profile');
    } catch (error) {
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8 transition-colors">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Section - Shipping & Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors">
                <h2 className="text-xl font-bold mb-6 flex items-center text-gray-900 dark:text-white">
                  <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">1</span>
                  Shipping Address
                </h2>
                
                <div className="grid grid-cols-1 gap-4">
                  <input
                    type="text"
                    name="street"
                    placeholder="Street Address"
                    value={shippingAddress.street}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white transition-colors"
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={shippingAddress.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white transition-colors"
                      required
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={shippingAddress.state}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white transition-colors"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="zip"
                      placeholder="ZIP Code"
                      value={shippingAddress.zip}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white transition-colors"
                      required
                    />
                    <input
                      type="text"
                      name="country"
                      placeholder="Country"
                      value={shippingAddress.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white transition-colors"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors">
                <h2 className="text-xl font-bold mb-6 flex items-center text-gray-900 dark:text-white">
                  <span className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">2</span>
                  Payment Method
                </h2>
                
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-600 dark:hover:border-primary-500 transition-colors bg-white dark:bg-gray-700">
                    <input
                      type="radio"
                      value="credit-card"
                      checked={paymentMethod === 'credit-card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-primary-600"
                    />
                    <CreditCard className="w-6 h-6 ml-3 mr-2 text-primary-600 dark:text-primary-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">Credit / Debit Card</span>
                  </label>
                  
                  <label className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-600 dark:hover:border-primary-500 transition-colors bg-white dark:bg-gray-700">
                    <input
                      type="radio"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-primary-600"
                    />
                    <Wallet className="w-6 h-6 ml-3 mr-2 text-primary-600 dark:text-primary-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">PayPal</span>
                  </label>
                  
                  <label className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-600 dark:hover:border-primary-500 transition-colors bg-white dark:bg-gray-700">
                    <input
                      type="radio"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-primary-600"
                    />
                    <DollarSign className="w-6 h-6 ml-3 mr-2 text-primary-600 dark:text-primary-400" />
                    <span className="font-semibold text-gray-900 dark:text-white">Cash on Delivery</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Section - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 sticky top-24 transition-colors">
                <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Order Summary</h2>
                
                {/* Order Items */}
                <div className="mb-6 max-h-60 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item._id} className="flex items-center mb-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="ml-3 flex-1">
                        <p className="text-sm font-semibold line-clamp-2 text-gray-900 dark:text-white">{item.product.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-gray-900 dark:text-white">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <hr className="mb-4 border-gray-200 dark:border-gray-700" />
                
                {/* Price Breakdown */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Tax (10%)</span>
                    <span className="font-semibold text-gray-900 dark:text-white">₹{(cartTotal * 0.1).toFixed(2)}</span>
                  </div>
                  <hr className="my-3 border-gray-200 dark:border-gray-700" />
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-primary-600 dark:text-primary-400">₹{(cartTotal * 1.1).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-4 rounded-lg transition-colors disabled:bg-gray-400 dark:disabled:bg-gray-600 flex items-center justify-center space-x-2"
                >
                  <Lock className="w-5 h-5" />
                  <span>{loading ? 'Placing Order...' : 'Place Order'}</span>
                </button>

                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
                  By placing your order, you agree to our terms and conditions
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;