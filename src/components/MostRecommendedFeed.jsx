/*
 * StreetEats - Most Recommended Feed Component
 * Features: Single unified feed with top-rated dishes from all regions
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { getFoodImage } from '../services/imageMap';
import PlayAndWinGameModal from './PlayAndWinModal';
import { getVendors } from '../services/vendorService';

// Generate top recommended dishes from all regions (fallback data)
const generateRecommendedProducts = () => {
  const topDishes = [
    { name: 'Chole Bhature', region: 'North', state: 'Delhi', rating: 4.8, price: 120, category: 'Street Food' },
    { name: 'Butter Chicken', region: 'North', state: 'Punjab', rating: 4.9, price: 280, category: 'Main Course' },
    { name: 'Lucknowi Biryani', region: 'North', state: 'Uttar Pradesh', rating: 4.7, price: 350, category: 'Main Course' },
    { name: 'Masala Dosa', region: 'South', state: 'Tamil Nadu', rating: 4.8, price: 80, category: 'Breakfast' },
    { name: 'Hyderabadi Biryani', region: 'South', state: 'Telangana', rating: 4.9, price: 400, category: 'Main Course' },
    { name: 'Fish Curry Rice', region: 'South', state: 'Kerala', rating: 4.7, price: 220, category: 'Main Course' },
    { name: 'Vada Pav', region: 'West', state: 'Maharashtra', rating: 4.6, price: 40, category: 'Street Food' },
    { name: 'Dhokla', region: 'West', state: 'Gujarat', rating: 4.5, price: 60, category: 'Snacks' },
    { name: 'Dal Baati Churma', region: 'West', state: 'Rajasthan', rating: 4.8, price: 180, category: 'Main Course' },
    { name: 'Rasgulla', region: 'East', state: 'West Bengal', rating: 4.6, price: 80, category: 'Desserts' },
    { name: 'Litti Chokha', region: 'East', state: 'Bihar', rating: 4.5, price: 90, category: 'Street Food' },
  ];

  return topDishes.map((dish, index) => ({
    id: `recommended-${index + 1}`,
    name: dish.name,
    vendorId: null,
    vendorName: `${dish.state} Famous Kitchen`,
    vendorCity: dish.state,
    vendorState: dish.state,
    category: dish.category,
    price: dish.price,
    originalPrice: dish.price + Math.floor(Math.random() * 50) + 20,
    image: getFoodImage(dish.name),
    rating: dish.rating,
    region: dish.region,
    state: dish.state,
    description: `Authentic ${dish.name} from ${dish.state}`,
    isVeg: Math.random() > 0.4,
    spiceLevel: Math.floor(Math.random() * 3) + 1,
    recommended: true,
    orders: Math.floor(Math.random() * 1000) + 500,
  }));
};

const transformVendorMenusToProducts = (vendors = []) =>
  vendors.flatMap((vendor) =>
    (vendor.menu || []).map((item, index) => {
      const originalPrice = item.price ? Math.round(item.price * 1.15) : null;

      return {
        id: item._id || `${vendor._id}-${index}`,
        menuItemId: item._id,
        vendorId: vendor._id,
        vendorName: vendor.name,
        vendorCity: vendor.city,
        vendorState: vendor.state,
        category: vendor.famousFor || item.description || 'Signature Dish',
        price: item.price,
        originalPrice,
        image: item.imageUrl || getFoodImage(item.name, vendor.imageUrl),
        rating: vendor.rating || 4.5,
        region: vendor.state || 'India',
        state: vendor.state || 'India',
        description: item.description || `Popular specialty from ${vendor.name}`,
        isVeg: Math.random() > 0.4,
        spiceLevel: Math.floor(Math.random() * 3) + 1,
        recommended: true,
        orders: Math.floor(Math.random() * 800) + 200,
      };
    })
  );

const RecommendedProductCard = ({ product, onAddToCart, onPlayGame }) => {
  const discountPercent = product.originalPrice
    ? Math.max(0, Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100))
    : 0;
  const locationLabel = [product.vendorCity, product.vendorState].filter(Boolean).join(', ');

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
      whileHover={{ y: -6, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
            ⭐ Most Recommended
          </span>
          {product.isVeg ? (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">🌱 Veg</span>
          ) : (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">🍖 Non-Veg</span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-gray-800 dark:text-white">
            ⭐ {product.rating?.toFixed(1)}
          </div>
          <div className="bg-blue-500/90 text-white text-xs px-2 py-1 rounded-full font-medium">
            {product.vendorState || 'India'}
          </div>
        </div>

        <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
          {product.orders}+ orders
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
            {product.name}
          </h3>
          <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
            {'🌶️'.repeat(product.spiceLevel)}
          </span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{product.vendorName}</p>
        <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">{locationLabel}</p>
        <p className="text-xs text-orange-600 dark:text-orange-400 mb-4">{product.category}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-800 dark:text-white">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
            )}
            {discountPercent > 0 && (
              <span className="text-xs text-green-600 font-medium">{discountPercent}% OFF</span>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <motion.button
            onClick={() => onAddToCart(product)}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-xl font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🛒 Add to Cart
          </motion.button>
          <motion.button
            onClick={() => onPlayGame(product)}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🎮 Guess Ingredients to Win 100% Discount!
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const MostRecommendedFeed = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [activeGameDish, setActiveGameDish] = useState(null);

  useEffect(() => {
    const loadRecommendedProducts = async () => {
      setLoading(true);
      setLoadError('');

      try {
        const vendors = await getVendors();
        if (Array.isArray(vendors) && vendors.length > 0) {
          const vendorProducts = transformVendorMenusToProducts(vendors).filter(
            (product) => typeof product.price === 'number'
          );
          if (vendorProducts.length > 0) {
            setProducts(vendorProducts);
            setLoading(false);
            return;
          }
        }

        setProducts(generateRecommendedProducts());
      } catch (error) {
        console.error('Failed to load vendors', error);
        setLoadError('Showing curated recommendations while we fetch live vendors.');
        setProducts(generateRecommendedProducts());
      } finally {
        setLoading(false);
      }
    };

    loadRecommendedProducts();
  }, []);

  const handlePlayGame = (product) => {
    setActiveGameDish(product);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white rounded-2xl">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded w-3/4 mb-2" />
            <div className="h-4 bg-white/20 rounded w-1/2" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm animate-pulse">
              <div className="w-full h-56 bg-gray-300 dark:bg-gray-700" />
              <div className="p-5 space-y-3">
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4" />
                <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white rounded-2xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold mb-2">🏆 Most Recommended</h2>
        <p className="text-orange-100">
          Top-rated dishes from across India, loved by thousands of food enthusiasts
        </p>
      </motion.div>

      {loadError && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg text-sm">
          {loadError}
        </div>
      )}

      <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" layout>
        <AnimatePresence>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <RecommendedProductCard
                product={product}
                onAddToCart={onAddToCart}
                onPlayGame={handlePlayGame}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {activeGameDish && (
          <PlayAndWinGameModal dish={activeGameDish} onClose={() => setActiveGameDish(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

MostRecommendedFeed.propTypes = {
  onAddToCart: PropTypes.func.isRequired,
};

RecommendedProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onPlayGame: PropTypes.func.isRequired,
};

export default MostRecommendedFeed;
