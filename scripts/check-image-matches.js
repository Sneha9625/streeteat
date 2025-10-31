#!/usr/bin/env node

/**
 * Image Mapping Analysis Script
 * Analyzes food dishes in the app and reports image mapping statistics
 */

const fs = require('fs');
const path = require('path');

// Import food image utilities (simulated since we can't import ES modules in Node directly)
// In a real scenario, this would use a build tool or dynamic imports

// Mock data for analysis - these would be extracted from the actual app
const FOOD_IMAGE_MAPPINGS = {
  // Street Food
  'vada pav': '/assets/images/food/street-food/vada-pav.jpg',
  'classic vada pav': '/assets/images/food/street-food/vada-pav.jpg',
  'cheese vada pav': '/assets/images/food/street-food/cheese-vada-pav.jpg',
  'chole bhature': '/assets/images/food/street-food/chole-bhature-authentic.jpg',
  'aloo tikki': '/assets/images/food/street-food/aloo-tikki.jpg',
  'bhel puri': '/assets/images/food/street-food/bhel-puri.jpg',
  'misal pav': '/assets/images/food/street-food/misal-pav.jpg',
  'pyaaz kachori': '/assets/images/food/street-food/pyaaz-kachori.jpg',
  
  // Main Course
  'butter chicken': '/assets/images/food/main-course/butter-chicken.jpg',
  'dal baati churma': '/assets/images/food/main-course/dal-baati-churma.jpg',
  'amritsari kulcha': '/assets/images/food/main-course/amritsari-kulcha.jpg',
  'gujarati thali': '/assets/images/food/main-course/gujarati-thali.jpg',
  'masala dosa': '/assets/images/food/main-course/masala-dosa.jpg',
  'hyderabadi biryani': '/assets/images/food/main-course/hyderabadi-biryani.jpg',
  'chettinad chicken': '/assets/images/food/main-course/chettinad-chicken.jpg',
  'sambar rice': '/assets/images/food/main-course/sambar-rice.jpg',
  'haleem': '/assets/images/food/main-course/haleem.jpg',
  'fish curry': '/assets/images/food/main-course/fish-curry.jpg',
  'fish curry rice': '/assets/images/food/main-course/fish-curry-rice.jpg',
  'fish moilee': '/assets/images/food/main-course/fish-moilee.jpg',
  'masor tenga': '/assets/images/food/main-course/masor-tenga.jpg',
  'dalma': '/assets/images/food/main-course/dalma.jpg',
  'litti chokha': '/assets/images/food/main-course/litti-chokha.jpg',
  'appam': '/assets/images/food/main-course/appam.jpg',
  
  // Snacks
  'dhokla': '/assets/images/food/snacks/dhokla.jpg',
  'bun maska': '/assets/images/food/snacks/bun-maska.jpg',
  
  // Beverages
  'cutting chai': '/assets/images/food/beverages/cutting-chai.jpg',
  'filter coffee': '/assets/images/food/beverages/filter-coffee.jpg',
  'assam tea': '/assets/images/food/beverages/assam-tea.jpg',
  'sattu drink': '/assets/images/food/beverages/sattu-drink.jpg',
  
  // Desserts
  'rasgulla': '/assets/images/food/desserts/rasgulla.jpg',
  'chhena poda': '/assets/images/food/desserts/chhena-poda.jpg',
  'bebinca': '/assets/images/food/desserts/bebinca.jpg'
};

// Extract all food dishes from Dashboard component
const ALL_DISHES_IN_APP = [
  // From vendor data in Dashboard.jsx
  'Classic Vada Pav', 'Cheese Vada Pav',
  'Chole Bhature', 'Aloo Tikki',
  'Amritsari Kulcha', 'Butter Chicken',
  'Dal Baati Churma', 'Pyaaz Kachori',
  'Gujarati Thali', 'Dhokla',
  'Misal Pav', 'Bhel Puri',
  'Fish Curry Rice', 'Bebinca',
  'Cutting Chai', 'Bun Maska',
  'Fish Curry', 'Rasgulla',
  'Dalma', 'Chhena Poda',
  'Assam Tea', 'Masor Tenga',
  'Litti Chokha', 'Sattu Drink',
  'Masala Dosa', 'Filter Coffee',
  'Hyderabadi Biryani', 'Haleem',
  'Chettinad Chicken', 'Sambar Rice',
  'Fish Moilee', 'Appam'
];

