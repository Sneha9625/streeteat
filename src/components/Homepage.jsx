/*
 * StreetEats - Homepage / Discover Page
 * Features: Search, location detection, vendor listings, interactive India map, gamification
 */

import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data for popular vendors
const popularVendors = [
  {
    id: 1,
    name: "Ravi's Famous Vada Pav",
    location: "Andheri West, Mumbai",
    rating: 4.8,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    specialty: "Mumbai Street Snacks",
    certified: true,
    deliveryTime: "15-25 min",
    price: "₹20-80",
    tags: ["Vegan Options", "Local Favorite"]
  },
  {
    id: 2,
    name: "Chai Wala Junction", 
    location: "CP, New Delhi",
    rating: 4.9,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop",
    specialty: "Authentic Masala Chai",
    certified: true,
    deliveryTime: "10-20 min",
    price: "₹10-50",
    tags: ["24/7 Open", "Best Chai"]
  },
  {
    id: 3,
    name: "Dosa King",
    location: "Koramangala, Bangalore",
    rating: 4.7,
    reviews: 289,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop",
    specialty: "South Indian Delights",
    certified: true,
    deliveryTime: "20-30 min",
    price: "₹30-120",
    tags: ["Crispy Dosa", "Healthy"]
  },
  {
    id: 4,
    name: "Kulfi Corner",
    location: "Old Delhi",
    rating: 4.6,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
    specialty: "Traditional Ice Cream",
    certified: true,
    deliveryTime: "15-25 min",
    price: "₹15-60",
    tags: ["Desserts", "Summer Special"]
  },
  {
    id: 5,
    name: "Biryani Express",
    location: "Hyderabad",
    rating: 4.9,
    reviews: 423,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=400&h=300&fit=crop",
    specialty: "Hyderabadi Biryani",
    certified: true,
    deliveryTime: "25-35 min",
    price: "₹150-300",
    tags: ["Authentic", "Must Try"]
  },
  {
    id: 6,
    name: "Pani Puri Paradise",
    location: "Pune",
    rating: 4.5,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1606471191009-63ab0ef10b7e?w=400&h=300&fit=crop",
    specialty: "Street Chaat",
    certified: true,
    deliveryTime: "10-20 min",
    price: "₹25-75",
    tags: ["Spicy", "Quick Bite"]
  }
];

// Indian states data for interactive map
const indianStates = [
  { name: "Maharashtra", vendors: 45, specialties: ["Vada Pav", "Misal Pav", "Bhel Puri"] },
  { name: "Delhi", vendors: 38, specialties: ["Chole Bhature", "Paranthas", "Chaat"] },
  { name: "Karnataka", vendors: 32, specialties: ["Dosa", "Idli", "Bisi Bele Bath"] },
  { name: "Tamil Nadu", vendors: 28, specialties: ["Idli", "Sambar", "Filter Coffee"] },
  { name: "Gujarat", vendors: 25, specialties: ["Dhokla", "Thepla", "Khandvi"] },
  { name: "Punjab", vendors: 22, specialties: ["Kulcha", "Lassi", "Makki Roti"] },
  { name: "West Bengal", vendors: 20, specialties: ["Puchka", "Kathi Roll", "Mishti"] },
  { name: "Rajasthan", vendors: 18, specialties: ["Dal Baati", "Ghewar", "Pyaaj Kachori"] }
];

// Translations
const translations = {
  en: {
    searchPlaceholder: "Find dishes, vendors, or city...",
    detectLocation: "Detect Location",
    cart: "Cart",
    popularVendors: "🍛 Popular Street Vendors",
    tasteIndia: "🗺️ Taste India",
    mapSubtext: "Click on a state to explore local vendors",
    certifiedHero: "Certified Local Hero",
    rating: "Rating",
    reviews: "reviews",
    deliveryTime: "Delivery",
    gamePrompt: "🎮 Guess the Mystery Spice - Win 20% Off!",
    tryGame: "Play Now",
    orderNow: "Order Now",
    viewMenu: "View Menu",
    vendors: "vendors",
    specialties: "Popular dishes"
  },
  hi: {
    searchPlaceholder: "व्यंजन, विक्रेता या शहर खोजें...",
    detectLocation: "स्थान का पता लगाएं",
    cart: "कार्ट",
    popularVendors: "🍛 लोकप्रिय स्ट्रीट विक्रेता",
    tasteIndia: "🗺️ भारत का स्वाद",
    mapSubtext: "स्थानीय विक्रेताओं को देखने के लिए राज्य पर क्लिक करें",
    certifiedHero: "प्रमाणित स्थानीय हीरो",
    rating: "रेटिंग",
    reviews: "समीक्षाएं",
    deliveryTime: "डिलीवरी",
    gamePrompt: "🎮 रहस्य मसाले का अनुमान लगाएं - 20% छूट जीतें!",
    tryGame: "अभी खेलें",
    orderNow: "अभी ऑर्डर करें",
    viewMenu: "मेन्यू देखें",
    vendors: "विक्रेता",
    specialties: "लोकप्रिय व्यंजन"
  }
};

