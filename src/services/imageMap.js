/**
 * Food Image Mapping Service
 * Provides intelligent image mapping for food items with fallback support
 */

// High-quality Unsplash food images mapped to specific dishes
const FOOD_IMAGE_MAP = {
  // Street Food
  'vada pav': 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&h=300&fit=crop&q=80',
  'classic vada pav': 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&h=300&fit=crop&q=80',
  'cheese vada pav': 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&h=300&fit=crop&q=80',
  'chole bhature': '/assets/images/food/street-food/chole-bhature-authentic.jpg', // Updated with authentic image
  'aloo tikki': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80',
  'bhel puri': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80',
  'misal pav': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop&q=80',
  'pyaaz kachori': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80',
  
  // Main Course - North Indian
  'butter chicken': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&q=80',
  'dal baati churma': 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop&q=80',
  'amritsari kulcha': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&q=80',
  'kulcha': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&q=80',
  
  // Thali & Complete Meals
  'gujarati thali': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80',
  'thali': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80',
  
  // South Indian
  'masala dosa': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop&q=80',
  'dosa': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop&q=80',
  'hyderabadi biryani': 'https://images.unsplash.com/photo-1563379091591-61811037775a?w=400&h=300&fit=crop&q=80',
  'biryani': 'https://images.unsplash.com/photo-1563379091591-61811037775a?w=400&h=300&fit=crop&q=80',
  'chettinad chicken': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'sambar rice': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'haleem': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'appam': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop&q=80',
  
  // Fish & Seafood
  'fish curry': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'fish curry rice': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'fish moilee': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'masor tenga': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  
  // Snacks & Light Bites
  'dhokla': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80',
  'bun maska': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80',
  
  // Traditional & Regional
  'dalma': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop&q=80',
  'litti chokha': 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop&q=80',
  
  // Beverages
  'cutting chai': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80',
  'chai': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80',
  'tea': 'https://images.unsplash.com/photo-1594631661960-53093e153a35?w=400&h=300&fit=crop&q=80',
  'assam tea': 'https://images.unsplash.com/photo-1594631661960-53093e153a35?w=400&h=300&fit=crop&q=80',
  'filter coffee': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80',
  'sattu drink': 'https://images.unsplash.com/photo-1594631661960-53093e153a35?w=400&h=300&fit=crop&q=80',
  
  // Desserts
  'rasgulla': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&q=80',
  'chhena poda': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&q=80',
  'bebinca': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&q=80'
};

// Category-based fallback images
const CATEGORY_FALLBACKS = {
  'street-food': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80',
  'main-course': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'snacks': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop&q=80',
  'beverages': 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80',
  'desserts': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop&q=80',
  'thali': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80',
  'rice': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'bread': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&q=80',
  'curry': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80',
  'default': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80'
};

// Food category keywords for intelligent categorization
const FOOD_CATEGORIES = {
  'street-food': ['vada', 'pav', 'chaat', 'tikki', 'bhel', 'puri', 'kachori', 'misal'],
  'main-course': ['chicken', 'curry', 'biryani', 'dal', 'sabzi', 'paneer', 'mutton', 'fish'],
  'snacks': ['dhokla', 'samosa', 'pakoda', 'bhajiya', 'chivda', 'mixture'],
  'beverages': ['chai', 'tea', 'coffee', 'lassi', 'drink', 'juice', 'water'],
  'desserts': ['rasgulla', 'gulab', 'jamun', 'halwa', 'kheer', 'laddu', 'barfi', 'kulfi', 'bebinca', 'poda'],
  'thali': ['thali', 'combo', 'meal'],
  'rice': ['rice', 'biryani', 'pulao', 'sambar rice'],
  'bread': ['roti', 'naan', 'kulcha', 'paratha', 'chapati', 'bhature', 'appam', 'dosa'],
  'curry': ['curry', 'gravy', 'masala', 'dal', 'sabzi']
};

