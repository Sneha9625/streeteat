/*
 * StreetEats - Cart & Checkout Component
 * Features: Cart summary, discount application, delivery options, payment methods
 */

import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { FREE_FIRST_ORDER_KEY } from './PlayAndWinModal';

// Mock delivery locations (in real app, use Google Places API)
const mockDeliveryLocations = [
  { id: 1, name: "Home", address: "123 Park Street, Kolkata 700016", time: "25-30 min", distance: "2.3 km" },
  { id: 2, name: "Office", address: "456 Salt Lake, Sector V, Kolkata 700091", time: "35-40 min", distance: "8.1 km" },
  { id: 3, name: "Current Location", address: "Near Gariahat Market, Kolkata 700019", time: "15-20 min", distance: "1.2 km", isCurrent: true }
];

// Payment methods
const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
  { id: 'upi', name: 'UPI Payment', icon: '📱', description: 'PhonePe, GPay, Paytm' },
  { id: 'wallet', name: 'Digital Wallet', icon: '💰', description: 'Paytm Wallet, Amazon Pay' },
  { id: 'cod', name: 'Cash on Delivery', icon: '💵', description: 'Pay when delivered' }
];

// Quantity Control Component
const QuantityControl = ({ quantity, onIncrease, onDecrease, onRemove }) => (
  <div className="flex items-center space-x-3">
    <motion.button
      onClick={onDecrease}
      className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      −
    </motion.button>
    
    <span className="w-8 text-center font-medium text-gray-800 dark:text-white">
      {quantity}
    </span>
    
    <motion.button
      onClick={onIncrease}
      className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-900/50 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      +
    </motion.button>
    
    <motion.button
      onClick={onRemove}
      className="ml-2 text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title="Remove item"
    >
      🗑️
    </motion.button>
  </div>
);

