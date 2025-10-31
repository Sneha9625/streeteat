/*
 * StreetEats - Main Dashboard Component
 * Features: Regional quadrants, vendor cards, search with debounce, floating cart, language switcher
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { getImageForDish, getVendorImage } from '../utils/getImageForDish';

// Simple preload function for images
const preloadImages = (imageUrls) => {
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
};

// Get common food images for preloading
const getAllFoodImages = () => {
  return [
    '/images/chole-bhature.jpg',
    '/images/vada-pav.jpg',
    '/images/aloo-tikki.jpg',
    '/images/butter-chicken.jpg',
    '/images/masala-dosa.jpg',
    '/images/default-food.jpg'
  ];
};

// Mock vendor data with regional distribution
const allVendors = [
  // North Indian Vendors
  {
    id: 1,
    name: "Ravi's Famous Vada Pav",
    city: "Mumbai",
    state: "Maharashtra", 
    region: "west",
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&h=300&fit=crop", // Vada Pav
    rating: 4.8,
    reviews: 342,
    foods: [
      { name: "Classic Vada Pav", price: 25 },
      { name: "Cheese Vada Pav", price: 35 }
    ],
    deliveryTime: "15-25 min",
    tags: ["Popular", "Quick Bite"]
  },
  {
    id: 2,
    name: "Delhi Chaat Corner",
    city: "New Delhi",
    state: "Delhi",
    region: "north",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop", // Chole Bhature
    rating: 4.7,
    reviews: 289,
    foods: [
      { name: "Chole Bhature", price: 80 },
      { name: "Aloo Tikki", price: 40 }
    ],
    deliveryTime: "20-30 min",
    tags: ["Authentic", "Street Food"]
  },
  {
    id: 3,
    name: "Amritsar Kulcha King",
    city: "Amritsar",
    state: "Punjab",
    region: "north",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop", // Kulcha and Indian bread
    rating: 4.9,
    reviews: 456,
    foods: [
      { name: "Amritsari Kulcha", price: 90 },
      { name: "Butter Chicken", price: 150 }
    ],
    deliveryTime: "25-35 min",
    tags: ["Must Try", "Rich Flavor"]
  },
  {
    id: 4,
    name: "Rajasthani Flavors",
    city: "Jaipur",
    state: "Rajasthan",
    region: "north",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop", // Dal Baati Churma
    rating: 4.6,
    reviews: 198,
    foods: [
      { name: "Dal Baati Churma", price: 120 },
      { name: "Pyaaz Kachori", price: 35 }
    ],
    deliveryTime: "30-40 min",
    tags: ["Traditional", "Royal Taste"]
  },

  // West Indian Vendors
  {
    id: 5,
    name: "Gujarat Thali House",
    city: "Ahmedabad",
    state: "Gujarat",
    region: "west",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop", // Gujarati Thali
    rating: 4.8,
    reviews: 367,
    foods: [
      { name: "Gujarati Thali", price: 180 },
      { name: "Dhokla", price: 50 }
    ],
    deliveryTime: "25-35 min",
    tags: ["Unlimited", "Healthy"]
  },
  {
    id: 6,
    name: "Pune Street Bites",
    city: "Pune",
    state: "Maharashtra",
    region: "west",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop", // Misal Pav
    rating: 4.5,
    reviews: 234,
    foods: [
      { name: "Misal Pav", price: 60 },
      { name: "Bhel Puri", price: 30 }
    ],
    deliveryTime: "15-25 min",
    tags: ["Spicy", "Local Favorite"]
  },
  {
    id: 7,
    name: "Goa Beach Shack",
    city: "Panaji",
    state: "Goa",
    region: "west",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop", // Fish Curry
    rating: 4.7,
    reviews: 189,
    foods: [
      { name: "Fish Curry Rice", price: 140 },
      { name: "Bebinca", price: 80 }
    ],
    deliveryTime: "20-30 min",
    tags: ["Coastal", "Fresh"]
  },
  {
    id: 8,
    name: "Mumbai Cutting Chai",
    city: "Mumbai",
    state: "Maharashtra",
    region: "west",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop", // Tea and snacks
    rating: 4.9,
    reviews: 512,
    foods: [
      { name: "Cutting Chai", price: 15 },
      { name: "Bun Maska", price: 25 }
    ],
    deliveryTime: "10-15 min",
    tags: ["Instant", "Classic"]
  },

  // East Indian Vendors
  {
    id: 9,
    name: "Kolkata Fish Market",
    city: "Kolkata",
    state: "West Bengal",
    region: "east",
    image: "https://images.unsplash.com/photo-1563379091591-61811037775a?w=400&h=300&fit=crop", // Bengali Fish Curry
    rating: 4.8,
    reviews: 298,
    foods: [
      { name: "Fish Curry", price: 120 },
      { name: "Rasgulla", price: 40 }
    ],
    deliveryTime: "25-35 min",
    tags: ["Bengali", "Sweet"]
  },
  {
    id: 10,
    name: "Odisha Kitchen",
    city: "Bhubaneswar",
    state: "Odisha",
    region: "east",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop", // Traditional Indian food
    rating: 4.6,
    reviews: 167,
    foods: [
      { name: "Dalma", price: 90 },
      { name: "Chhena Poda", price: 60 }
    ],
    deliveryTime: "30-40 min",
    tags: ["Healthy", "Traditional"]
  },
  {
    id: 11,
    name: "Assam Tea Corner",
    city: "Guwahati",
    state: "Assam",
    region: "east",
    image: "https://images.unsplash.com/photo-1594631661960-53093e153a35?w=400&h=300&fit=crop", // Tea and traditional setup
    rating: 4.7,
    reviews: 145,
    foods: [
      { name: "Assam Tea", price: 20 },
      { name: "Masor Tenga", price: 110 }
    ],
    deliveryTime: "20-30 min",
    tags: ["Organic", "Aromatic"]
  },
  {
    id: 12,
    name: "Bihar Litti Chokha",
    city: "Patna",
    state: "Bihar",
    region: "east",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop", // Litti Chokha
    rating: 4.5,
    reviews: 123,
    foods: [
      { name: "Litti Chokha", price: 70 },
      { name: "Sattu Drink", price: 25 }
    ],
    deliveryTime: "25-35 min",
    tags: ["Rustic", "Nutritious"]
  },

  // South Indian Vendors
  {
    id: 13,
    name: "Bangalore Dosa Hub",
    city: "Bangalore",
    state: "Karnataka",
    region: "south",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop", // Masala Dosa
    rating: 4.9,
    reviews: 445,
    foods: [
      { name: "Masala Dosa", price: 80 },
      { name: "Filter Coffee", price: 25 }
    ],
    deliveryTime: "20-30 min",
    tags: ["Crispy", "Fresh"]
  },
  {
    id: 14,
    name: "Hyderabad Biryani Palace",
    city: "Hyderabad",
    state: "Telangana",
    region: "south",
    image: "https://images.unsplash.com/photo-1563379091591-61811037775a?w=400&h=300&fit=crop", // Biryani
    rating: 4.8,
    reviews: 623,
    foods: [
      { name: "Hyderabadi Biryani", price: 220 },
      { name: "Haleem", price: 140 }
    ],
    deliveryTime: "35-45 min",
    tags: ["Authentic", "Premium"]
  },
  {
    id: 15,
    name: "Chennai Chettinad",
    city: "Chennai",
    state: "Tamil Nadu",
    region: "south",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop", // Chettinad Chicken
    rating: 4.7,
    reviews: 356,
    foods: [
      { name: "Chettinad Chicken", price: 160 },
      { name: "Sambar Rice", price: 90 }
    ],
    deliveryTime: "25-35 min",
    tags: ["Spicy", "Rich"]
  },
  {
    id: 16,
    name: "Kerala Backwaters",
    city: "Kochi",
    state: "Kerala",
    region: "south",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop", // Appam and Fish
    rating: 4.6,
    reviews: 234,
    foods: [
      { name: "Fish Moilee", price: 150 },
      { name: "Appam", price: 40 }
    ],
    deliveryTime: "30-40 min",
    tags: ["Coconut", "Coastal"]
  }
];

// Translations
const translations = {
  en: {
    backToHome: "← Back to Home",
    search: "Search vendors, dishes, or locations...",
    northIndia: "🏔️ North India",
    westIndia: "🌊 West India", 
    eastIndia: "🌅 East India",
    southIndia: "🥥 South India",
    addToCart: "Add",
    cart: "Cart",
    items: "items",
    noResults: "No vendors found",
    tryDifferent: "Try a different search term",
    loading: "Loading...",
    vendors: "vendors",
    language: "Language"
  },
  hi: {
    backToHome: "← होम पर वापस",
    search: "विक्रेता, व्यंजन या स्थान खोजें...",
    northIndia: "🏔️ उत्तर भारत",
    westIndia: "🌊 पश्चिम भारत",
    eastIndia: "🌅 पूर्व भारत", 
    southIndia: "🥥 दक्षिण भारत",
    addToCart: "जोड़ें",
    cart: "कार्ट",
    items: "आइटम",
    noResults: "कोई विक्रेता नहीं मिला",
    tryDifferent: "कोई और खोज शब्द आज़माएं",
    loading: "लोड हो रहा है...",
    vendors: "विक्रेता",
    language: "भाषा"
  }
};

// Skeleton Loading Component for Vendor Cards
const VendorCardSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-pulse">
    <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
    <div className="p-6 space-y-4">
      <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded"></div>
    </div>
  </div>
);

// Lazy Image Component
const LazyImage = ({ src, alt, className, onLoad }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className="relative">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-300 dark:bg-gray-700 animate-pulse rounded-lg"></div>
      )}
      {hasError ? (
        <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
          <span className="text-gray-400 text-4xl">🍽️</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
          onLoad={handleLoad}
          onError={handleError}
        />
      )}
    </div>
  );
};

// Vendor Card Component
const VendorCard = ({ vendor, onAddToCart, language }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const t = translations[language] || translations.en;

  const handleAddFood = (food) => {
    onAddToCart({
      id: `${vendor.id}-${food.name}`,
      vendorId: vendor.id,
      vendorName: vendor.name,
      foodName: food.name,
      price: food.price,
      image: getImageForDish(food.name, vendor.image), // Use intelligent food image mapping
      quantity: 1
    });
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
      whileHover={{ y: -2, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
    >
      {/* Vendor Image */}
      <div className="relative h-48 overflow-hidden">
        <LazyImage
          src={vendor.image || getImageForDish(vendor.foods[0]?.name)} // Use vendor image or first food item
          alt={vendor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-black/70 text-white px-2 py-1 rounded-lg text-sm font-semibold flex items-center space-x-1">
          <span>⭐</span>
          <span>{vendor.rating}</span>
        </div>

        {/* Reviews Count */}
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-white px-2 py-1 rounded-lg text-xs">
          {vendor.reviews} reviews
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-3">
        {/* Vendor Info */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1 group-hover:text-orange-600 transition-colors">
            {vendor.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            📍 {vendor.city}, {vendor.state}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            🕒 {vendor.deliveryTime}
          </p>
        </div>

        {/* Food Items with Individual Images */}
        <div className="space-y-2">
          {vendor.foods.map((food, index) => (
            <motion.div
              key={index}
              className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-center space-x-3 flex-1">
                {/* Individual Food Image */}
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <LazyImage
                    src={getImageForDish(food.name, vendor.image)}
                    alt={food.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                    {food.name}
                  </p>
                  <p className="text-sm font-bold text-orange-600 dark:text-orange-400">
                    ₹{food.price}
                  </p>
                </div>
              </div>
              
              <motion.button
                onClick={() => handleAddFood(food)}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-lg text-xs font-semibold hover:shadow-lg transition-all flex-shrink-0"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t.addToCart}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {vendor.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Language Switcher Component
const LanguageSwitcher = ({ currentLanguage, onLanguageChange }) => {
  const t = translations[currentLanguage] || translations.en;

  return (
    <div className="relative">
      <select
        value={currentLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 pr-8 text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500"
      >
        <option value="en">🇬🇧 English</option>
        <option value="hi">🇮🇳 हिंदी</option>
      </select>
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};

// Floating Cart Component
const FloatingCart = ({ cartItems, language }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = translations[language] || translations.en;

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (totalItems === 0) return null;

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 500 }}
    >
      <div className="bg-orange-500 text-white rounded-full shadow-2xl overflow-hidden">
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-4 flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-2xl">🛒</span>
          <div className="text-left">
            <div className="font-bold text-sm">{totalItems} {t.items}</div>
            <div className="text-xs opacity-90">₹{totalPrice}</div>
          </div>
        </motion.button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white p-4 max-h-64 overflow-y-auto"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              <h3 className="font-bold mb-3 text-orange-600 dark:text-orange-400">{t.cart}</h3>
              <div className="space-y-2">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <div className="flex-1">
                      <p className="font-medium">{item.foodName}</p>
                      <p className="text-xs text-gray-500">{item.vendorName}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">₹{item.price * item.quantity}</p>
                      <p className="text-xs text-gray-500">x{item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <motion.button
                className="w-full bg-orange-500 text-white py-2 rounded-lg mt-3 font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Checkout ₹{totalPrice}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// Main Dashboard Component
const Dashboard = ({ user, onNavigate, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const t = translations[currentLanguage] || translations.en;

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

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

  // Preload images for better performance
  useEffect(() => {
    const imagesToPreload = getAllFoodImages();
    preloadImages(imagesToPreload);
  }, []);

  // Filter vendors by search query
  const filteredVendors = useMemo(() => {
    if (!debouncedSearchQuery) return allVendors;

    return allVendors.filter(vendor =>
      vendor.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      vendor.city.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      vendor.state.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      vendor.foods.some(food => 
        food.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      )
    );
  }, [debouncedSearchQuery]);

  // Group vendors by region
  const vendorsByRegion = useMemo(() => {
    return {
      north: filteredVendors.filter(vendor => vendor.region === 'north'),
      west: filteredVendors.filter(vendor => vendor.region === 'west'),
      east: filteredVendors.filter(vendor => vendor.region === 'east'),
      south: filteredVendors.filter(vendor => vendor.region === 'south')
    };
  }, [filteredVendors]);

  const regions = [
    { key: 'north', name: t.northIndia, vendors: vendorsByRegion.north },
    { key: 'west', name: t.westIndia, vendors: vendorsByRegion.west },
    { key: 'east', name: t.eastIndia, vendors: vendorsByRegion.east },
    { key: 'south', name: t.southIndia, vendors: vendorsByRegion.south }
  ];

  const handleAddToCart = useCallback((item) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, item];
    });
  }, []);

  const handleLanguageChange = useCallback((language) => {
    setCurrentLanguage(language);
    localStorage.setItem('language', language);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 dark:from-gray-900 dark:via-orange-900/5 dark:to-red-900/5">
      
      {/* Header */}
      <motion.header 
        className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo and Logout */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🍛</span>
              </div>
              <div>
                <h1 className="font-bold text-xl text-gray-800 dark:text-white">StreetEats</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Regional Dashboard</p>
              </div>
            </motion.div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                  🔍
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.search}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:border-orange-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all"
                />
              </div>
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center space-x-4">
              {/* Regional Explorer Buttons */}
              <motion.button
                onClick={() => onNavigate('northStates')}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-medium text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>🏔️</span>
                <span className="hidden md:inline">North</span>
              </motion.button>

              <motion.button
                onClick={() => onNavigate('south-explorer')}
                className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all duration-300 font-medium text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>🌴</span>
                <span className="hidden md:inline">South</span>
              </motion.button>

              <motion.button
                onClick={() => onNavigate('east-explorer')}
                className="flex items-center space-x-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-3 py-2 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 font-medium text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>🐅</span>
                <span className="hidden md:inline">East</span>
              </motion.button>

              <motion.button
                onClick={() => onNavigate('west-explorer')}
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-medium text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>🏰</span>
                <span className="hidden md:inline">West</span>
              </motion.button>

              {/* Collaborators Button */}
              <motion.button
                onClick={() => onNavigate('collaborators')}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-sm font-medium shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>👥</span>
                <span className="hidden md:inline">Meet Our Chefs</span>
              </motion.button>

              {/* Language Switcher */}
              <LanguageSwitcher
                currentLanguage={currentLanguage}
                onLanguageChange={handleLanguageChange}
              />

              {/* Logout Button */}
              {onLogout && (
                <motion.button
                  onClick={onLogout}
                  className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>🚪</span>
                  <span className="hidden sm:inline">Logout</span>
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content - Regional Quadrants */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-160px)]">
          {regions.map((region, index) => (
            <motion.section
              key={region.key}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Region Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4">
                <h2 className="text-xl font-bold flex items-center justify-between">
                  {region.name}
                  <span className="text-sm font-normal bg-white/20 px-2 py-1 rounded-full">
                    {region.vendors.length} {t.vendors}
                  </span>
                </h2>
              </div>

              {/* Vendors Grid - Scrollable */}
              <div className="p-4 h-full overflow-y-auto">
                {isLoading ? (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <VendorCardSkeleton key={index} />
                    ))}
                  </div>
                ) : region.vendors.length > 0 ? (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {region.vendors.map((vendor) => (
                      <motion.div
                        key={vendor.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        layout
                      >
                        <VendorCard
                          vendor={vendor}
                          onAddToCart={handleAddToCart}
                          language={currentLanguage}
                        />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-center">
                    <div className="text-6xl mb-4 opacity-50">🔍</div>
                    <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      {t.noResults}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {t.tryDifferent}
                    </p>
                  </div>
                )}
              </div>
            </motion.section>
          ))}
        </div>
      </main>

      {/* Floating Cart */}
      <FloatingCart cartItems={cartItems} language={currentLanguage} />
    </div>
  );
};

Dashboard.propTypes = {
  user: PropTypes.object,
  onNavigate: PropTypes.func.isRequired,
  onLogout: PropTypes.func.isRequired
};

VendorCard.propTypes = {
  vendor: PropTypes.object.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  language: PropTypes.string.isRequired
};

LanguageSwitcher.propTypes = {
  currentLanguage: PropTypes.string.isRequired,
  onLanguageChange: PropTypes.func.isRequired
};

FloatingCart.propTypes = {
  cartItems: PropTypes.array.isRequired,
  language: PropTypes.string.isRequired
};

LazyImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  onLoad: PropTypes.func
};

export default Dashboard;