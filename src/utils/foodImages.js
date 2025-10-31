/**
 * Advanced Food Image Management System
 * Features: Normalization, Levenshtein fuzzy matching, category fallbacks, and comprehensive logging
 */

// Comprehensive food image mappings organized by category
const FOOD_IMAGE_MAPPINGS = {
  // Street Food
  'vada pav': '/assets/images/food/street-food/vada-pav.jpg',
  'classic vada pav': '/assets/images/food/street-food/vada-pav.jpg',
  'cheese vada pav': '/assets/images/food/street-food/cheese-vada-pav.jpg',
  'chole bhature': 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop&crop=center&auto=format&q=80', // High-quality Chole Bhature image
  'aloo tikki': '/assets/images/food/street-food/aloo-tikki.jpg',
  'bhel puri': '/assets/images/food/street-food/bhel-puri.jpg',
  'misal pav': '/assets/images/food/street-food/misal-pav.jpg',
  'pyaaz kachori': '/assets/images/food/street-food/pyaaz-kachori.jpg',
  'dahi bhalla': '/assets/images/food/street-food/dahi-bhalla.jpg',
  'pani puri': '/assets/images/food/street-food/pani-puri.jpg',
  'samosa': '/assets/images/food/street-food/samosa.jpg',
  'pakoda': '/assets/images/food/street-food/pakoda.jpg',
  
  // Main Course - North Indian
  'butter chicken': '/assets/images/food/main-course/butter-chicken.jpg',
  'dal baati churma': '/assets/images/food/main-course/dal-baati-churma.jpg',
  'amritsari kulcha': '/assets/images/food/main-course/amritsari-kulcha.jpg',
  'kulcha': '/assets/images/food/main-course/kulcha.jpg',
  'dal makhani': '/assets/images/food/main-course/dal-makhani.jpg',
  'paneer makhani': '/assets/images/food/main-course/paneer-makhani.jpg',
  'chicken tikka masala': '/assets/images/food/main-course/chicken-tikka-masala.jpg',
  'rajma': '/assets/images/food/main-course/rajma.jpg',
  'kadhi chawal': '/assets/images/food/main-course/kadhi-chawal.jpg',
  
  // Thali & Complete Meals
  'gujarati thali': '/assets/images/food/main-course/gujarati-thali.jpg',
  'punjabi thali': '/assets/images/food/main-course/punjabi-thali.jpg',
  'rajasthani thali': '/assets/images/food/main-course/rajasthani-thali.jpg',
  'thali': '/assets/images/food/main-course/thali-mixed.jpg',
  
  // South Indian
  'masala dosa': '/assets/images/food/main-course/masala-dosa.jpg',
  'plain dosa': '/assets/images/food/main-course/plain-dosa.jpg',
  'dosa': '/assets/images/food/main-course/dosa.jpg',
  'rava dosa': '/assets/images/food/main-course/rava-dosa.jpg',
  'uttapam': '/assets/images/food/main-course/uttapam.jpg',
  'idli sambar': '/assets/images/food/main-course/idli-sambar.jpg',
  'vada sambar': '/assets/images/food/main-course/vada-sambar.jpg',
  'hyderabadi biryani': '/assets/images/food/main-course/hyderabadi-biryani.jpg',
  'chicken biryani': '/assets/images/food/main-course/chicken-biryani.jpg',
  'mutton biryani': '/assets/images/food/main-course/mutton-biryani.jpg',
  'biryani': '/assets/images/food/main-course/biryani.jpg',
  'chettinad chicken': '/assets/images/food/main-course/chettinad-chicken.jpg',
  'sambar rice': '/assets/images/food/main-course/sambar-rice.jpg',
  'rasam rice': '/assets/images/food/main-course/rasam-rice.jpg',
  'haleem': '/assets/images/food/main-course/haleem.jpg',
  'appam': '/assets/images/food/main-course/appam.jpg',
  'puttu': '/assets/images/food/main-course/puttu.jpg',
  
  // Fish & Seafood
  'fish curry': '/assets/images/food/main-course/fish-curry.jpg',
  'fish curry rice': '/assets/images/food/main-course/fish-curry-rice.jpg',
  'fish moilee': '/assets/images/food/main-course/fish-moilee.jpg',
  'meen curry': '/assets/images/food/main-course/meen-curry.jpg',
  'prawn curry': '/assets/images/food/main-course/prawn-curry.jpg',
  'masor tenga': '/assets/images/food/main-course/masor-tenga.jpg',
  'fish fry': '/assets/images/food/main-course/fish-fry.jpg',
  
  // Snacks & Light Bites
  'dhokla': '/assets/images/food/snacks/dhokla.jpg',
  'khaman dhokla': '/assets/images/food/snacks/khaman-dhokla.jpg',
  'bun maska': '/assets/images/food/snacks/bun-maska.jpg',
  'dabeli': '/assets/images/food/snacks/dabeli.jpg',
  'sandwich': '/assets/images/food/snacks/sandwich.jpg',
  'grilled sandwich': '/assets/images/food/snacks/grilled-sandwich.jpg',
  'toast': '/assets/images/food/snacks/toast.jpg',
  'kachori': '/assets/images/food/snacks/kachori.jpg',
  'mathri': '/assets/images/food/snacks/mathri.jpg',
  
  // Traditional & Regional
  'dalma': '/assets/images/food/main-course/dalma.jpg',
  'litti chokha': '/assets/images/food/main-course/litti-chokha.jpg',
  'thukpa': '/assets/images/food/main-course/thukpa.jpg',
  'momos': '/assets/images/food/snacks/momos.jpg',
  'gundruk': '/assets/images/food/main-course/gundruk.jpg',
  'sel roti': '/assets/images/food/snacks/sel-roti.jpg',
  
  // Beverages
  'cutting chai': '/assets/images/food/beverages/cutting-chai.jpg',
  'masala chai': '/assets/images/food/beverages/masala-chai.jpg',
  'chai': '/assets/images/food/beverages/chai.jpg',
  'tea': '/assets/images/food/beverages/tea.jpg',
  'assam tea': '/assets/images/food/beverages/assam-tea.jpg',
  'darjeeling tea': '/assets/images/food/beverages/darjeeling-tea.jpg',
  'filter coffee': '/assets/images/food/beverages/filter-coffee.jpg',
  'south indian coffee': '/assets/images/food/beverages/south-indian-coffee.jpg',
  'coffee': '/assets/images/food/beverages/coffee.jpg',
  'lassi': '/assets/images/food/beverages/lassi.jpg',
  'mango lassi': '/assets/images/food/beverages/mango-lassi.jpg',
  'sweet lassi': '/assets/images/food/beverages/sweet-lassi.jpg',
  'buttermilk': '/assets/images/food/beverages/buttermilk.jpg',
  'sattu drink': '/assets/images/food/beverages/sattu-drink.jpg',
  'nimbu paani': '/assets/images/food/beverages/nimbu-paani.jpg',
  'fresh lime': '/assets/images/food/beverages/fresh-lime.jpg',
  
  // Desserts
  'rasgulla': '/assets/images/food/desserts/rasgulla.jpg',
  'rasmalai': '/assets/images/food/desserts/rasmalai.jpg',
  'gulab jamun': '/assets/images/food/desserts/gulab-jamun.jpg',
  'jalebi': '/assets/images/food/desserts/jalebi.jpg',
  'chhena poda': '/assets/images/food/desserts/chhena-poda.jpg',
  'bebinca': '/assets/images/food/desserts/bebinca.jpg',
  'kulfi': '/assets/images/food/desserts/kulfi.jpg',
  'kheer': '/assets/images/food/desserts/kheer.jpg',
  'payasam': '/assets/images/food/desserts/payasam.jpg',
  'halwa': '/assets/images/food/desserts/halwa.jpg',
  'gajar halwa': '/assets/images/food/desserts/gajar-halwa.jpg',
  'sooji halwa': '/assets/images/food/desserts/sooji-halwa.jpg',
  'laddu': '/assets/images/food/desserts/laddu.jpg',
  'besan laddu': '/assets/images/food/desserts/besan-laddu.jpg',
  'motichoor laddu': '/assets/images/food/desserts/motichoor-laddu.jpg',
  'barfi': '/assets/images/food/desserts/barfi.jpg',
  'kaju katli': '/assets/images/food/desserts/kaju-katli.jpg',
  'sandesh': '/assets/images/food/desserts/sandesh.jpg'
};

