// frontend/src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Package, User, MapPin } from 'lucide-react';
import api from '../services/api';

const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/myorders');
      setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-700',
      processing: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-700',
      shipped: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-700',
      delivered: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 border-green-200 dark:border-green-700',
      cancelled: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-300 border-red-200 dark:border-red-700'
    };
    return colors[status] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-600';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not available';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Not available';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Account Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors">
              <div className="flex items-center mb-6">
                <div className="bg-primary-100 dark:bg-primary-900 rounded-full p-4">
                  <User className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="ml-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name || 'User'}</h2>
                  <p className="text-gray-600 dark:text-gray-400">{user?.email || 'No email'}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Role</span>
                  <span className="font-semibold capitalize text-gray-900 dark:text-white">
                    {user?.role || 'Customer'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Member Since</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatDate(user?.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors">
              <div className="flex items-center mb-4">
                <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-2" />
                <h3 className="font-bold text-gray-900 dark:text-white">Delivery Address</h3>
              </div>
              {user?.address?.street ? (
                <div className="text-gray-700 dark:text-gray-300">
                  <p>{user.address.street}</p>
                  <p>{user.address.city}, {user.address.state} {user.address.zip}</p>
                  <p>{user.address.country}</p>
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400 text-sm">No address saved yet</p>
              )}
            </div>
          </div>

          {/* Right Section - Orders */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 transition-colors">
              <div className="flex items-center mb-6">
                <Package className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order History</h2>
              </div>
              
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400 text-lg">No orders yet</p>
                  <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Start shopping to see your orders here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-all">
                      {/* Order Header */}
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-bold text-lg text-gray-900 dark:text-white">
                            Order #{order._id.slice(-8).toUpperCase()}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Placed on {formatDate(order.createdAt)}
                          </p>
                        </div>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status?.toUpperCase() || 'PENDING'}
                        </span>
                      </div>

                      {/* Order Items */}
                      <div className="space-y-3 mb-4">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex items-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded"
                            />
                            <div className="ml-4 flex-1">
                              <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                Qty: {item.quantity} × ${item.price}
                              </p>
                            </div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                              ${(item.quantity * item.price).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Order Footer */}
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Payment Method</p>
                          <p className="font-semibold capitalize text-gray-900 dark:text-white">
                            {order.paymentMethod?.replace('-', ' ') || 'N/A'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600 dark:text-gray-400">Total Amount</p>
                          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                            ${order.totalPrice?.toFixed(2) || '0.00'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;