function normalizeFoodName(name) {
  if (!name || typeof name !== 'string') return '';
  
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\b(special|combo|deluxe|premium|classic|traditional|authentic)\b/g, '')
    .trim();
}

function hasExactMapping(dishName) {
  if (!dishName || typeof dishName !== 'string') return false;
  const normalizedName = normalizeFoodName(dishName);
  return FOOD_IMAGE_MAPPINGS.hasOwnProperty(normalizedName) ||
         Object.keys(FOOD_IMAGE_MAPPINGS).some(key => key.toLowerCase() === normalizedName);
}

function levenshteinDistance(str1, str2) {
  const matrix = Array(str2.length + 1).fill().map(() => Array(str1.length + 1).fill(0));
  
  for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
  for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;
  
  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1,
        matrix[j - 1][i] + 1,
        matrix[j - 1][i - 1] + cost
      );
    }
  }
  
  return matrix[str2.length][str1.length];
}

function calculateSimilarity(str1, str2) {
  const maxLength = Math.max(str1.length, str2.length);
  if (maxLength === 0) return 1.0;
  
  const distance = levenshteinDistance(str1, str2);
  return 1 - (distance / maxLength);
}

function findFuzzyMatch(foodName, threshold = 0.7) {
  let bestMatch = null;
  let bestScore = 0;
  
  for (const [mappedName, imagePath] of Object.entries(FOOD_IMAGE_MAPPINGS)) {
    const normalizedMapped = normalizeFoodName(mappedName);
    
    if (foodName.includes(normalizedMapped) || normalizedMapped.includes(foodName)) {
      const substringSimilarity = Math.min(foodName.length, normalizedMapped.length) / 
                                 Math.max(foodName.length, normalizedMapped.length);
      if (substringSimilarity >= threshold && substringSimilarity > bestScore) {
        bestMatch = { name: mappedName, image: imagePath, similarity: substringSimilarity, type: 'substring' };
        bestScore = substringSimilarity;
      }
    }
    
    const similarity = calculateSimilarity(foodName, normalizedMapped);
    if (similarity >= threshold && similarity > bestScore) {
      bestMatch = { name: mappedName, image: imagePath, similarity, type: 'levenshtein' };
      bestScore = similarity;
    }
  }
  
  return bestMatch;
}