// Category-based fallback images
const CATEGORY_FALLBACKS = {
  'street-food': '/assets/images/food/fallback/street-food-default.jpg',
  'main-course': '/assets/images/food/fallback/main-course-default.jpg',
  'snacks': '/assets/images/food/fallback/snacks-default.jpg',
  'beverages': '/assets/images/food/fallback/beverages-default.jpg',
  'desserts': '/assets/images/food/fallback/desserts-default.jpg',
  'thali': '/assets/images/food/fallback/thali-default.jpg',
  'rice': '/assets/images/food/fallback/rice-default.jpg',
  'bread': '/assets/images/food/fallback/bread-default.jpg',
  'curry': '/assets/images/food/fallback/curry-default.jpg',
  'seafood': '/assets/images/food/fallback/seafood-default.jpg',
  'default': '/assets/images/food/fallback/food-placeholder.jpg'
};

// Enhanced food categorization with more keywords
const FOOD_CATEGORIES = {
  'street-food': [
    'vada', 'pav', 'chaat', 'tikki', 'bhel', 'puri', 'kachori', 'misal',
    'dahi bhalla', 'pani puri', 'golgappa', 'samosa', 'pakoda', 'dabeli'
  ],
  'main-course': [
    'chicken', 'curry', 'biryani', 'dal', 'sabzi', 'paneer', 'mutton', 'fish',
    'rice', 'thali', 'meal', 'combo', 'masala', 'tandoori', 'korma', 'vindaloo'
  ],
  'snacks': [
    'dhokla', 'samosa', 'pakoda', 'bhajiya', 'chivda', 'mixture', 'mathri',
    'bun', 'toast', 'sandwich', 'cutlet', 'patties', 'rolls', 'momos'
  ],
  'beverages': [
    'chai', 'tea', 'coffee', 'lassi', 'drink', 'juice', 'water', 'nimbu',
    'buttermilk', 'sattu', 'fresh lime', 'sharbat', 'thandai'
  ],
  'desserts': [
    'rasgulla', 'gulab', 'jamun', 'halwa', 'kheer', 'laddu', 'barfi', 'kulfi',
    'bebinca', 'poda', 'jalebi', 'rasmalai', 'payasam', 'sandesh', 'kaju'
  ],
  'thali': ['thali', 'combo', 'meal', 'platter'],
  'rice': ['rice', 'biryani', 'pulao', 'sambar rice', 'rasam rice', 'jeera rice'],
  'bread': ['roti', 'naan', 'kulcha', 'paratha', 'chapati', 'bhature', 'appam', 'dosa', 'uttapam', 'puttu'],
  'curry': ['curry', 'gravy', 'masala', 'dal', 'sabzi', 'korma'],
  'seafood': ['fish', 'prawn', 'crab', 'seafood', 'meen', 'masor']
};