// Regional food mappings for navbar sections
const REGIONAL_FOODS = {
  north: [
    'butter chicken', 'dal baati churma', 'amritsari kulcha', 'kulcha', 
    'chole bhature', 'aloo tikki', 'litti chokha'
  ],
  south: [
    'masala dosa', 'dosa', 'hyderabadi biryani', 'biryani', 'chettinad chicken',
    'sambar rice', 'haleem', 'appam', 'fish curry', 'fish moilee'
  ],
  west: [
    'vada pav', 'classic vada pav', 'cheese vada pav', 'bhel puri', 'misal pav',
    'dhokla', 'gujarati thali', 'thali'
  ],
  east: [
    'fish curry rice', 'masor tenga', 'rasgulla', 'chhena poda', 'dalma'
  ]
};

/**
 * Get the most appropriate image for a food item
 * @param {string} foodName - Name of the food item
 * @param {string} vendorImage - Fallback vendor image
 * @returns {string} - Image URL
 */
export const getFoodImage = (foodName, vendorImage = null) => {
  if (!foodName) return vendorImage || CATEGORY_FALLBACKS.default;
  
  const normalizedName = foodName.toLowerCase().trim();
  
  // First, try exact match
  if (FOOD_IMAGE_MAP[normalizedName]) {
    return FOOD_IMAGE_MAP[normalizedName];
  }
  
  // Try partial match for compound names
  for (const [key, imageUrl] of Object.entries(FOOD_IMAGE_MAP)) {
    if (normalizedName.includes(key) || key.includes(normalizedName)) {
      return imageUrl;
    }
  }
  
  // Determine category and use fallback
  const category = determineFoodCategory(normalizedName);
  return CATEGORY_FALLBACKS[category] || vendorImage || CATEGORY_FALLBACKS.default;
};

/**
 * Determine the category of a food item based on keywords
 * @param {string} foodName - Normalized food name
 * @returns {string} - Category name
 */
const determineFoodCategory = (foodName) => {
  for (const [category, keywords] of Object.entries(FOOD_CATEGORIES)) {
    if (keywords.some(keyword => foodName.includes(keyword))) {
      return category;
    }
  }
  return 'default';
};

/**
 * Get vendor image with intelligent fallback
 * @param {Object} vendor - Vendor object
 * @returns {string} - Image URL
 */
export const getVendorImage = (vendor) => {
  if (vendor.image) return vendor.image;
  
  // Use the first food item's image as vendor image
  if (vendor.foods && vendor.foods.length > 0) {
    return getFoodImage(vendor.foods[0].name);
  }
  
  // Regional fallback based on vendor location
  if (vendor.region) {
    const regionalFallbacks = {
      'north': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&q=80',
      'south': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop&q=80',
      'west': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80',
      'east': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80'
    };
    return regionalFallbacks[vendor.region] || CATEGORY_FALLBACKS.default;
  }
  
  return CATEGORY_FALLBACKS.default;
};

/**
 * Preload images for better performance
 * @param {Array} imageUrls - Array of image URLs to preload
 */
export const preloadImages = (imageUrls) => {
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
};

/**
 * Get all unique images used in the app for preloading
 * @returns {Array} - Array of unique image URLs
 */
export const getAllFoodImages = () => {
  const allImages = [
    ...Object.values(FOOD_IMAGE_MAP),
    ...Object.values(CATEGORY_FALLBACKS)
  ];
  return [...new Set(allImages)];
};

/**
 * Get foods by region for navbar sections
 * @param {string} region - Region name (north, south, west, east)
 * @returns {Array} - Array of food names for the region
 */
export const getFoodsByRegion = (region) => {
  return REGIONAL_FOODS[region] || [];
};

/**
 * Get regional vendor image based on region
 * @param {string} region - Region name
 * @returns {string} - Regional fallback image URL
 */
export const getRegionalImage = (region) => {
  const regionalFallbacks = {
    'north': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&q=80',
    'south': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop&q=80',
    'west': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop&q=80',
    'east': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80'
  };
  return regionalFallbacks[region] || CATEGORY_FALLBACKS.default;
};

export default {
  getFoodImage,
  getVendorImage,
  preloadImages,
  getAllFoodImages,
  getFoodsByRegion,
  getRegionalImage,
  FOOD_IMAGE_MAP,
  CATEGORY_FALLBACKS
};