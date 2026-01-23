// frontend/src/components/TopHeader.jsx
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import DarkModeToggle from './DarkModeToggle';
import { useState } from 'react';

const TopHeader = () => {
  const { user, logout } = useAuth();
  const { cartItemsCount } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`);
    }
  };

  return (
    <header className="bg-primary-700 dark:bg-gray-800 text-white sticky top-0 z-50 shadow-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">ShopHub</div>
          </Link>

          {/* Delivery Location */}
          <div className="hidden md:flex items-center space-x-2 cursor-pointer hover:bg-primary-600 dark:hover:bg-gray-700 px-3 py-2 rounded transition-colors">
            <MapPin className="w-5 h-5" />
            <div className="text-sm">
              <div className="text-xs text-gray-200">Deliver to</div>
              <div className="font-semibold">New York 10001</div>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-4">
            <div className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, brands and more..."
                className="flex-1 px-4 py-2 rounded-l-md text-gray-900 dark:text-gray-100 dark:bg-gray-700 dark:border-gray-600 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-secondary-500 hover:bg-secondary-600 dark:bg-secondary-600 dark:hover:bg-secondary-700 px-6 py-2 rounded-r-md transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <DarkModeToggle />

            {user ? (
              <>
                {/* User Account Dropdown */}
                <div className="relative group">
                  <button className="flex items-center space-x-1 hover:bg-primary-600 dark:hover:bg-gray-700 px-3 py-2 rounded transition-colors">
                    <User className="w-5 h-5" />
                    <div className="text-left hidden lg:block">
                      <div className="text-xs text-gray-200">Hello, {user.name.split(' ')[0]}</div>
                      <div className="font-semibold text-sm">Account & Lists</div>
                    </div>
                  </button>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      Your Profile
                    </Link>
                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                      Your Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 border-t dark:border-gray-600 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>

                {/* Wishlist */}
                <Link
                  to="/wishlist"
                  className="flex items-center space-x-1 hover:bg-primary-600 dark:hover:bg-gray-700 px-3 py-2 rounded transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span className="hidden lg:block text-sm font-semibold">Wishlist</span>
                </Link>

                {/* Cart */}
                <Link
                  to="/cart"
                  className="flex items-center space-x-2 hover:bg-primary-600 dark:hover:bg-gray-700 px-3 py-2 rounded relative transition-colors"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {cartItemsCount}
                    </span>
                  )}
                  <span className="hidden lg:block text-sm font-semibold">Cart</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:bg-primary-600 dark:hover:bg-gray-700 px-4 py-2 rounded font-semibold transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-secondary-500 hover:bg-secondary-600 dark:bg-secondary-600 dark:hover:bg-secondary-700 px-4 py-2 rounded font-semibold transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;