/**
 * Normalize food name for consistent matching
 * @param {string} name - Food name to normalize
 * @returns {string} - Normalized name
 */
function normalizeFoodName(name) {
  if (!name || typeof name !== 'string') return '';
  
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, '') // Remove special characters
    .replace(/\s+/g, ' ')    // Normalize whitespace
    .replace(/\b(special|combo|deluxe|premium|classic|traditional|authentic)\b/g, '') // Remove common modifiers
    .trim();
}

/**
 * Calculate Levenshtein distance between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Levenshtein distance
 */
function levenshteinDistance(str1, str2) {
  const matrix = Array(str2.length + 1).fill().map(() => Array(str1.length + 1).fill(0));
  
  for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
  for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;
  
  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1,     // deletion
        matrix[j - 1][i] + 1,     // insertion
        matrix[j - 1][i - 1] + cost // substitution
      );
    }
  }
  
  return matrix[str2.length][str1.length];
}

/**
 * Calculate similarity score between two strings (0-1, higher is more similar)
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Similarity score
 */
function calculateSimilarity(str1, str2) {
  const maxLength = Math.max(str1.length, str2.length);
  if (maxLength === 0) return 1.0;
  
  const distance = levenshteinDistance(str1, str2);
  return 1 - (distance / maxLength);
}

/**
 * Find best fuzzy match for a food name
 * @param {string} foodName - Normalized food name
 * @param {number} threshold - Minimum similarity threshold (default: 0.7)
 * @returns {Object|null} - Best match with similarity score
 */
function findFuzzyMatch(foodName, threshold = 0.7) {
  let bestMatch = null;
  let bestScore = 0;
  
  for (const [mappedName, imagePath] of Object.entries(FOOD_IMAGE_MAPPINGS)) {
    const normalizedMapped = normalizeFoodName(mappedName);
    
    // Check exact substring matches first (higher priority)
    if (foodName.includes(normalizedMapped) || normalizedMapped.includes(foodName)) {
      const substringSimilarity = Math.min(foodName.length, normalizedMapped.length) / 
                                 Math.max(foodName.length, normalizedMapped.length);
      if (substringSimilarity >= threshold && substringSimilarity > bestScore) {
        bestMatch = { name: mappedName, image: imagePath, similarity: substringSimilarity, type: 'substring' };
        bestScore = substringSimilarity;
      }
    }
    
    // Calculate Levenshtein similarity
    const similarity = calculateSimilarity(foodName, normalizedMapped);
    if (similarity >= threshold && similarity > bestScore) {
      bestMatch = { name: mappedName, image: imagePath, similarity, type: 'levenshtein' };
      bestScore = similarity;
    }
  }
  
  return bestMatch;
}

/**
 * Determine the category of a food item based on keywords
 * @param {string} foodName - Normalized food name
 * @returns {string} - Category name
 */
function determineFoodCategory(foodName) {
  for (const [category, keywords] of Object.entries(FOOD_CATEGORIES)) {
    if (keywords.some(keyword => foodName.includes(keyword))) {
      return category;
    }
  }
  return 'default';
}

