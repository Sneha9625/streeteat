/*
 * StreetEats - User Dashboard
 * Features: User profile, order history, saved items, regional navigation
 */

import React, { useCallback, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import MostRecommendedFeed from './MostRecommendedFeed';
import { getUserOrders } from '../services/orderService';

const UserDashboard = ({
  user,
  isAuthenticated,
  onNavigate,
  onAddToCart,
  onLogout,
  freeFirstOrder,
  refreshDiscount,
}) => {
  const [orders, setOrders] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');

  const loadOrders = useCallback(async () => {
    if (!isAuthenticated) {
      setOrders([]);
      setOrdersError('');
      return;
    }

    setOrdersLoading(true);
    setOrdersError('');

    try {
      const fetchedOrders = await getUserOrders();
      setOrders(fetchedOrders || []);
    } catch (error) {
      console.error('Failed to fetch user orders', error);
      const message = error.response?.data?.message || 'Unable to load your recent orders. Please try again later.';
      setOrdersError(message);
      setOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  useEffect(() => {
    const handleOrderRefresh = () => {
      loadOrders();
    };

    window.addEventListener('streeteats-order-created', handleOrderRefresh);
    return () => {
      window.removeEventListener('streeteats-order-created', handleOrderRefresh);
    };
  }, [loadOrders]);

  useEffect(() => {
    if (!refreshDiscount) {
      return;
    }

    const handleDiscountSync = () => {
      refreshDiscount();
    };

    window.addEventListener('free-first-order-awarded', handleDiscountSync);
    return () => {
      window.removeEventListener('free-first-order-awarded', handleDiscountSync);
    };
  }, [refreshDiscount]);

  const displayName = user?.name || 'StreetEats Explorer';

  // Regional navigation cards data
  const regionalCards = [
    {
      id: 'north',
      title: 'North India',
      subtitle: 'Rich & Hearty Flavors',
      emoji: '🏔️',
      gradient: 'from-orange-500 to-red-500',
      page: 'north-explorer',
      specialties: ['Chole Bhature', 'Butter Chicken', 'Kulfi'],
      count: '600+ dishes'
    },
    {
      id: 'south',
      title: 'South India',
      subtitle: 'Coconut & Spice Paradise',
      emoji: '🌴',
      gradient: 'from-green-500 to-blue-500',
      page: 'south-explorer',
      specialties: ['Masala Dosa', 'Hyderabadi Biryani', 'Fish Curry'],
      count: '600+ dishes'
    },
    {
      id: 'west',
      title: 'West India',
      subtitle: 'Street Food Capital',
      emoji: '🏰',
      gradient: 'from-purple-500 to-pink-500',
      page: 'west-explorer',
      specialties: ['Vada Pav', 'Dhokla', 'Dal Baati Churma'],
      count: '500+ dishes'
    },
    {
      id: 'east',
      title: 'East India',
      subtitle: 'Sweet & Savory Delights',
      emoji: '🐅',
      gradient: 'from-teal-500 to-cyan-500',
      page: 'east-explorer',
      specialties: ['Fish Curry Rice', 'Rasgulla', 'Litti Chokha'],
      count: '600+ dishes'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">👤 Welcome, {displayName}</h1>
              <p className="text-orange-100">
                {isAuthenticated
                  ? 'Explore your dashboard, manage orders, and discover new flavors'
                  : 'Log in to sync your orders and unlock exclusive discounts'}
              </p>
            </div>
            <motion.button
              onClick={() => onNavigate('')}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-2xl">✕</span>
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  {user.email}
                </span>
                {freeFirstOrder && (
                  <span className="bg-emerald-500/90 px-4 py-2 rounded-full text-sm font-semibold">
                    🎁 Free first order unlocked!
                  </span>
                )}
                {onLogout && (
                  <motion.button
                    onClick={onLogout}
                    className="ml-auto bg-white/20 px-4 py-2 rounded-full text-sm font-semibold"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Log out
                  </motion.button>
                )}
              </>
            ) : (
              <motion.button
                onClick={() => onNavigate('auth', { mode: 'login' })}
                className="bg-white/20 px-5 py-2 rounded-full text-sm font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Sign in to continue
              </motion.button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Most Recommended Feed - Replace existing content */}
        <MostRecommendedFeed onAddToCart={onAddToCart} />

        {/* Regional Exploration Section - Keep this */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
                🗺️ Explore India's Flavors
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Discover authentic cuisine from every corner of India
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {regionalCards.map((region, index) => (
              <motion.div
                key={region.id}
                className={`bg-gradient-to-br ${region.gradient} p-6 rounded-2xl text-white cursor-pointer group hover:shadow-2xl transition-all duration-300`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(region.page)}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{region.emoji}</span>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                    {region.count}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{region.title}</h3>
                <p className="text-white/80 text-sm mb-4">{region.subtitle}</p>
                
                <div className="space-y-1 mb-4">
                  {region.specialties.map((specialty, idx) => (
                    <div key={idx} className="text-xs text-white/70 flex items-center">
                      <span className="w-1 h-1 bg-white/60 rounded-full mr-2"></span>
                      {specialty}
                    </div>
                  ))}
                </div>
                
                <motion.div
                  className="flex items-center justify-between pt-2 border-t border-white/20"
                  whileHover={{ x: 4 }}
                >
                  <span className="text-sm font-medium">Explore Now</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Order History Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
                📦 Your Orders
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {isAuthenticated
                  ? 'Track, manage, and reorder your favorite meals'
                  : 'Sign in to view your StreetEats order history'}
              </p>
            </div>
            <motion.button
              onClick={() => onNavigate('order-history')}
              className="text-sm text-orange-500 hover:underline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!isAuthenticated}
            >
              View All Orders
            </motion.button>
          </div>

          <div className="space-y-4">
            {!isAuthenticated && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md text-center">
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Sign in to view and manage your StreetEats orders.
                </p>
                <motion.button
                  onClick={() => onNavigate('auth', { mode: 'login' })}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign in now
                </motion.button>
              </div>
            )}

            {ordersLoading && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4" />
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                </div>
              </div>
            )}

            {ordersError && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {ordersError}
              </div>
            )}

            {isAuthenticated && !ordersLoading && !ordersError && orders.length === 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md text-center">
                <div className="text-4xl mb-4">🍽️</div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                  No orders yet
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Start exploring and place your first order today!
                </p>
              </div>
            )}

            {orders.map((order) => (
              <div key={order._id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
                <div className="flex flex-wrap gap-4">
                  {order.items?.map((item, idx) => (
                    <div key={`${order._id}-${idx}`} className="flex-1 min-w-[120px]">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                        {item.name}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-gray-800 dark:text-white font-medium">
                          ₹{item.price}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Qty: {item.quantity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between border-t border-gray-200 dark:border-gray-700 mt-4 pt-4 gap-2">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Order Date: {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Status: <span className="font-semibold text-orange-500">{order.status}</span>
                  </div>
                  <div className="text-lg font-bold text-gray-800 dark:text-white">
                    Total: ₹{order.totalPrice}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Saved Items Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white">
                💖 Saved Items
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Your favorite dishes, just a click away
              </p>
            </div>
            <motion.button
              onClick={() => onNavigate('saved-items')}
              className="text-sm text-orange-500 hover:underline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Saved Items
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedItems.length > 0 ? (
              savedItems.map((item) => (
                <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {item.name}
                    </div>
                    <div className="text-gray-800 dark:text-white font-medium">
                      ₹{item.price}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 pt-2">
                    <motion.button
                      onClick={() => {}}
                      className="text-xs text-orange-500 hover:underline"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Remove
                    </motion.button>
                    <motion.button
                      onClick={() => {}}
                      className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs rounded-full px-4 py-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <div className="text-4xl mb-4">💔</div>
                <h3 className="text-xl font-medium text-gray-600 dark:text-gray-400 mb-2">
                  No saved items yet
                </h3>
                <p className="text-gray-500 dark:text-gray-500">
                  Save your favorite dishes to see them here
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

UserDashboard.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    name: PropTypes.string,
    email: PropTypes.string,
  }),
  isAuthenticated: PropTypes.bool,
  onNavigate: PropTypes.func.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onLogout: PropTypes.func,
  freeFirstOrder: PropTypes.bool,
  refreshDiscount: PropTypes.func,
};

UserDashboard.defaultProps = {
  user: null,
  isAuthenticated: false,
  onLogout: undefined,
  freeFirstOrder: false,
  refreshDiscount: undefined,
};

export default UserDashboard;