// Vendor Card Component
const VendorCard = ({ vendor, onOrder, onViewMenu }) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Vendor Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={vendor.image} 
          alt={vendor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Certified Badge */}
        {vendor.certified && (
          <motion.div
            className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span>✓</span>
            <span>Certified Local Hero</span>
          </motion.div>
        )}

        {/* Price Range */}
        <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-lg text-sm">
          {vendor.price}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1 group-hover:text-orange-600 transition-colors">
              {vendor.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
              📍 {vendor.location}
            </p>
            <p className="text-orange-600 dark:text-orange-400 font-medium text-sm">
              {vendor.specialty}
            </p>
          </div>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="font-semibold text-gray-800 dark:text-white">{vendor.rating}</span>
            <span className="text-gray-500 dark:text-gray-400 text-sm">({vendor.reviews} reviews)</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-500 dark:text-gray-400 text-sm">
            <span>🕒</span>
            <span>{vendor.deliveryTime}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {vendor.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.button
            onClick={() => onOrder(vendor)}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Order Now
          </motion.button>
          <motion.button
            onClick={() => onViewMenu(vendor)}
            className="px-4 py-3 border-2 border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Menu
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// Interactive India Map Component
const IndiaMap = ({ onStateClick, selectedState, language }) => {
  const t = translations[language] || translations.en;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 text-center">
        {t.tasteIndia}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
        {t.mapSubtext}
      </p>

      {/* Simplified Interactive Map */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {indianStates.map((state, index) => (
          <motion.button
            key={state.name}
            onClick={() => onStateClick(state)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
              selectedState?.name === state.name
                ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-600 bg-gray-50 dark:bg-gray-700'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="font-semibold text-gray-800 dark:text-white text-sm mb-1">
              {state.name}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {state.vendors} {t.vendors}
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {state.specialties.slice(0, 2).map((specialty, idx) => (
                <span key={idx} className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-1 rounded">
                  {specialty}
                </span>
              ))}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Selected State Details */}
      <AnimatePresence>
        {selectedState && (
          <motion.div
            className="mt-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl border border-orange-200 dark:border-orange-700"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
              {selectedState.name}
            </h4>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {selectedState.vendors} active vendors • {t.specialties}:
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedState.specialties.map((specialty, idx) => (
                <span key={idx} className="bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300 border border-orange-200 dark:border-orange-700">
                  {specialty}
                </span>
              ))}
            </div>
            <motion.button
              className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors text-sm font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore {selectedState.name} Vendors →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Main Homepage Component
const Homepage = ({ cartItems = [], addToCart, removeFromCart }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Detecting...');
  const [selectedState, setSelectedState] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const searchRef = useRef(null);

  const t = translations[currentLanguage] || translations.en;

  // Get cart item count for badge
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Load user preferences
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('language') || 'en';
      if (translations[savedLanguage]) {
        setCurrentLanguage(savedLanguage);
      }
    } catch (error) {
      console.warn('Could not load language preference');
    }
  }, []);

  // Detect user location
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you'd reverse geocode these coordinates
          setLocation('Mumbai, Maharashtra');
        },
        (error) => {
          setLocation('India');
        }
      );
    } else {
      setLocation('India');
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Implement search functionality
  };

  const handleLocationDetect = () => {
    setLocation('Detecting...');
    // Simulate location detection
    setTimeout(() => {
      setLocation('Current Location Detected');
    }, 1500);
  };

  const handleOrder = (vendor) => {
    console.log('Ordering from:', vendor.name);
    // Navigate to vendor detail page for ordering
  };

  const handleViewMenu = (vendor) => {
    console.log('Viewing menu for:', vendor.name);
    // Navigate to vendor detail page
  };

  const handleStateClick = (state) => {
    setSelectedState(selectedState?.name === state.name ? null : state);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 dark:from-gray-900 dark:via-orange-900/5 dark:to-red-900/5">
      
      {/* Top Navbar */}
      <motion.nav 
        className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            
            {/* Top Row: Logo and Controls */}
            <div className="flex items-center justify-between">
              {/* Logo */}
              <motion.div 
                className="flex items-center space-x-2 sm:space-x-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm sm:text-lg">🍛</span>
                </div>
                <div>
                  <h1 className="font-bold text-lg sm:text-xl text-gray-800 dark:text-white">StreetEats</h1>
                  <p className="text-xs text-gray-500 hidden sm:block">Welcome, Foodie!</p>
                </div>
              </motion.div>

              {/* Mobile Controls */}
              <div className="flex items-center space-x-2 lg:hidden">
                {/* Cart */}
                <motion.button
                  className="relative p-2 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xl">🛒</span>
                  {cartItemCount > 0 && (
                    <motion.div
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500 }}
                    >
                      {cartItemCount > 99 ? '99+' : cartItemCount}
                    </motion.div>
                  )}
                </motion.button>

                {/* User Menu */}
                <motion.button
                  className="p-2 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xl">👤</span>
                </motion.button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="w-full lg:flex-1 lg:max-w-2xl lg:mx-8">
              <form onSubmit={handleSearch} className="relative">
                <div className="relative">
                  <span className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                    🔍
                  </span>
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl sm:rounded-2xl focus:border-orange-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all text-sm sm:text-base"
                  />
                </div>
              </form>
            </div>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center space-x-4">
              
              {/* Location Detector */}
              <motion.button
                onClick={handleLocationDetect}
                className="flex items-center space-x-2 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 px-3 lg:px-4 py-2 rounded-xl hover:bg-orange-200 dark:hover:bg-orange-900/40 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>📍</span>
                <span className="text-sm font-medium max-w-32 truncate">{location}</span>
              </motion.button>

              {/* Cart */}
              <motion.button
                className="relative p-3 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">🛒</span>
                {cartItemCount > 0 && (
                  <motion.div
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </motion.div>
                )}
              </motion.button>

              {/* User Menu */}
              <motion.button
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">👤</span>
              </motion.button>
            </div>

            {/* Mobile Location Detector */}
            <div className="lg:hidden">
              <motion.button
                onClick={handleLocationDetect}
                className="w-full flex items-center justify-center space-x-2 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 px-4 py-2.5 rounded-xl hover:bg-orange-200 dark:hover:bg-orange-900/40 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>📍</span>
                <span className="text-sm font-medium">{location}</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-12">
        
        {/* Popular Vendors Section */}
        <section>
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 space-y-2 sm:space-y-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white">
              {t.popularVendors}
            </h2>
            <button className="text-orange-600 dark:text-orange-400 hover:underline font-semibold text-sm sm:text-base self-start sm:self-center">
              View All →
            </button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {popularVendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <VendorCard
                  vendor={vendor}
                  onOrder={handleOrder}
                  onViewMenu={handleViewMenu}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interactive India Map Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <IndiaMap
              onStateClick={handleStateClick}
              selectedState={selectedState}
              language={currentLanguage}
            />
          </motion.div>
        </section>
      </main>
    </div>
  );
};

Homepage.propTypes = {
  cartItems: PropTypes.array.isRequired,
  addToCart: PropTypes.func.isRequired,
  removeFromCart: PropTypes.func.isRequired
};

VendorCard.propTypes = {
  vendor: PropTypes.object.isRequired,
  onOrder: PropTypes.func.isRequired,
  onViewMenu: PropTypes.func.isRequired
};

IndiaMap.propTypes = {
  onStateClick: PropTypes.func.isRequired,
  selectedState: PropTypes.object,
  language: PropTypes.string.isRequired
};

export default Homepage;