/**
 * Get the most appropriate image for a food dish
 * @param {string} dishName - Name of the food dish
 * @param {Object} options - Configuration options
 * @param {number} options.fuzzyThreshold - Minimum similarity for fuzzy matching (0.7)
 * @param {boolean} options.enableLogging - Enable console warnings for fallbacks (true)
 * @returns {string} - Image path
 */
export function getImageForDish(dishName, options = {}) {
  const {
    fuzzyThreshold = 0.7,
    enableLogging = true
  } = options;
  
  // Handle invalid input
  if (!dishName || typeof dishName !== 'string') {
    if (enableLogging) {
      console.warn('[foodImages] Invalid dish name provided:', dishName);
    }
    return CATEGORY_FALLBACKS.default;
  }
  
  const originalName = dishName;
  const normalizedName = normalizeFoodName(dishName);
  
  if (!normalizedName) {
    if (enableLogging) {
      console.warn('[foodImages] Empty dish name after normalization:', originalName);
    }
    return CATEGORY_FALLBACKS.default;
  }
  
  // 1. Try exact match first
  if (FOOD_IMAGE_MAPPINGS[normalizedName]) {
    return FOOD_IMAGE_MAPPINGS[normalizedName];
  }
  
  // 2. Try exact match with original case
  const exactMatch = Object.keys(FOOD_IMAGE_MAPPINGS).find(key => 
    key.toLowerCase() === normalizedName
  );
  if (exactMatch) {
    return FOOD_IMAGE_MAPPINGS[exactMatch];
  }
  
  // 3. Try fuzzy matching
  const fuzzyMatch = findFuzzyMatch(normalizedName, fuzzyThreshold);
  if (fuzzyMatch) {
    if (enableLogging) {
      console.warn(
        `[foodImages] Using fuzzy match for "${originalName}":`,
        `"${fuzzyMatch.name}" (${fuzzyMatch.type}, similarity: ${fuzzyMatch.similarity.toFixed(2)})`
      );
    }
    return fuzzyMatch.image;
  }
  
  // 4. Use category-based fallback
  const category = determineFoodCategory(normalizedName);
  const fallbackImage = CATEGORY_FALLBACKS[category] || CATEGORY_FALLBACKS.default;
  
  if (enableLogging) {
    console.warn(
      `[foodImages] Using category fallback for "${originalName}":`,
      `category="${category}", image="${fallbackImage}"`
    );
  }
  
  return fallbackImage;
}

/**
 * Get all mapped food names for analysis
 * @returns {Array<string>} - Array of all mapped food names
 */
export function getAllMappedFoodNames() {
  return Object.keys(FOOD_IMAGE_MAPPINGS);
}

/**
 * Get all food categories
 * @returns {Array<string>} - Array of category names
 */
export function getAllCategories() {
  return Object.keys(FOOD_CATEGORIES);
}

/**
 * Check if a dish has an exact image mapping
 * @param {string} dishName - Name of the dish
 * @returns {boolean} - True if exact mapping exists
 */
export function hasExactMapping(dishName) {
  if (!dishName || typeof dishName !== 'string') return false;
  const normalizedName = normalizeFoodName(dishName);
  return FOOD_IMAGE_MAPPINGS.hasOwnProperty(normalizedName) ||
         Object.keys(FOOD_IMAGE_MAPPINGS).some(key => key.toLowerCase() === normalizedName);
}

/**
 * Get statistics about image mappings
 * @param {Array<string>} dishNames - Array of dish names to analyze
 * @returns {Object} - Statistics object
 */
export function getImageMappingStats(dishNames) {
  const stats = {
    total: dishNames.length,
    exactMatches: 0,
    fuzzyMatches: 0,
    fallbacks: 0,
    unmapped: []
  };
  
  dishNames.forEach(dishName => {
    if (hasExactMapping(dishName)) {
      stats.exactMatches++;
    } else {
      const normalizedName = normalizeFoodName(dishName);
      const fuzzyMatch = findFuzzyMatch(normalizedName);
      if (fuzzyMatch) {
        stats.fuzzyMatches++;
      } else {
        stats.fallbacks++;
        stats.unmapped.push(dishName);
      }
    }
  });
  
  return {
    ...stats,
    exactMatchPercent: ((stats.exactMatches / stats.total) * 100).toFixed(1),
    fuzzyMatchPercent: ((stats.fuzzyMatches / stats.total) * 100).toFixed(1),
    fallbackPercent: ((stats.fallbacks / stats.total) * 100).toFixed(1)
  };
}

// Export constants for external use
export {
  FOOD_IMAGE_MAPPINGS,
  CATEGORY_FALLBACKS,
  FOOD_CATEGORIES,
  normalizeFoodName,
  findFuzzyMatch,
  determineFoodCategory
};