function analyzeImageMappings() {
  console.log('🔍 FOOD IMAGE MAPPING ANALYSIS');
  console.log('=====================================\n');
  
  const stats = {
    total: ALL_DISHES_IN_APP.length,
    exactMatches: 0,
    fuzzyMatches: 0,
    fallbacks: 0,
    unmapped: []
  };
  
  const results = {
    exact: [],
    fuzzy: [],
    fallback: []
  };
  
  console.log('📊 ANALYZING DISHES...\n');
  
  ALL_DISHES_IN_APP.forEach(dishName => {
    const normalizedName = normalizeFoodName(dishName);
    
    if (hasExactMapping(dishName)) {
      stats.exactMatches++;
      results.exact.push({
        original: dishName,
        normalized: normalizedName,
        mapping: FOOD_IMAGE_MAPPINGS[normalizedName] || 
                Object.entries(FOOD_IMAGE_MAPPINGS).find(([key]) => 
                  key.toLowerCase() === normalizedName)?.[1]
      });
    } else {
      const fuzzyMatch = findFuzzyMatch(normalizedName);
      if (fuzzyMatch) {
        stats.fuzzyMatches++;
        results.fuzzy.push({
          original: dishName,
          normalized: normalizedName,
          match: fuzzyMatch
        });
      } else {
        stats.fallbacks++;
        stats.unmapped.push(dishName);
        results.fallback.push({
          original: dishName,
          normalized: normalizedName
        });
      }
    }
  });
  
  // Calculate percentages
  const exactPercent = ((stats.exactMatches / stats.total) * 100).toFixed(1);
  const fuzzyPercent = ((stats.fuzzyMatches / stats.total) * 100).toFixed(1);
  const fallbackPercent = ((stats.fallbacks / stats.total) * 100).toFixed(1);
  
  // Summary Report
  console.log('📈 SUMMARY STATISTICS');
  console.log('=====================');
  console.log(`Total Dishes: ${stats.total}`);
  console.log(`✅ Exact Matches: ${stats.exactMatches} (${exactPercent}%)`);
  console.log(`🔧 Fuzzy Matches: ${stats.fuzzyMatches} (${fuzzyPercent}%)`);
  console.log(`⚠️  Fallbacks: ${stats.fallbacks} (${fallbackPercent}%)\n`);
  
  // Detailed Results
  if (results.exact.length > 0) {
    console.log('✅ EXACT MATCHES:');
    console.log('==================');
    results.exact.forEach(item => {
      console.log(`  "${item.original}" → ${item.mapping}`);
    });
    console.log('');
  }
  
  if (results.fuzzy.length > 0) {
    console.log('🔧 FUZZY MATCHES:');
    console.log('==================');
    results.fuzzy.forEach(item => {
      console.log(`  "${item.original}" → "${item.match.name}" (${item.match.type}, ${(item.match.similarity * 100).toFixed(1)}%)`);
    });
    console.log('');
  }
  
  if (results.fallback.length > 0) {
    console.log('⚠️  MISSING MAPPINGS (Using Fallbacks):');
    console.log('=======================================');
    results.fallback.forEach(item => {
      console.log(`  "${item.original}" (normalized: "${item.normalized}")`);
    });
    console.log('');
  }
  
  // Recommendations
  console.log('💡 RECOMMENDATIONS:');
  console.log('====================');
  
  if (parseFloat(exactPercent) < 90) {
    console.log('❌ Target: 90% exact matches not achieved!');
    console.log('   Consider adding exact mappings for:');
    results.fallback.forEach(item => {
      console.log(`   - '${item.normalized}': '/assets/images/food/category/${item.normalized.replace(/\s+/g, '-')}.jpg'`);
    });
  } else {
    console.log('✅ Target: 90% exact matches achieved!');
  }
  
  console.log('\n🎯 NEXT STEPS:');
  console.log('1. Add missing image files to /assets/images/food/ directories');
  console.log('2. Update FOOD_IMAGE_MAPPINGS in foodImages.js');
  console.log('3. Re-run this script to verify improvements');
  
  // Generate mapping suggestions
  if (results.fallback.length > 0) {
    console.log('\n📝 SUGGESTED MAPPINGS TO ADD:');
    console.log('==============================');
    console.log('// Add these to FOOD_IMAGE_MAPPINGS:');
    results.fallback.forEach(item => {
      const category = determineFoodCategory(item.normalized);
      const filename = item.normalized.replace(/\s+/g, '-');
      console.log(`'${item.normalized}': '/assets/images/food/${category}/${filename}.jpg',`);
    });
  }
  
  return {
    stats,
    results,
    exactPercent: parseFloat(exactPercent),
    success: parseFloat(exactPercent) >= 90
  };
}

function determineFoodCategory(foodName) {
  const categories = {
    'street-food': ['vada', 'pav', 'chaat', 'tikki', 'bhel', 'puri', 'kachori', 'misal'],
    'main-course': ['chicken', 'curry', 'biryani', 'dal', 'sabzi', 'paneer', 'mutton', 'fish', 'rice', 'thali'],
    'snacks': ['dhokla', 'samosa', 'pakoda', 'bun', 'toast', 'sandwich'],
    'beverages': ['chai', 'tea', 'coffee', 'lassi', 'drink', 'sattu'],
    'desserts': ['rasgulla', 'gulab', 'jamun', 'halwa', 'kheer', 'laddu', 'barfi', 'kulfi', 'bebinca', 'poda']
  };
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => foodName.includes(keyword))) {
      return category;
    }
  }
  return 'main-course';
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    analyzeImageMappings,
    ALL_DISHES_IN_APP,
    FOOD_IMAGE_MAPPINGS
  };
}

// Run analysis if called directly
if (require.main === module) {
  const result = analyzeImageMappings();
  process.exit(result.success ? 0 : 1);
}