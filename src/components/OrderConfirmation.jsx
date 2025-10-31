/*
 * StreetEats - Order Confirmation Page
 * Features: Animated confirmation, order summary, live tracking, vendor rating, social sharing
 */

import React, { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

// Mock order data (would come from props/context in real app)
const mockOrder = {
  id: "SE2024-10-24-001",
  status: "confirmed",
  vendor: {
    id: 1,
    name: "Ravi's Famous Vada Pav",
    location: "Andheri West, Mumbai",
    phone: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    rating: 4.8,
    specialty: "Mumbai Street Snacks"
  },
  items: [
    { id: 1, name: "Vada Pav", quantity: 2, price: 25, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=100&h=100&fit=crop" },
    { id: 2, name: "Misal Pav", quantity: 1, price: 45, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=100&h=100&fit=crop" },
    { id: 3, name: "Cutting Chai", quantity: 3, price: 10, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=100&h=100&fit=crop" }
  ],
  delivery: {
    address: "123, Marine Drive, Mumbai - 400001",
    estimatedTime: "20-25 minutes",
    fee: 15,
    coordinates: { lat: 18.9441, lng: 72.8262 }
  },
  payment: {
    method: "UPI",
    transactionId: "UPI20241024123456",
    subtotal: 125,
    deliveryFee: 15,
    taxes: 8,
    discount: 20,
    total: 128
  },
  placedAt: new Date().toISOString(),
  estimatedDelivery: new Date(Date.now() + 25 * 60 * 1000).toISOString()
};

// Confetti Animation Component
const ConfettiAnimation = () => {
  const confettiColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            left: `${Math.random() * 100}%`,
          }}
          initial={{
            y: -100,
            opacity: 1,
            rotate: 0,
          }}
          animate={{
            y: window.innerHeight + 100,
            opacity: 0,
            rotate: 360,
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

// Order Item Component
const OrderItem = ({ item, index }) => {
  return (
    <motion.div
      className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + index * 0.1 }}
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 rounded-lg object-cover"
      />
      <div className="flex-1">
        <h4 className="font-semibold text-gray-800 dark:text-white">{item.name}</h4>
        <p className="text-gray-600 dark:text-gray-400 text-sm">Quantity: {item.quantity}</p>
      </div>
      <div className="text-right">
        <p className="font-semibold text-gray-800 dark:text-white">₹{item.price}</p>
        <p className="text-xs text-gray-500">₹{item.price * item.quantity} total</p>
      </div>
    </motion.div>
  );
};

// Live Tracking Modal Component
const LiveTrackingModal = ({ isOpen, onClose, order }) => {
  const [trackingStage, setTrackingStage] = useState(1);
  
  const trackingStages = [
    { id: 1, title: "Order Confirmed", description: "Your order has been received", icon: "✅", completed: true },
    { id: 2, title: "Preparing Food", description: "Chef is preparing your delicious meal", icon: "👨‍🍳", completed: true },
    { id: 3, title: "Out for Delivery", description: "Your order is on the way", icon: "🛵", completed: false },
    { id: 4, title: "Delivered", description: "Enjoy your meal!", icon: "🎉", completed: false }
  ];

  useEffect(() => {
    if (isOpen) {
      const interval = setInterval(() => {
        setTrackingStage(prev => prev < 4 ? prev + 1 : prev);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Live Tracking</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-xl"
            >
              ✕
            </button>
          </div>

          {/* Order Info */}
          <div className="mb-6 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
            <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
            <p className="font-semibold text-gray-800 dark:text-white">{order.id}</p>
            <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">
              Estimated delivery: {order.delivery.estimatedTime}
            </p>
          </div>

          {/* Tracking Timeline */}
          <div className="space-y-4">
            {trackingStages.map((stage, index) => (
              <motion.div
                key={stage.id}
                className={`flex items-center space-x-4 p-3 rounded-xl transition-all ${
                  stage.id <= trackingStage
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700'
                    : 'bg-gray-50 dark:bg-gray-700'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`text-2xl ${stage.id <= trackingStage ? 'animate-bounce' : ''}`}>
                  {stage.icon}
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${
                    stage.id <= trackingStage 
                      ? 'text-green-800 dark:text-green-300' 
                      : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {stage.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stage.description}</p>
                </div>
                {stage.id <= trackingStage && (
                  <motion.div
                    className="text-green-500 text-xl"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    ✓
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Delivery Map Placeholder */}
          <div className="mt-6 h-40 bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🗺️</div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Live delivery map</p>
              <p className="text-xs text-gray-500">Real-time GPS tracking coming soon</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Rating Modal Component
const RatingModal = ({ isOpen, onClose, vendor }) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submitRating = () => {
    if (rating > 0) {
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setRating(0);
        setReview('');
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {!submitted ? (
            <>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Rate Your Experience</h3>
                <p className="text-gray-600 dark:text-gray-400">How was your order from {vendor.name}?</p>
              </div>

              {/* Star Rating */}
              <div className="flex justify-center space-x-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`text-4xl transition-all ${
                      star <= rating ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    ⭐
                  </motion.button>
                ))}
              </div>

              {/* Review Text */}
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Share your experience (optional)"
                className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl resize-none h-24 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:border-orange-500 focus:outline-none"
              />

              {/* Submit Button */}
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={onClose}
                  className="flex-1 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Skip
                </button>
                <motion.button
                  onClick={submitRating}
                  disabled={rating === 0}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                    rating > 0
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
                  }`}
                  whileHover={rating > 0 ? { scale: 1.02 } : {}}
                  whileTap={rating > 0 ? { scale: 0.98 } : {}}
                >
                  Submit Rating
                </motion.button>
              </div>
            </>
          ) : (
            <motion.div
              className="text-center py-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Thank You!</h3>
              <p className="text-gray-600 dark:text-gray-400">Your rating helps us improve our service</p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Normalize incoming order data so downstream UI never crashes on
// missing backend fields (e.g., COD flow without vendor images).
const normalizeOrder = (incomingOrder) => {
  if (!incomingOrder) {
    return mockOrder;
  }

  const fallbackItems = Array.isArray(mockOrder.items) ? mockOrder.items : [];
  const incomingItems = Array.isArray(incomingOrder.items) ? incomingOrder.items : [];

  const items = incomingItems.length > 0
    ? incomingItems.map((item, index) => {
        const fallback = fallbackItems[index % (fallbackItems.length || 1)] || {};
        const resolvedImage = item.image
          || item.imageUrl
          || item.itemImage
          || fallback.image
          || fallback.imageUrl
          || mockOrder.vendor.image;
        return {
          ...fallback,
          ...item,
          id: item.id || item._id || fallback.id || `${incomingOrder.id || 'order'}-item-${index}`,
          image: resolvedImage,
        };
      })
    : fallbackItems;

  const firstItem = items[0] || {};
  const rawVendor = incomingOrder.vendor || {};
  const vendor = {
    ...mockOrder.vendor,
    ...rawVendor,
    name: rawVendor.name || rawVendor.vendorName || firstItem.vendorName || firstItem.vendor || mockOrder.vendor.name,
    image: rawVendor.image || rawVendor.imageUrl || firstItem.vendorImage || firstItem.image || mockOrder.vendor.image,
    location: rawVendor.location || incomingOrder.vendorLocation || mockOrder.vendor.location,
    phone: rawVendor.phone || incomingOrder.vendorPhone || mockOrder.vendor.phone,
    rating: rawVendor.rating || incomingOrder.vendorRating || mockOrder.vendor.rating,
    specialty:
      rawVendor.specialty
      || incomingOrder.vendorSpecialty
      || firstItem.vendorSpecialty
      || (firstItem.name ? `${firstItem.name} & more` : mockOrder.vendor.specialty),
  };

  const rawPayment = incomingOrder.payment || {};
  const rawDelivery = incomingOrder.delivery || {};
  const deliveryAddress = typeof rawDelivery.address === 'string'
    ? rawDelivery.address
    : rawDelivery.address?.address || rawDelivery.address?.name || mockOrder.delivery.address;
  const delivery = {
    ...mockOrder.delivery,
    ...rawDelivery,
    address: deliveryAddress || mockOrder.delivery.address,
    estimatedTime: rawDelivery.estimatedTime || rawDelivery.time || mockOrder.delivery.estimatedTime,
    fee: rawDelivery.fee ?? rawDelivery.deliveryFee ?? rawPayment.deliveryFee ?? mockOrder.delivery.fee,
  };

  const subtotal = rawPayment.subtotal ?? items.reduce((sum, item) => {
    const itemPrice = Number(item.price) || 0;
    const itemQty = Number(item.quantity) || 0;
    return sum + itemPrice * itemQty;
  }, 0);
  const discountValue = typeof rawPayment.discount === 'number'
    ? rawPayment.discount
    : rawPayment.discount?.amount || (incomingOrder.discountApplied ? subtotal : 0);
  const deliveryFee = rawPayment.deliveryFee ?? delivery.fee ?? mockOrder.payment.deliveryFee;
  const computedTaxes = Math.round(Math.max(0, subtotal - discountValue) * 0.12);
  const taxes = rawPayment.taxes ?? rawPayment.tax ?? computedTaxes;
  const safeTaxes = Number.isFinite(taxes) ? taxes : mockOrder.payment.taxes;
  const total = rawPayment.total ?? Math.max(0, subtotal - discountValue + deliveryFee + safeTaxes);
  const paymentMethod = typeof rawPayment.method === 'string'
    ? rawPayment.method
    : rawPayment.method?.name || rawPayment.method?.id || mockOrder.payment.method;

  const payment = {
    ...mockOrder.payment,
    ...rawPayment,
    method: paymentMethod,
    discount: discountValue,
    deliveryFee,
    subtotal,
    taxes: safeTaxes,
    total,
  };

  return {
    ...mockOrder,
    ...incomingOrder,
    id: incomingOrder.id || incomingOrder._id || mockOrder.id,
    placedAt: incomingOrder.placedAt || incomingOrder.timestamp || incomingOrder.createdAt || mockOrder.placedAt,
    items,
    vendor,
    delivery,
    payment,
  };
};

// Social Share Modal Component
const SocialShareModal = ({ isOpen, onClose, order }) => {
  const resolvedOrder = normalizeOrder(order);
  const shareText = `Just ordered delicious ${resolvedOrder.vendor.specialty} from ${resolvedOrder.vendor.name} on StreetEats! 🍛✨ #StreetFood #IndianCuisine`;
  const shareUrl = `https://streeteats.app/order/${resolvedOrder.id}`;

  const socialPlatforms = [
    { name: 'WhatsApp', icon: '💬', color: 'bg-green-500', url: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}` },
    { name: 'Instagram', icon: '📸', color: 'bg-pink-500', url: '#' },
    { name: 'Twitter', icon: '🐦', color: 'bg-blue-500', url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}` },
    { name: 'Facebook', icon: '📘', color: 'bg-blue-600', url: `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` }
  ];

  const handleShare = (platform) => {
    if (platform.url !== '#') {
      window.open(platform.url, '_blank');
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Share Your Order</h3>
            <p className="text-gray-600 dark:text-gray-400">Tell your friends about this amazing food!</p>
          </div>

          {/* Social Platform Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {socialPlatforms.map((platform, index) => (
              <motion.button
                key={platform.name}
                onClick={() => handleShare(platform)}
                className={`${platform.color} text-white p-4 rounded-xl flex flex-col items-center space-y-2 hover:opacity-90 transition-opacity`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-2xl">{platform.icon}</span>
                <span className="text-sm font-semibold">{platform.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Copy Link */}
          <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white text-sm"
              />
              <motion.button
                onClick={() => {
                  navigator.clipboard.writeText(shareUrl);
                  // Show toast notification
                }}
                className="px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Copy
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Main Order Confirmation Component
const OrderConfirmation = ({ order = mockOrder, onBackToHome }) => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [showTracking, setShowTracking] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const resolvedOrder = useMemo(() => normalizeOrder(order), [order]);

  useEffect(() => {
    // Hide confetti after animation
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/5 dark:to-emerald-900/5">
      
      {/* Confetti Animation */}
      {showConfetti && <ConfettiAnimation />}

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        
        {/* Success Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="text-8xl mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            🎉
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Your order is confirmed!
          </motion.h1>
          <motion.p
            className="text-xl text-gray-600 dark:text-gray-400 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Thank you for choosing StreetEats. Your delicious meal is being prepared!
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Order Details Card */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Order Summary</h2>
                <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                  ✓ Confirmed
                </span>
              </div>

              {/* Order ID & Time */}
              <div className="grid md:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Order ID</p>
                  <p className="font-semibold text-gray-800 dark:text-white">{resolvedOrder.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Placed on</p>
                  <p className="font-semibold text-gray-800 dark:text-white">{formatDate(resolvedOrder.placedAt)}</p>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-3">
                {resolvedOrder.items.map((item, index) => (
                  <OrderItem key={item.id} item={item} index={index} />
                ))}
              </div>
            </motion.div>

            {/* Vendor Details Card */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Vendor Details</h3>
              <div className="flex items-center space-x-4">
                <img
                  src={resolvedOrder.vendor.image}
                  alt={resolvedOrder.vendor.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 dark:text-white">{resolvedOrder.vendor.name}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{resolvedOrder.vendor.location}</p>
                  <p className="text-orange-600 dark:text-orange-400 text-sm">{resolvedOrder.vendor.specialty}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-semibold text-gray-800 dark:text-white">{resolvedOrder.vendor.rating}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{resolvedOrder.vendor.phone}</p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Delivery Info */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Delivery Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Delivering to</p>
                  <p className="font-medium text-gray-800 dark:text-white">{resolvedOrder.delivery.address}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Estimated time</p>
                  <p className="font-semibold text-green-600 dark:text-green-400">{resolvedOrder.delivery.estimatedTime}</p>
                </div>
              </div>
            </motion.div>

            {/* Payment Summary */}
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Payment Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="text-gray-800 dark:text-white">₹{resolvedOrder.payment.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Delivery fee</span>
                  <span className="text-gray-800 dark:text-white">₹{resolvedOrder.payment.deliveryFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Taxes</span>
                  <span className="text-gray-800 dark:text-white">₹{resolvedOrder.payment.taxes}</span>
                </div>
                {resolvedOrder.payment.discount > 0 && (
                  <div className="flex justify-between text-green-600 dark:text-green-400">
                    <span>Discount</span>
                    <span>-₹{resolvedOrder.payment.discount}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 dark:border-gray-600 pt-2 mt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span className="text-gray-800 dark:text-white">Total</span>
                    <span className="text-gray-800 dark:text-white">₹{resolvedOrder.payment.total}</span>
                  </div>
                </div>
                <div className="text-center mt-3">
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-3 py-1 rounded-full text-xs font-semibold">
                    Paid via {resolvedOrder.payment.method}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.button
                onClick={() => setShowTracking(true)}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>🛵</span>
                <span>Track Delivery</span>
              </motion.button>

              <motion.button
                onClick={() => setShowRating(true)}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>⭐</span>
                <span>Rate Vendor</span>
              </motion.button>

              <motion.button
                onClick={() => setShowShare(true)}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>📱</span>
                <span>Share on Social</span>
              </motion.button>

              <motion.button
                onClick={onBackToHome}
                className="w-full border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-4 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>🏠</span>
                <span>Back to Home</span>
              </motion.button>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Modals */}
      <LiveTrackingModal 
        isOpen={showTracking} 
        onClose={() => setShowTracking(false)} 
        order={resolvedOrder} 
      />
      <RatingModal 
        isOpen={showRating} 
        onClose={() => setShowRating(false)} 
        vendor={resolvedOrder.vendor} 
      />
      <SocialShareModal 
        isOpen={showShare} 
        onClose={() => setShowShare(false)} 
        order={resolvedOrder} 
      />
    </div>
  );
};

OrderConfirmation.propTypes = {
  order: PropTypes.object,
  onBackToHome: PropTypes.func.isRequired
};

OrderItem.propTypes = {
  item: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired
};

LiveTrackingModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  order: PropTypes.object.isRequired
};

RatingModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  vendor: PropTypes.object.isRequired
};

SocialShareModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  order: PropTypes.object.isRequired
};

export default OrderConfirmation;