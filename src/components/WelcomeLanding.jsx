/*
 * StreetEats - Welcome/Landing Page
 * Features: Vibrant Indian street food theme, dark/light mode, multilingual support
 * Tourist gamification, responsive design
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

// Translations for multiple Indian languages
const translations = {
  en: {
    heroTitle: "Street Food",
    heroSubtitle: "We walk to local street vendors and collaborate with food vlogging influencers to bring authentic street food experiences directly to your doorstep. Discover hidden gems, support local heroes, and taste the real flavors of India.",
    loginButton: "Login",
    signUpButton: "Sign Up",
    promoTitle: "🎮 Play & Win Your First Order FREE!",
    promoSubtitle: "Guess the secret ingredients in our signature dishes and unlock your complimentary meal",
    trustBadges: {
      vendors: "5000+ Street Heroes",
      cities: "50+ Cities",
      orders: "1M+ Happy Orders"
    },
    features: {
      authentic: "Walk-to-Vendor Service",
      community: "Influencer Collaborations",
      delivery: "Authentic Street Experience"
    }
  },
  hi: {
    heroTitle: "स्ट्रीट फूड",
    heroSubtitle: "हम स्थानीय स्ट्रीट वेंडर्स के पास जाते हैं और फूड व्लॉगिंग इन्फ्लुएंसर्स के साथ मिलकर प्रामाणिक स्ट्रीट फूड अनुभव सीधे आपके दरवाजे तक पहुंचाते हैं।",
    loginButton: "लॉगिन",
    signUpButton: "साइन अप",
    promoTitle: "🎮 खेलें और अपना पहला ऑर्डर मुफ्त जीतें!",
    promoSubtitle: "हमारे सिग्नेचर डिशेज में छुपे गुप्त सामग्री का अनुमान लगाएं और अपना मुफ्त भोजन अनलॉक करें",
    trustBadges: {
      vendors: "5000+ स्ट्रीट हीरो",
      cities: "50+ शहर", 
      orders: "10 लाख+ खुश ऑर्डर"
    },
    features: {
      authentic: "वॉक-टू-वेंडर सेवा",
      community: "इन्फ्लुएंसर सहयोग",
      delivery: "प्रामाणिक स्ट्रीट अनुभव"
    }
  }
};

// Features list
const features = [
  { icon: "🚶", text: "Walk-to-Vendor Service" },
  { icon: "📹", text: "Influencer Collaborations" },
  { icon: "🌟", text: "Authentic Street Experience" }
];

// Stats list
const stats = [
  { number: "5K+", label: "Street Heroes" },
  { number: "50+", label: "Cities" },
  { number: "1M+", label: "Happy Orders" }
];

const WelcomeLanding = ({ onGetStarted, onNavigate }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const t = translations[currentLanguage];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-orange-400 via-red-500 to-pink-600">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Background elements */}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <motion.header 
          className="w-full p-4 sm:p-6 lg:p-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl sm:text-3xl">🍛</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Street Food
              </h1>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              <motion.button
                onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'hi' : 'en')}
                className="bg-white/20 backdrop-blur-sm text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-white/30 transition-all text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentLanguage === 'en' ? '🇮🇳 हिंदी' : '🇺🇸 English'}
              </motion.button>
              <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-lg">
                <span className="text-yellow-400 text-lg">⭐</span>
                <span className="text-white font-semibold text-sm sm:text-base">4.9</span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              
              {/* Left Column - Text Content */}
              <motion.div
                className="text-center lg:text-left order-2 lg:order-1"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.h2 
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  {t.heroTitle}
                </motion.h2>
                
                <motion.p 
                  className="text-lg sm:text-xl lg:text-2xl text-orange-100 mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  {t.heroSubtitle}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  <motion.button
                    onClick={() => onGetStarted('login')}
                    className="w-full sm:w-auto bg-white text-orange-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3 group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-xl sm:text-2xl">🔑</span>
                    <span>{t.loginButton}</span>
                  </motion.button>

                  <motion.button
                    onClick={() => onGetStarted('signup')}
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3 group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-xl sm:text-2xl">⭐</span>
                    <span>{t.signUpButton}</span>
                  </motion.button>

                  {/* TEMP TEST BUTTON for Collaborators */}
                  <motion.button
                    onClick={() => onNavigate('collaborators')}
                    className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-3 group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-xl sm:text-2xl">👥</span>
                    <span>Test Collaborators</span>
                  </motion.button>
                </motion.div>

                {/* Features List */}
                <motion.div 
                  className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1.0 }}
                >
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3 text-white/90"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                    >
                      <span className="text-lg sm:text-xl">{feature.icon}</span>
                      <span className="text-sm sm:text-base font-medium">{feature.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Column - Visual Elements */}
              <motion.div
                className="relative order-1 lg:order-2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {/* Phone Mockup */}
                <div className="relative mx-auto max-w-xs sm:max-w-sm lg:max-w-md">
                  <motion.div
                    className="relative bg-white rounded-3xl p-2 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-4 sm:p-6 aspect-[9/16]">
                      {/* Mock App Interface */}
                      <div className="space-y-3 sm:space-y-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center">
                              <span className="text-lg sm:text-xl">🍛</span>
                            </div>
                            <div>
                              <div className="bg-white/60 h-3 sm:h-4 w-20 sm:w-24 rounded mb-1 sm:mb-2"></div>
                              <div className="bg-white/40 h-2 sm:h-3 w-16 sm:w-20 rounded"></div>
                            </div>
                          </div>
                        </div>
                        
                        {[1, 2, 3].map((item) => (
                          <motion.div
                            key={item}
                            className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5 + item * 0.2 }}
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white/60 rounded-lg"></div>
                              <div className="flex-1">
                                <div className="bg-white/60 h-2 sm:h-3 w-full rounded mb-1 sm:mb-2"></div>
                                <div className="bg-white/40 h-2 w-3/4 rounded"></div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute -top-4 -left-4 bg-yellow-400 rounded-full p-2 sm:p-3 shadow-lg"
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <span className="text-lg sm:text-xl">⭐</span>
                  </motion.div>

                  <motion.div
                    className="absolute -bottom-4 -right-4 bg-green-400 rounded-full p-2 sm:p-3 shadow-lg"
                    animate={{ 
                      y: [0, 10, 0],
                      rotate: [0, -5, 0]
                    }}
                    transition={{ 
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                  >
                    <span className="text-lg sm:text-xl">🍕</span>
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 -right-6 sm:-right-8 bg-purple-400 rounded-full p-2 sm:p-3 shadow-lg"
                    animate={{ 
                      x: [0, 10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  >
                    <span className="text-lg sm:text-xl">🎯</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Promotional Banner */}
        <motion.div 
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-center py-6 px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">{t.promoTitle}</h3>
          <p className="text-sm sm:text-base">{t.promoSubtitle}</p>
        </motion.div>

        {/* Footer Stats */}
        <motion.footer 
          className="w-full p-4 sm:p-6 lg:p-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 text-center">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm lg:text-base text-orange-100 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

WelcomeLanding.propTypes = {
  onGetStarted: PropTypes.func.isRequired,
  onNavigate: PropTypes.func.isRequired
};

export default WelcomeLanding;