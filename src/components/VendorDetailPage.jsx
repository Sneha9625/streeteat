/*
 * StreetEats - Vendor Detail Page
 * Features: Vendor story, location map, menu, reviews, cart functionality
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import PlayAndWinGameModal from './PlayAndWinModal';

// Mock vendor data
const vendorData = {
  id: 1,
  name: "Ravi's Famous Vada Pav",
  coverImage: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200&h=600&fit=crop",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  location: "Andheri West, Mumbai, Maharashtra",
  coordinates: { lat: 19.1136, lng: 72.8697 },
  rating: 4.8,
  reviewCount: 342,
  verified: true,
  openTime: "8:00 AM - 11:00 PM",
  deliveryTime: "15-25 min",
  minimumOrder: "₹50",
  story: {
    title: "Three Generations of Authentic Mumbai Street Food",
    content: "Started by my grandfather in 1952, our family has been serving the most authentic Vada Pav in Mumbai for over 70 years. Using traditional recipes passed down through generations, we pride ourselves on maintaining the original taste that made Mumbai fall in love with street food. Every Vada Pav is hand-made fresh with locally sourced potatoes and our secret blend of chutneys.",
    yearEstablished: "1952",
    specialty: "Traditional Mumbai Street Food",
    awards: ["Best Vada Pav 2023", "Local Hero Award", "Heritage Food Stall"]
  },
  menu: [
    // North Indian Cuisine
    {
      id: 1,
      name: "Chole Bhature",
      description: "Spicy chickpea curry served with fluffy deep-fried bread",
      price: 80,
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop",
      region: "north",
      spiceLevel: 3,
      vegan: true,
      popular: true
    },
    {
      id: 2,
      name: "Butter Chicken",
      description: "Creamy tomato-based chicken curry with aromatic spices",
      price: 120,
      image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=300&h=200&fit=crop",
      region: "north",
      spiceLevel: 2,
      vegan: false,
      popular: true
    },
    {
      id: 3,
      name: "Rajma Chawal",
      description: "Kidney bean curry served with steamed basmati rice",
      price: 90,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
      region: "north",
      spiceLevel: 2,
      vegan: true,
      popular: false
    },
    {
      id: 4,
      name: "Kulfi",
      description: "Traditional frozen dairy dessert with cardamom and pistachios",
      price: 40,
      image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=300&h=200&fit=crop",
      region: "north",
      spiceLevel: 0,
      vegan: false,
      popular: false
    },

    // West Indian Cuisine
    {
      id: 5,
      name: "Classic Vada Pav",
      description: "The original Mumbai burger - spiced potato fritter in a soft bun with chutneys",
      price: 25,
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop",
      region: "west",
      spiceLevel: 2,
      vegan: true,
      popular: true
    },
    {
      id: 6,
      name: "Pav Bhaji",
      description: "Spiced mixed vegetable curry served with buttered bread rolls",
      price: 60,
      image: "https://images.unsplash.com/photo-1606471191009-63ab0ef10b7e?w=300&h=200&fit=crop",
      region: "west",
      spiceLevel: 2,
      vegan: false,
      popular: true
    },
    {
      id: 7,
      name: "Gujarati Thali",
      description: "Traditional vegetarian platter with dal, sabzi, roti, and sweets",
      price: 150,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
      region: "west",
      spiceLevel: 1,
      vegan: true,
      popular: false
    },
    {
      id: 8,
      name: "Mumbai Cutting Chai",
      description: "Authentic street-style tea with cardamom and ginger",
      price: 15,
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop",
      region: "west",
      spiceLevel: 1,
      vegan: false,
      popular: true
    },

    // East Indian Cuisine
    {
      id: 9,
      name: "Fish Curry Rice",
      description: "Bengali-style fish curry with aromatic basmati rice",
      price: 140,
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop",
      region: "east",
      spiceLevel: 3,
      vegan: false,
      popular: true
    },
    {
      id: 10,
      name: "Rasgulla",
      description: "Soft cottage cheese balls in sugar syrup - Bengali specialty",
      price: 50,
      image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=300&h=200&fit=crop",
      region: "east",
      spiceLevel: 0,
      vegan: false,
      popular: true
    },
    {
      id: 11,
      name: "Puchka (Pani Puri)",
      description: "Crispy hollow puris filled with spicy tamarind water",
      price: 30,
      image: "https://images.unsplash.com/photo-1606471191009-63ab0ef10b7e?w=300&h=200&fit=crop",
      region: "east",
      spiceLevel: 3,
      vegan: true,
      popular: false
    },
    {
      id: 12,
      name: "Mishti Doi",
      description: "Sweet yogurt dessert - a Bengali delicacy",
      price: 35,
      image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=300&h=200&fit=crop",
      region: "east",
      spiceLevel: 0,
      vegan: false,
      popular: false
    },

    // South Indian Cuisine
    {
      id: 13,
      name: "Masala Dosa",
      description: "Crispy rice crepe filled with spiced potato curry",
      price: 70,
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop",
      region: "south",
      spiceLevel: 2,
      vegan: true,
      popular: true
    },
    {
      id: 14,
      name: "Sambar Rice",
      description: "Lentil stew with vegetables served over rice",
      price: 80,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
      region: "south",
      spiceLevel: 2,
      vegan: true,
      popular: false
    },
    {
      id: 15,
      name: "Hyderabadi Biryani",
      description: "Aromatic basmati rice with tender meat and saffron",
      price: 180,
      image: "https://images.unsplash.com/photo-1563379091591-61811037775a?w=300&h=200&fit=crop",
      region: "south",
      spiceLevel: 3,
      vegan: false,
      popular: true
    },
    {
      id: 16,
      name: "Filter Coffee",
      description: "Traditional South Indian coffee with chicory",
      price: 20,
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop",
      region: "south",
      spiceLevel: 0,
      vegan: false,
      popular: true
    }
  ],
  reviews: [
    {
      id: 1,
      userName: "Priya S.",
      rating: 5,
      comment: "Best Vada Pav in Mumbai! The chutneys are amazing and the taste is so authentic.",
      date: "2 days ago",
      helpful: 12
    },
    {
      id: 2,
      userName: "Rajesh M.",
      rating: 4,
      comment: "Great food and quick service. The cheese vada pav is my favorite!",
      date: "1 week ago",
      helpful: 8
    },
    {
      id: 3,
      userName: "Sarah (Tourist)",
      rating: 5,
      comment: "As a foreigner, this was my first real Mumbai street food experience. Incredible!",
      date: "2 weeks ago",
      helpful: 15
    }
  ]
};

// Translations
const translations = {
  en: {
    backToHome: "← Back to Home",
    verified: "Verified Vendor",
    openNow: "Open Now",
    deliveryTime: "Delivery Time",
    minOrder: "Min Order",
    addToCart: "Add to Cart",
    addToFavorites: "Add to Favorites",
    playGame: "🎮 Play Ingredient Game",
    viewLocation: "View on Map",
    ourStory: "Our Story",
    yearEst: "Established",
    menu: "Our Menu",
    reviews: "Reviews & Ratings",
    writeReview: "Write a Review",
    helpful: "helpful",
    spiceLevel: "Spice Level",
    vegan: "Vegan",
    popular: "Popular",
    categories: {
      main: "Main Course",
      snacks: "Snacks",
      beverages: "Beverages"
    }
  },
  hi: {
    backToHome: "← होम पर वापस",
    verified: "सत्यापित विक्रेता",
    openNow: "अभी खुला",
    deliveryTime: "डिलीवरी समय",
    minOrder: "न्यूनतम ऑर्डर",
    addToCart: "कार्ट में जोड़ें",
    addToFavorites: "पसंदीदा में जोड़ें",
    playGame: "🎮 सामग्री गेम खेलें",
    viewLocation: "मैप पर देखें",
    ourStory: "हमारी कहानी",
    yearEst: "स्थापित",
    menu: "हमारा मेन्यू",
    reviews: "समीक्षा और रेटिंग",
    writeReview: "समीक्षा लिखें",
    helpful: "सहायक",
    spiceLevel: "मसाला स्तर",
    vegan: "शाकाहारी",
    popular: "लोकप्रिय"
  }
};

// Menu Item Component
const MenuItem = ({ item, onAddToCart, onPlayGame, language }) => {
  const [quantity, setQuantity] = useState(0);
  const t = translations[language] || translations.en;

  const handleAddToCart = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onAddToCart(item, newQuantity);
  };

  const renderSpiceLevel = (level) => {
    return '🌶️'.repeat(level) + '○'.repeat(3 - level);
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300"
      whileHover={{ y: -2 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Item Image */}
        <div className="relative w-full sm:w-48 h-48 sm:h-32 rounded-xl overflow-hidden flex-shrink-0">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          {item.popular && (
            <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              {t.popular}
            </div>
          )}
          {item.vegan && (
            <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              {t.vegan}
            </div>
          )}
        </div>

        {/* Item Details */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
            <div className="flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white mb-2">
                {item.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3">
                {item.description}
              </p>
            </div>
            <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400 sm:ml-4 mb-2 sm:mb-0">
              ₹{item.price}
            </div>
          </div>

          {/* Item Tags */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4">
            <div className="flex items-center space-x-1">
              <span className="text-xs sm:text-sm text-gray-500">{t.spiceLevel}:</span>
              <span className="text-xs sm:text-sm">{renderSpiceLevel(item.spiceLevel)}</span>
            </div>
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
              {t.categories[item.category?.toLowerCase()] || item.category}
            </span>
          </div>

          {/* Add to Cart + Play Buttons */}
          <div className="flex flex-col gap-3">
            <motion.button
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-sm sm:text-base"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>🛒</span>
              <span>{t.addToCart}</span>
            </motion.button>

            <motion.button
              onClick={() => onPlayGame(item)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold hover:shadow-xl transition-all flex items-center justify-center text-sm sm:text-base"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              🎮 Guess Ingredients to Win 100% Discount!
            </motion.button>

            {quantity > 0 && (
              <motion.div
                className="bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-3 py-2 rounded-lg font-semibold text-center text-sm"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                Added {quantity}x
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Review Component
const ReviewItem = ({ review, language }) => {
  const t = translations[language] || translations.en;
  
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-500' : 'text-gray-300'}>
        ⭐
      </span>
    ));
  };

  return (
    <motion.div
      className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-gray-800 dark:text-white">{review.userName}</h4>
          <div className="flex items-center space-x-2 mt-1">
            <div className="flex">{renderStars(review.rating)}</div>
            <span className="text-sm text-gray-500">• {review.date}</span>
          </div>
        </div>
      </div>
      <p className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
        {review.comment}
      </p>
      <div className="flex items-center text-sm text-gray-500">
        <span>👍 {review.helpful} {t.helpful}</span>
      </div>
    </motion.div>
  );
};

// Main Vendor Detail Component
const VendorDetailPage = ({ vendorId, user, onNavigate, onAddToCart }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeGameDish, setActiveGameDish] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [totalCartItems, setTotalCartItems] = useState(0);

  const t = translations[currentLanguage] || translations.en;
  const vendor = vendorData; // In real app, fetch by vendorId

  // Load user preferences
  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('language') || user?.language || 'en';
      if (translations[savedLanguage]) {
        setCurrentLanguage(savedLanguage);
      }
    } catch (error) {
      console.warn('Could not load language preference');
    }
  }, [user]);

  const handleAddToCart = (item, quantity) => {
    setTotalCartItems(prev => prev + 1);
    onAddToCart(item, quantity);
    console.log(`Added ${item.name} x${quantity} to cart`);
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    console.log(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const handlePlayAndWin = (dish) => {
    if (!dish) return;
    setActiveGameDish(dish);
  };

  // Filter menu by region and search query
  const filteredMenu = vendor.menu.filter(item => {
    const matchesRegion = selectedRegion === 'all' || item.region === selectedRegion;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  // Group menu items by region for display
  const menuByRegion = {
    north: vendor.menu.filter(item => item.region === 'north'),
    west: vendor.menu.filter(item => item.region === 'west'),
    east: vendor.menu.filter(item => item.region === 'east'),
    south: vendor.menu.filter(item => item.region === 'south')
  };

  const regionNames = {
    all: 'All Regions',
    north: '🏔️ North Indian',
    west: '🌊 West Indian', 
    east: '🌅 East Indian',
    south: '🥥 South Indian'
  };

  const regions = ['all', 'north', 'west', 'east', 'south'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 dark:from-gray-900 dark:via-orange-900/5 dark:to-red-900/5">
      
      {/* Navigation Header */}
      <motion.nav 
        className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors text-sm sm:text-base"
            >
              <span>←</span>
              <span className="hidden sm:inline">{t.backToHome}</span>
              <span className="sm:hidden">Back</span>
            </button>

            <div className="flex items-center space-x-2 sm:space-x-4">
              {totalCartItems > 0 && (
                <motion.div
                  className="bg-orange-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <span className="sm:hidden">{totalCartItems}</span>
                  <span className="hidden sm:inline">{totalCartItems} items in cart</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Cover Image & Header */}
      <motion.section 
        className="relative h-80 sm:h-96 lg:h-[500px] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <img 
          src={vendor.coverImage} 
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Vendor Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-12 text-white">
          <motion.div
            className="container mx-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6">
              {/* Vendor Avatar */}
              <div className="relative">
                <img 
                  src={vendor.avatar} 
                  alt={vendor.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full border-4 border-white shadow-xl"
                />
                {vendor.verified && (
                  <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-green-500 text-white p-1 sm:p-2 rounded-full">
                    <span className="text-xs sm:text-sm">✓</span>
                  </div>
                )}
              </div>

              {/* Vendor Details */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">{vendor.name}</h1>
                  {vendor.verified && (
                    <span className="bg-green-500 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold self-start">
                      {t.verified}
                    </span>
                  )}
                </div>
                
                <p className="text-lg sm:text-xl text-orange-200 mb-3">📍 {vendor.location}</p>
                
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-6 text-xs sm:text-sm">
                  <div className="flex items-center space-x-2">
                    <span>⭐ {vendor.rating}</span>
                    <span>({vendor.reviewCount}+ reviews)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>🕒 {vendor.deliveryTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span>🟢 {t.openNow}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
                <motion.button
                  onClick={handleToggleFavorite}
                  className={`p-2 sm:p-3 rounded-xl transition-all flex-1 sm:flex-initial ${
                    isFavorite 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xl sm:text-2xl">{isFavorite ? '❤️' : '🤍'}</span>
                </motion.button>

                {user?.role === 'tourist' && (
                  <motion.button
                    onClick={() => handlePlayAndWin(vendor.menu[0])}
                    className="bg-purple-500 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-semibold hover:bg-purple-600 transition-all flex-1 sm:flex-initial text-xs sm:text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="sm:hidden">🎮 Game</span>
                    <span className="hidden sm:inline">{t.playGame}</span>
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <main className="container mx-auto px-4 py-8 sm:py-12 space-y-12 sm:space-y-16">
        
        {/* Vendor Story */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">{t.ourStory}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                  {vendor.story.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {vendor.story.content}
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-xl">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2">{t.yearEst}</h4>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                    {vendor.story.yearEstablished}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800 dark:text-white">Awards & Recognition</h4>
                  {vendor.story.awards.map((award, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-yellow-500">🏆</span>
                      <span className="text-sm text-gray-600 dark:text-gray-300">{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Location Map */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">📍 Location</h2>
            
            {/* Mock Google Maps */}
            <div className="relative h-64 md:h-80 bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <p className="text-gray-600 dark:text-gray-300 font-semibold">
                    {vendor.location}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Interactive map would load here
                  </p>
                  <motion.button
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t.viewLocation}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Menu Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
              {t.menu}
            </h2>
            
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative max-w-md">
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-full border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </div>
              </div>
            </div>
            
            {/* Region Filter Tabs */}
            <div className="mb-8">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap text-sm ${
                      selectedRegion === region
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-orange-900/20'
                    }`}
                  >
                    {regionNames[region]}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Items by Region */}
            {selectedRegion === 'all' ? (
              // Show all regions organized
              <div className="space-y-12">
                {Object.entries(menuByRegion).map(([region, items]) => (
                  <div key={region}>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
                      {regionNames[region]}
                      <span className="text-sm font-normal text-gray-500 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                        {items.filter(item => 
                          searchQuery === '' || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase())
                        ).length} items
                      </span>
                    </h3>
                    <div className="space-y-6">
                      {items
                        .filter(item => 
                          searchQuery === '' || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map((item, index) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <MenuItem 
                              item={item}
                              onAddToCart={handleAddToCart}
                              onPlayGame={handlePlayAndWin}
                              language={currentLanguage}
                            />
                          </motion.div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Show filtered items
              <div className="space-y-6">
                {filteredMenu.length > 0 ? (
                  filteredMenu.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <MenuItem 
                        item={item}
                        onAddToCart={handleAddToCart}
                        onPlayGame={handlePlayAndWin}
                        language={currentLanguage}
                      />
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      No dishes found
                    </h3>
                    <p className="text-gray-500">
                      Try adjusting your search or selecting a different region
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.section>

        {/* Reviews Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {t.reviews}
              </h2>
              <motion.button
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {t.writeReview}
              </motion.button>
            </div>

            <div className="space-y-6">
              {vendor.reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  <ReviewItem review={review} language={currentLanguage} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      <AnimatePresence>
        {activeGameDish && (
          <PlayAndWinGameModal
            dish={activeGameDish}
            onClose={() => setActiveGameDish(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

VendorDetailPage.propTypes = {
  vendorId: PropTypes.string,
  user: PropTypes.object.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onAddToCart: PropTypes.func.isRequired
};

MenuItem.propTypes = {
  item: PropTypes.object.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onPlayGame: PropTypes.func.isRequired,
  language: PropTypes.string.isRequired
};

ReviewItem.propTypes = {
  review: PropTypes.object.isRequired,
  language: PropTypes.string.isRequired
};

export default VendorDetailPage;