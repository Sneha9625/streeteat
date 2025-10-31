/*
 * StreetEats - North States Explorer Component
 * Features: State navbar, product grid, search, floating cart
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { getFoodImage } from '../services/imageMap'; // Fix: Change from getImageForDish to getFoodImage
import RegionalNavbar from './RegionalNavbar';

// North Indian states data
const northStates = [
  { id: 'delhi', name: 'Delhi', emoji: '🏛️' },
  { id: 'uttar-pradesh', name: 'Uttar Pradesh', emoji: '🕌' },
  { id: 'punjab', name: 'Punjab', emoji: '🌾' },
  { id: 'haryana', name: 'Haryana', emoji: '🚜' },
  { id: 'himachal-pradesh', name: 'Himachal Pradesh', emoji: '🏔️' },
  { id: 'jammu-kashmir', name: 'Jammu & Kashmir', emoji: '🏔️' }
];

// Mock data generator for products
const generateMockProducts = (state, count = 100) => {
  const categories = ['Street Food', 'Sweets', 'Snacks', 'Beverages', 'Main Course', 'Desserts', 'Breakfast', 'Fast Food'];
  const products = [];
  
  const stateSpecificItems = {
    'delhi': [
      // Original items
      'Chole Bhature', 'Aloo Tikki', 'Paranthas', 'Delhi Chaat', 'Kulfi',
      // Additional 15+ dishes
      'Rajma Chawal', 'Butter Naan', 'Seekh Kebab', 'Dahi Bhalla', 'Papdi Chaat',
      'Golgappa', 'Aloo Chaat', 'Fruit Chaat', 'Kachori', 'Bedmi Puri',
      'Nagori Halwa', 'Delhi-6 Special Lassi', 'Chandni Chowk Jalebi', 'Ram Laddu',
      'Chhole Kulche', 'Momos', 'Chicken Tikka', 'Mutton Korma', 'Paneer Makhani'
    ],
    'uttar-pradesh': [
      // Original items
      'Lucknowi Biryani', 'Petha', 'Tunday Kabab', 'Samosa', 'Jalebi',
      // Additional 20+ dishes
      'Galouti Kebab', 'Kakori Kebab', 'Shami Kebab', 'Lucknowi Kulfi', 'Malai Ki Gilori',
      'Basket Chaat', 'Paan', 'Thandai', 'Chaat', 'Aloo Puri', 'Kachori Sabzi',
      'Bati Chokha', 'Litti', 'Matar Ki Chaat', 'Dahi Vada', 'Ras Malai',
      'Gulab Jamun', 'Kalakand', 'Revdi', 'Rabri', 'Kulcha Nihari',
      'Chicken Changezi', 'Mutton Rogan Josh', 'Sheermal', 'Roomali Roti'
    ],
    'punjab': [
      // Original items
      'Butter Chicken', 'Sarson ka Saag', 'Makki Roti', 'Lassi', 'Kulcha',
      // Additional 20+ dishes
      'Rajma', 'Chole', 'Dal Makhani', 'Paneer Tikka', 'Chicken Tikka Masala',
      'Amritsari Fish', 'Tandoori Chicken', 'Naan', 'Garlic Naan', 'Cheese Naan',
      'Punjabi Kadhi', 'Aloo Gobi', 'Palak Paneer', 'Matar Paneer', 'Bhindi Masala',
      'Pinni', 'Jaggery Halwa', 'Phirni', 'Kulfi Falooda', 'Patiala Peg',
      'Amritsari Kulcha', 'Stuffed Paratha', 'Aloo Paratha', 'Gobi Paratha', 'Paneer Paratha'
    ],
    'haryana': [
      // Original items
      'Bajra Roti', 'Kadhi Pakora', 'Churma', 'Kheer', 'Dal Makhani',
      // Additional 15+ dishes
      'Besan Masala Roti', 'Methi Gajar', 'Singri Ki Sabzi', 'Kachri Ki Sabzi', 'Mixed Dal',
      'Haryanvi Kadhi', 'Bathua Raita', 'Dahi Kadhi', 'Gud Ki Roti', 'Malpua',
      'Puran Poli', 'Ghevar', 'Imarti', 'Alsi Pinni', 'Til Laddu',
      'Gajar Ka Halwa', 'Moong Dal Halwa', 'Suji Halwa', 'Carrot Pickle', 'Mango Pickle'
    ],
    'himachal-pradesh': [
      // Original items
      'Dham', 'Siddu', 'Chana Madra', 'Babru', 'Aktori',
      // Additional 15+ dishes
      'Himachali Rajma', 'Tudkiya Bhath', 'Khatta', 'Dhaam', 'Patande',
      'Chicken Anardana', 'Trout Fish', 'Lingri', 'Guchchi', 'Bhey',
      'Mittha', 'Kheer', 'Halwa', 'Malpua', 'Chana Dal',
      'Aloo Palda', 'Kaddu Ka Khatta', 'Til Chutney', 'Walnut Chutney', 'Apple Juice'
    ],
    'jammu-kashmir': [
      // Original items
      'Rogan Josh', 'Wazwan', 'Kahwa', 'Modur Pulav', 'Yakhni',
      // Additional 20+ dishes
      'Gustaba', 'Tabak Maaz', 'Aab Gosht', 'Daeni Phoul', 'Muji Gaad',
      'Kokur Yakhni', 'Palak', 'Haak', 'Nadru Yakhni', 'Chaman',
      'Sheer Chai', 'Noon Chai', 'Kashmiri Pulao', 'Dum Aloo', 'Rajma Gogji',
      'Kashmiri Saag', 'Lyodur Tschaman', 'Kashmiri Kebab', 'Firni', 'Kulfi',
      'Shufta', 'Phirni', 'Kheer', 'Badam Pak', 'Walnut Halwa'
    ]
  };

  const baseItems = stateSpecificItems[state] || stateSpecificItems['delhi'];
  
  for (let i = 0; i < count; i++) {
    const baseItem = baseItems[i % baseItems.length];
    const category = categories[i % categories.length];
    const vendor = `${state.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} Vendor ${Math.floor(i / 5) + 1}`;
    const dishName = `${baseItem}${i >= baseItems.length ? ` Special ${Math.floor(i / baseItems.length)}` : ''}`;
    
    products.push({
      id: `${state}-${i + 1}`,
      name: dishName,
      vendor: vendor,
      category: category,
      price: Math.floor(Math.random() * 300) + 50,
      originalPrice: Math.floor(Math.random() * 100) + 350,
      image: getFoodImage(dishName), // Fix: Use getFoodImage instead of getImageForDish
      rating: (4 + Math.random()).toFixed(1),
      state: state,
      description: `Authentic ${baseItem} from ${vendor}`,
      isVeg: Math.random() > 0.3,
      spiceLevel: Math.floor(Math.random() * 3) + 1
    });
  }
  
  return products;
};

// Loading skeleton component
const ProductSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm animate-pulse">
    <div className="w-full h-48 bg-gray-300 dark:bg-gray-700"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
      <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
    </div>
  </div>
);

// Product card component
const ProductCard = ({ product, onAddToCart }) => (
  <motion.div
    className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
    whileHover={{ y: -4, scale: 1.02 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    layout
  >
    <div className="relative overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute top-3 left-3 flex gap-2">
        {product.isVeg ? (
          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">🌱 Veg</span>
        ) : (
          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">🍖 Non-Veg</span>
        )}
        <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
          {'🌶️'.repeat(product.spiceLevel)}
        </span>
      </div>
      <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-2 py-1 rounded-full text-sm font-medium">
        ⭐ {product.rating}
      </div>
    </div>
    
    <div className="p-4">
      <h3 className="font-semibold text-gray-800 dark:text-white mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
        {product.name}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{product.vendor}</p>
      <p className="text-xs text-orange-600 dark:text-orange-400 mb-3">{product.category}</p>
      
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-gray-800 dark:text-white">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
      
      <motion.button
        onClick={() => onAddToCart(product)}
        className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        🛒 Add to Cart
      </motion.button>
    </div>
  </motion.div>
);

// Floating cart component
const FloatingCart = ({ cart, onNavigateToCart }) => {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (itemCount === 0) return null;

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.button
        onClick={onNavigateToCart}
        className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
        whileTap={{ scale: 0.95 }}
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            <span className="text-2xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
              {itemCount}
            </span>
          </div>
          <div className="hidden group-hover:block">
            <div className="text-sm font-medium">₹{total}</div>
            <div className="text-xs opacity-90">View Cart</div>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
};

// Search bar component
const SearchBar = ({ searchTerm, onSearchChange, resultsCount }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
    <div className="relative">
      <input
        type="text"
        placeholder="Search products across all North states..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full p-4 pl-12 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
      />
      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">🔍</span>
    </div>
    {searchTerm && (
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
        Found {resultsCount} products matching "{searchTerm}"
      </p>
    )}
  </div>
);

// Main North States Explorer component
const NorthStatesExplorer = ({ user, onNavigate, onAddToCart, cart }) => {
  const [selectedState, setSelectedState] = useState('delhi');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [allProducts, setAllProducts] = useState({});

  // Load products for selected state
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate or get cached products
      if (!allProducts[selectedState]) {
        const stateProducts = generateMockProducts(selectedState, 100);
        setAllProducts(prev => ({ ...prev, [selectedState]: stateProducts }));
        setProducts(stateProducts);
      } else {
        setProducts(allProducts[selectedState]);
      }
      
      setLoading(false);
    };

    loadProducts();
  }, [selectedState, allProducts]);

  // Filter products based on search
  const filteredProducts = searchTerm
    ? Object.values(allProducts)
        .flat()
        .filter(product => 
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
        )
    : products;

  const handleStateChange = (stateId) => {
    setSelectedState(stateId);
    setSearchTerm(''); // Clear search when changing state
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Regional Navigation Bar */}
      <RegionalNavbar 
        currentRegion="north"
        onNavigate={onNavigate}
        onClose={() => onNavigate('dashboard')}
      />

      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">🏔️ North India Explorer</h1>
              <p className="text-orange-100">
                Discover authentic flavors from Northern states
              </p>
            </div>
          </div>

          {/* States Navigation */}
          <div className="flex flex-wrap gap-3">
            {northStates.map((state) => (
              <motion.button
                key={state.id}
                onClick={() => handleStateChange(state.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedState === state.id
                    ? 'bg-white text-orange-600 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-2">{state.emoji}</span>
                {state.name}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Search Bar */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultsCount={filteredProducts.length}
        />

        {/* Current State Info */}
        {!searchTerm && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-4xl">
                {northStates.find(s => s.id === selectedState)?.emoji}
              </span>
              <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                  {northStates.find(s => s.id === selectedState)?.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {products.length} authentic products available
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {Array(20).fill(0).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
            layout
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-medium text-gray-600 dark:text-gray-400 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {searchTerm 
                ? `Try adjusting your search term "${searchTerm}"`
                : 'No products available for this state'
              }
            </p>
          </div>
        )}
      </div>

      {/* Floating Cart */}
      <FloatingCart 
        cart={cart} 
        onNavigateToCart={() => onNavigate('cart')} 
      />
    </div>
  );
};

NorthStatesExplorer.propTypes = {
  user: PropTypes.object.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  cart: PropTypes.array.isRequired
};

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  onAddToCart: PropTypes.func.isRequired
};

FloatingCart.propTypes = {
  cart: PropTypes.array.isRequired,
  onNavigateToCart: PropTypes.func.isRequired
};

SearchBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  resultsCount: PropTypes.number.isRequired
};

export default NorthStatesExplorer;