// Cart Item Component
const CartItem = ({ item, onUpdateQuantity, onRemove }) => (
  <motion.div
    className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    layout
  >
    <img
      src={item.image}
      alt={item.name}
      className="w-16 h-16 rounded-lg object-cover"
    />
    
    <div className="flex-1">
      <h4 className="font-medium text-gray-800 dark:text-white">{item.name}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400">{item.vendor}</p>
      <div className="flex items-center space-x-2 mt-1">
        <span className="text-lg font-bold text-orange-600 dark:text-orange-400">
          ₹{item.price}
        </span>
        {item.originalPrice && (
          <span className="text-sm text-gray-400 line-through">
            ₹{item.originalPrice}
          </span>
        )}
      </div>
    </div>
    
    <QuantityControl
      quantity={item.quantity}
      onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
      onDecrease={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
      onRemove={() => onRemove(item.id)}
    />
  </motion.div>
);

// Delivery Address Component
const DeliveryAddress = ({ selectedAddress, onSelectAddress, onUseCurrentLocation }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center">
      📍 Delivery Address
    </h3>
    
    <div className="grid gap-3">
      {mockDeliveryLocations.map((location) => (
        <motion.button
          key={location.id}
          onClick={() => onSelectAddress(location)}
          className={`p-4 rounded-xl border-2 text-left transition-all ${
            selectedAddress?.id === location.id
              ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
              : 'border-gray-200 dark:border-gray-600 hover:border-orange-300 dark:hover:border-orange-400'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-800 dark:text-white">
                  {location.name}
                </span>
                {location.isCurrent && (
                  <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded-full">
                    📍 Current
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {location.address}
              </p>
              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                <span>⏱️ {location.time}</span>
                <span>📏 {location.distance}</span>
              </div>
            </div>
            
            {selectedAddress?.id === location.id && (
              <div className="text-orange-500 text-xl">✓</div>
            )}
          </div>
        </motion.button>
      ))}
    </div>
    
    <motion.button
      onClick={onUseCurrentLocation}
      className="w-full p-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-gray-600 dark:text-gray-400 hover:border-orange-400 dark:hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      📍 Use Current Location
    </motion.button>
  </div>
);

// Payment Method Component
const PaymentMethod = ({ selectedMethod, onSelectMethod }) => (
  <div className="space-y-4">
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center">
      💳 Payment Method
    </h3>
    
    <div className="grid gap-3">
      {paymentMethods.map((method) => (
        <motion.button
          key={method.id}
          onClick={() => onSelectMethod(method)}
          className={`p-4 rounded-xl border-2 text-left transition-all ${
            selectedMethod?.id === method.id
              ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
              : 'border-gray-200 dark:border-gray-600 hover:border-orange-300 dark:hover:border-orange-400'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{method.icon}</span>
              <div>
                <div className="font-medium text-gray-800 dark:text-white">
                  {method.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {method.description}
                </div>
              </div>
            </div>
            
            {selectedMethod?.id === method.id && (
              <div className="text-orange-500 text-xl">✓</div>
            )}
          </div>
        </motion.button>
      ))}
    </div>
  </div>
);

// Main Cart & Checkout Component
const CartCheckout = ({ 
  user, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart, 
  onNavigate, 
  activeDiscounts, 
  onOrderComplete 
}) => {
  const [selectedAddress, setSelectedAddress] = useState(mockDeliveryLocations[0]);
  const [selectedPayment, setSelectedPayment] = useState(paymentMethods[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [freeFirstOrderActive, setFreeFirstOrderActive] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const syncFreeOrderState = () => {
  const storedValue = localStorage.getItem(FREE_FIRST_ORDER_KEY) === 'true';
      setFreeFirstOrderActive(storedValue);
    };

    syncFreeOrderState();
    window.addEventListener('storage', syncFreeOrderState);
    window.addEventListener('free-first-order-awarded', syncFreeOrderState);
    window.addEventListener('free-first-order-redeemed', syncFreeOrderState);

    return () => {
      window.removeEventListener('storage', syncFreeOrderState);
      window.removeEventListener('free-first-order-awarded', syncFreeOrderState);
      window.removeEventListener('free-first-order-redeemed', syncFreeOrderState);
    };
  }, []);

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isFreeFirstOrder = freeFirstOrderActive && cart.length > 0;
  const appliedDiscount = !isFreeFirstOrder ? activeDiscounts.find(discount => discount.autoApply) : undefined;
  const discountAmount = appliedDiscount ? (subtotal * appliedDiscount.percentage / 100) : 0;
  const deliveryFee = selectedAddress?.distance ? (parseFloat(selectedAddress.distance) * 8) : 25; // ₹8 per km
  const taxes = Math.round((subtotal - discountAmount) * 0.12); // 12% GST
  const rawTotal = subtotal - discountAmount + deliveryFee + taxes;
  const freeFirstOrderDiscountValue = isFreeFirstOrder ? rawTotal : 0;
  const total = isFreeFirstOrder ? 0 : rawTotal;

  const handleUseCurrentLocation = () => {
    // In real app, use geolocation API
    console.log('📍 Getting current location...');
    const currentLocation = mockDeliveryLocations.find(loc => loc.isCurrent);
    setSelectedAddress(currentLocation);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Create order object
    const orderData = {
      id: 'SE' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase(),
      items: cart,
      customer: {
        name: user?.name || 'Guest User',
        email: user?.email || 'guest@example.com',
        phone: user?.phone || '+91 98765 43210'
      },
      delivery: {
        address: selectedAddress,
        estimatedTime: selectedAddress?.time || '25-30 min',
        fee: deliveryFee
      },
      payment: {
        method: selectedPayment,
        subtotal,
        discount: isFreeFirstOrder ? {
          amount: freeFirstOrderDiscountValue,
          code: 'FREE-FIRST-ORDER',
          percentage: 100,
          type: 'free-first-order'
        } : appliedDiscount ? {
          amount: discountAmount,
          code: appliedDiscount.code,
          percentage: appliedDiscount.percentage
        } : null,
        taxes,
        deliveryFee,
        total
      },
      status: 'confirmed',
      timestamp: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30 minutes from now
    };
    
    setIsProcessing(false);
    if (isFreeFirstOrder && typeof window !== 'undefined') {
  localStorage.removeItem(FREE_FIRST_ORDER_KEY);
      window.dispatchEvent(new Event('free-first-order-redeemed'));
      setFreeFirstOrderActive(false);
    }
    
    // Clear cart and navigate to order confirmation
    onClearCart();
    onOrderComplete(orderData);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">🛒 Your Cart</h1>
            <p className="text-orange-100">
              {cart.length} items • Ready to checkout
            </p>
          </div>
          <motion.button
            onClick={() => onNavigate('homepage')}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="text-2xl">✕</span>
          </motion.button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Side - Cart Items & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Items */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                🍽️ Order Items
              </h3>
              
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛒</div>
                  <h4 className="text-xl font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Your cart is empty
                  </h4>
                  <p className="text-gray-400 dark:text-gray-500 mb-4">
                    Add some delicious street food to get started!
                  </p>
                  <motion.button
                    onClick={() => onNavigate('homepage')}
                    className="bg-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Browse Food
                  </motion.button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQuantity={onUpdateQuantity}
                      onRemove={onRemoveItem}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Discount Banner */}
            {isFreeFirstOrder && (
              <motion.div
                className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border border-emerald-300 dark:border-emerald-700 rounded-xl p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">🎁</span>
                  <div>
                    <h4 className="font-bold text-emerald-600 dark:text-emerald-400">
                      Free First Order Reward
                    </h4>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">
                      🎁 100% discount applied for your first order - congratulations!
                    </p>
                  </div>
                  <div className="ml-auto text-emerald-600 dark:text-emerald-400 font-bold">
                    -₹{freeFirstOrderDiscountValue.toFixed(0)}
                  </div>
                </div>
              </motion.div>
            )}

            {!isFreeFirstOrder && appliedDiscount && (
              <motion.div
                className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700 rounded-xl p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">🎮</span>
                  <div>
                    <h4 className="font-bold text-green-600 dark:text-green-400">
                      Game Reward Applied!
                    </h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      {appliedDiscount.percentage}% discount • Save ₹{discountAmount.toFixed(0)}
                    </p>
                  </div>
                  <div className="ml-auto text-green-600 dark:text-green-400 font-bold">
                    -₹{discountAmount.toFixed(0)}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Delivery Address */}
            {cart.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <DeliveryAddress
                  selectedAddress={selectedAddress}
                  onSelectAddress={setSelectedAddress}
                  onUseCurrentLocation={handleUseCurrentLocation}
                />
              </div>
            )}

            {/* Payment Method */}
            {cart.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <PaymentMethod
                  selectedMethod={selectedPayment}
                  onSelectMethod={setSelectedPayment}
                />
              </div>
            )}
          </div>

          {/* Right Side - Order Summary */}
          {cart.length > 0 && (
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm sticky top-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
                  📋 Order Summary
                </h3>

                {/* Delivery Time */}
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-blue-600 dark:text-blue-400">⏱️</span>
                    <span className="font-medium text-blue-800 dark:text-blue-300">
                      Estimated Delivery
                    </span>
                  </div>
                  <p className="text-blue-700 dark:text-blue-300 font-bold">
                    {selectedAddress?.time || '25-30 min'}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                    To {selectedAddress?.name}
                  </p>
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-3 text-sm mb-6">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal ({cart.length} items)</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  
                  {appliedDiscount && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Game Discount ({appliedDiscount.percentage}%)</span>
                      <span>-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  {isFreeFirstOrder && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span>Free First Order Reward</span>
                      <span>-₹{freeFirstOrderDiscountValue.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Taxes & Fees</span>
                    <span>₹{taxes.toFixed(2)}</span>
                  </div>
                  
                  <hr className="border-gray-300 dark:border-gray-600" />
                  
                  <div className="flex justify-between text-lg font-bold text-gray-800 dark:text-white">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>

                  {isFreeFirstOrder && (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400">
                      🎁 100% discount applied for your first order - congratulations!
                    </p>
                  )}
                </div>

                {/* Place Order Button */}
                <motion.button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                  whileHover={!isProcessing ? { scale: 1.02, y: -2 } : {}}
                  whileTap={!isProcessing ? { scale: 0.98 } : {}}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing Order...</span>
                    </div>
                  ) : (
                    `🛒 Place Order • ₹${total.toFixed(0)}`
                  )}
                </motion.button>

                {/* Payment Info */}
                <div className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
                  💳 Pay with {selectedPayment?.name}
                  <br />
                  🔒 Your payment is secure and encrypted
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

CartCheckout.propTypes = {
  user: PropTypes.object.isRequired,
  cart: PropTypes.array.isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onRemoveItem: PropTypes.func.isRequired,
  onClearCart: PropTypes.func.isRequired,
  onNavigate: PropTypes.func.isRequired,
  activeDiscounts: PropTypes.array.isRequired,
  onOrderComplete: PropTypes.func.isRequired
};

CartItem.propTypes = {
  item: PropTypes.object.isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired
};

QuantityControl.propTypes = {
  quantity: PropTypes.number.isRequired,
  onIncrease: PropTypes.func.isRequired,
  onDecrease: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired
};

DeliveryAddress.propTypes = {
  selectedAddress: PropTypes.object,
  onSelectAddress: PropTypes.func.isRequired,
  onUseCurrentLocation: PropTypes.func.isRequired
};

PaymentMethod.propTypes = {
  selectedMethod: PropTypes.object,
  onSelectMethod: PropTypes.func.isRequired
};

export default CartCheckout;