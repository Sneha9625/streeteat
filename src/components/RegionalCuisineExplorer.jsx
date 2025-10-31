/*
 * Street Food - Regional Cuisine Explorer
 * Displays food varieties divided by geographical regions of India
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

// Regional food data
const regionalCuisines = {
  north: {
    title: "North Indian Delights",
    color: "from-red-500 to-pink-600",
    icon: "🏔️",
    description: "Rich, creamy curries and hearty bread",
    foods: [
      { name: "Chole Bhature", image: "🫓", price: "₹80-120", description: "Spicy chickpeas with fried bread" },
      { name: "Butter Chicken", image: "🍗", price: "₹200-300", description: "Creamy tomato-based chicken curry" },
      { name: "Rajma Chawal", image: "🍛", price: "₹60-100", description: "Kidney beans curry with rice" },
      { name: "Aloo Paratha", image: "🥔", price: "₹40-80", description: "Potato-stuffed flatbread" },
      { name: "Kulfi", image: "🍦", price: "₹30-60", description: "Traditional frozen dessert" },
      { name: "Lassi", image: "🥛", price: "₹40-80", description: "Yogurt-based refreshing drink" }
    ]
  },
  south: {
    title: "South Indian Specialties",
    color: "from-green-500 to-teal-600",
    icon: "🌴",
    description: "Rice-based dishes with coconut and spices",
    foods: [
      { name: "Masala Dosa", image: "🥞", price: "₹50-100", description: "Crispy crepe with potato filling" },
      { name: "Idli Sambar", image: "⚪", price: "₹30-60", description: "Steamed rice cakes with lentil curry" },
      { name: "Hyderabadi Biryani", image: "🍚", price: "₹150-250", description: "Fragrant rice with spiced meat" },
      { name: "Vada", image: "🍩", price: "₹20-40", description: "Fried lentil donuts" },
      { name: "Filter Coffee", image: "☕", price: "₹15-30", description: "Strong, aromatic South Indian coffee" },
      { name: "Rasam", image: "🍲", price: "₹40-70", description: "Tangy tamarind soup" }
    ]
  },
  west: {
    title: "Western Flavors",
    color: "from-orange-500 to-red-500",
    icon: "🏜️",
    description: "Sweet and savory Gujarati & Maharashtrian treats",
    foods: [
      { name: "Vada Pav", image: "🍔", price: "₹15-30", description: "Mumbai's favorite potato burger" },
      { name: "Dhokla", image: "🧽", price: "₹40-80", description: "Steamed gram flour cake" },
      { name: "Pav Bhaji", image: "🍞", price: "₹60-120", description: "Spiced vegetable mash with bread" },
      { name: "Gujarati Thali", image: "🍽️", price: "₹200-400", description: "Complete traditional meal" },
      { name: "Bhel Puri", image: "🥗", price: "₹30-60", description: "Crunchy puffed rice snack" },
      { name: "Fafda Jalebi", image: "🟡", price: "₹50-100", description: "Crispy snack with sweet spirals" }
    ]
  },
  east: {
    title: "Eastern Delicacies",
    color: "from-purple-500 to-indigo-600",
    icon: "🌊",
    description: "Fish curries and sweet delights from Bengal",
    foods: [
      { name: "Fish Curry", image: "🐟", price: "₹120-200", description: "Bengali-style fish in mustard gravy" },
      { name: "Rasgulla", image: "⚪", price: "₹40-80", description: "Spongy cottage cheese balls in syrup" },
      { name: "Puchka", image: "🫧", price: "₹20-40", description: "Crispy water-filled snack" },
      { name: "Momo", image: "🥟", price: "₹60-120", description: "Steamed dumplings from hills" },
      { name: "Mishti Doi", image: "🍮", price: "₹30-60", description: "Sweet yogurt dessert" },
      { name: "Kathi Roll", image: "🌯", price: "₹50-100", description: "Wrapped paratha with filling" }
    ]
  }
};

// Food Card Component
const FoodCard = ({ food, regionColor }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-all duration-300 border border-gray-100"
      whileHover={{ y: -4, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-center mb-3">
        <div className="text-4xl mb-2">{food.image}</div>
        <h4 className="font-bold text-gray-800 text-sm lg:text-base">{food.name}</h4>
        <p className={`text-xs lg:text-sm font-semibold bg-gradient-to-r ${regionColor} bg-clip-text text-transparent`}>
          {food.price}
        </p>
      </div>
      <p className="text-xs lg:text-sm text-gray-600 text-center leading-relaxed">
        {food.description}
      </p>
      <motion.button
        className={`w-full mt-3 py-2 px-3 rounded-lg text-white font-medium text-xs lg:text-sm bg-gradient-to-r ${regionColor} hover:shadow-lg transition-all`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Try Now
      </motion.button>
    </motion.div>
  );
};

// Region Section Component
const RegionSection = ({ region, data, isActive, onRegionSelect }) => {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={() => onRegionSelect(region)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div
        className={`p-6 lg:p-8 rounded-2xl transition-all duration-500 ${
          isActive
            ? `bg-gradient-to-br ${data.color} text-white shadow-2xl transform scale-105`
            : 'bg-white hover:bg-gray-50 text-gray-800 shadow-lg border-2 border-gray-100'
        }`}
      >
        <div className="text-center">
          <div className="text-4xl lg:text-6xl mb-4">{data.icon}</div>
          <h3 className="text-lg lg:text-2xl font-bold mb-2">{data.title}</h3>
          <p className={`text-sm lg:text-base ${isActive ? 'text-white/90' : 'text-gray-600'}`}>
            {data.description}
          </p>
          <div className="mt-4 text-xs lg:text-sm font-medium">
            {data.foods.length} specialties
          </div>
        </div>
        
        {isActive && (
          <motion.div
            className="absolute -top-2 -right-2 w-8 h-8 lg:w-10 lg:h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            <span className="text-orange-500 font-bold text-lg">✓</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// Main Regional Cuisine Explorer Component
const RegionalCuisineExplorer = ({ user, onNavigate }) => {
  const [selectedRegion, setSelectedRegion] = useState('north');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const currentRegionData = regionalCuisines[selectedRegion];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="text-6xl mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            🍛
          </motion.div>
          <p className="text-gray-600 text-lg">Discovering regional flavors...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50">
      {/* Header */}
      <motion.header
        className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="container mx-auto px-4 py-4 lg:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onNavigate('homepage')}
                className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors"
              >
                <span>←</span>
                <span className="hidden sm:inline">Back to Home</span>
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-800">Regional Cuisines</h1>
                <p className="text-sm text-gray-600">Explore India's diverse flavors</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Welcome, <span className="font-semibold text-orange-600">{user?.name || 'Food Explorer'}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        {/* Welcome Section */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-800 mb-4">
            🇮🇳 Taste of India
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Embark on a culinary journey across India's four magnificent regions. 
            Each corner offers unique flavors, traditions, and stories waiting to be discovered.
          </p>
        </motion.div>

        {/* Region Selection Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {Object.entries(regionalCuisines).map(([region, data], index) => (
            <motion.div
              key={region}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <RegionSection
                region={region}
                data={data}
                isActive={selectedRegion === region}
                onRegionSelect={setSelectedRegion}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Selected Region Foods */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRegion}
            className="bg-white rounded-3xl shadow-xl p-6 lg:p-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-8 lg:mb-12">
              <div className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full bg-gradient-to-r ${currentRegionData.color} text-white font-semibold text-lg lg:text-xl mb-4`}>
                <span className="text-2xl">{currentRegionData.icon}</span>
                <span>{currentRegionData.title}</span>
              </div>
              <p className="text-gray-600 text-base lg:text-lg max-w-2xl mx-auto">
                {currentRegionData.description}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
              {currentRegionData.foods.map((food, index) => (
                <motion.div
                  key={food.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <FoodCard food={food} regionColor={currentRegionData.color} />
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center mt-8 lg:mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                onClick={() => onNavigate('homepage')}
                className={`px-8 py-4 rounded-xl text-white font-semibold text-lg bg-gradient-to-r ${currentRegionData.color} hover:shadow-xl transition-all`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Ordering from {currentRegionData.title}
              </motion.button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

RegionalCuisineExplorer.propTypes = {
  user: PropTypes.object.isRequired,
  onNavigate: PropTypes.func.isRequired
};

FoodCard.propTypes = {
  food: PropTypes.object.isRequired,
  regionColor: PropTypes.string.isRequired
};

RegionSection.propTypes = {
  region: PropTypes.string.isRequired,
  data: PropTypes.object.isRequired,
  isActive: PropTypes.bool.isRequired,
  onRegionSelect: PropTypes.func.isRequired
};

export default RegionalCuisineExplorer;