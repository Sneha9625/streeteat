/**
 * Food Image Utility
 * Dynamically maps dish names to image paths in /public/images/
 */

/**
 * Convert dish name to image filename
 * @param {string} dishName - Name of the dish
 * @returns {string} - Formatted filename
 */
function formatDishName(dishName) {
  if (!dishName || typeof dishName !== 'string') return '';
  
  return dishName
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, '') // Remove special characters
    .replace(/\s+/g, '-')    // Replace spaces with hyphens
    .replace(/\b(special|combo|deluxe|premium|classic|traditional|authentic|famous)\b/g, '') // Remove modifiers
    .replace(/-+/g, '-')     // Replace multiple hyphens with single
    .replace(/^-|-$/g, '');  // Remove leading/trailing hyphens
}

/**
 * Get the image path for a food dish
 * @param {string} dishName - Name of the food dish
 * @param {string} vendorImage - Fallback vendor image (optional)
 * @returns {string} - Image path
 */
export function getImageForDish(dishName, vendorImage = null) {
  // Handle invalid input
  if (!dishName || typeof dishName !== 'string') {
    console.warn('[getImageForDish] Invalid dish name provided:', dishName);
    return vendorImage || '/images/default-food.jpg';
  }
  
  // Format dish name to filename
  const formattedName = formatDishName(dishName);
  
  if (!formattedName) {
    console.warn('[getImageForDish] Empty dish name after formatting:', dishName);
    return vendorImage || '/images/default-food.jpg';
  }
  
  // Return dynamic image path
  const imagePath = `/images/${formattedName}.jpg`;
  
  // Log for debugging
  console.log(`[getImageForDish] "${dishName}" → "${imagePath}"`);
  
  return imagePath;
}

/**
 * Get vendor image with intelligent fallback
 * @param {Object} vendor - Vendor object
 * @returns {string} - Image URL
 */
export function getVendorImage(vendor) {
  if (vendor?.image) {
    return vendor.image;
  }
  
  // Use the first food item's image as vendor image
  if (vendor?.foods && vendor.foods.length > 0) {
    return getImageForDish(vendor.foods[0].name);
  }
  
  return '/images/default-vendor.jpg';
}

/**
 * Check if an image exists (client-side check)
 * @param {string} imagePath - Path to the image
 * @returns {Promise<boolean>} - True if image exists
 */
export function checkImageExists(imagePath) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = imagePath;
  });
}

/**
 * Get image with fallback check
 * @param {string} dishName - Name of the dish
 * @param {string} vendorImage - Fallback vendor image
 * @returns {Promise<string>} - Image path (with fallback if needed)
 */
export async function getImageWithFallback(dishName, vendorImage = null) {
  const primaryImage = getImageForDish(dishName, vendorImage);
  
  // Check if primary image exists
  const exists = await checkImageExists(primaryImage);
  
  if (exists) {
    return primaryImage;
  }
  
  // Try vendor image fallback
  if (vendorImage && await checkImageExists(vendorImage)) {
    console.warn(`[getImageForDish] Primary image not found for "${dishName}", using vendor image`);
    return vendorImage;
  }
  
  // Final fallback
  console.warn(`[getImageForDish] No image found for "${dishName}", using default`);
  return '/images/default-food.jpg';
}

/**
 * Preload images for better performance
 * @param {Array<string>} imageUrls - Array of image URLs to preload
 */
export function preloadImages(imageUrls) {
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
}

// Export default
export default getImageForDish;