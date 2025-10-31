/*
 * StreetEats - Cart Page Component
 * Features: Cart management, checkout, order summary
 */

import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { getFoodImage } from '../services/imageMap';

const getFallbackImage = (name) => getFoodImage(name);

const CartPage = ({
  cart,
  onNavigate,
  onRemoveFromCart,
  onUpdateQuantity,
  onPlaceOrder,
  isPlacingOrder,
  freeFirstOrder,
}) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = freeFirstOrder ? subtotal : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const tax = Math.round(discountedSubtotal * 0.18);
  const deliveryFee = discountedSubtotal > 500 || freeFirstOrder ? 0 : 40;
  const total = Math.max(0, discountedSubtotal + tax + deliveryFee);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some delicious items to get started!</p>
          <button
            onClick={() => onNavigate('dashboard')}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-lg font-medium"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2">🛒 Your Cart</h1>
              <p className="text-orange-100">
                {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
              </p>
            </div>
            <button
              onClick={() => onNavigate('dashboard')}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <span className="text-2xl">✕</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Order Items</h3>
              
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 py-4 border-b border-gray-200 last:border-b-0"
                >
                  <img
                    src={item.image || getFallbackImage(item.name)}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.vendorName || item.vendor || 'StreetEats Vendor'}</p>
                    <p className="text-sm text-orange-600">₹{item.price} each</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                    >
                      -
                    </button>
                    
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-bold text-gray-800">₹{item.price * item.quantity}</p>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-red-500 text-sm hover:underline mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>

              {freeFirstOrder && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-lg">
                  🎉 100% discount unlocked! This order will be completely free.
                </div>
              )}
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Free Order Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Tax (GST 18%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={onPlaceOrder}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-lg font-bold disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={isPlacingOrder}
              >
                {isPlacingOrder ? 'Placing your order...' : `Place Order • ₹${total}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

CartPage.propTypes = {
  cart: PropTypes.array.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onRemoveFromCart: PropTypes.func.isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onPlaceOrder: PropTypes.func.isRequired,
  isPlacingOrder: PropTypes.bool,
  freeFirstOrder: PropTypes.bool,
};

CartPage.defaultProps = {
  isPlacingOrder: false,
  freeFirstOrder: false,
};

export default CartPage;
