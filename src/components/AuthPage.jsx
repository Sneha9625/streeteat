/*
 * Street Food - Full-Screen Authentication Page
 * Modern web layout with centered card design
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

// User roles for selection
const userRoles = [
  {
    id: 'customer',
    icon: '🍴',
    title: 'Food Lover',
    description: 'Discover authentic street food'
  },
  {
    id: 'vendor',
    icon: '👨‍🍳',
    title: 'Street Vendor',
    description: 'Share your culinary heritage'
  },
  {
    id: 'tourist',
    icon: '🌍',
    title: 'Tourist',
    description: 'Explore Indian food culture'
  }
];

// Form validation utilities
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  return password.length >= 6; // Simplified validation
};

// Input Field Component
const InputField = ({ 
  label, 
  type = "text", 
  value, 
  onChange, 
  error, 
  placeholder, 
  required = false,
  icon
}) => {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
            {icon}
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-3 border rounded-lg transition-all duration-200 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 ${
            error 
              ? 'border-red-300 focus:ring-red-500 focus:border-red-500 bg-red-50' 
              : isFocused 
                ? 'border-orange-300 focus:ring-orange-500 focus:border-orange-500' 
                : 'border-gray-300 hover:border-gray-400'
          }`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </div>
      
      {error && (
        <p className="text-red-500 text-sm flex items-center space-x-1">
          <span>⚠️</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

// Role Selection Component
const RoleSelection = ({ selectedRole, onRoleSelect }) => {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        I am a... <span className="text-red-500">*</span>
      </label>
      <div className="grid grid-cols-3 gap-3">
        {userRoles.map((role) => (
          <motion.button
            key={role.id}
            type="button"
            onClick={() => onRoleSelect(role.id)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 text-center ${
              selectedRole === role.id
                ? 'border-orange-500 bg-orange-50 text-orange-700'
                : 'border-gray-200 hover:border-orange-300 hover:bg-orange-25'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-2xl mb-2">{role.icon}</div>
            <div className="text-sm font-semibold">{role.title}</div>
            <div className="text-xs text-gray-500 mt-1">{role.description}</div>
            {selectedRole === role.id && (
              <motion.div
                className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                <span className="text-white text-xs">✓</span>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

// Social Login Button
const SocialButton = ({ provider, icon, onClick }) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-center space-x-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium text-gray-700">Continue with {provider}</span>
    </motion.button>
  );
};

// Main Authentication Component
const AuthPage = ({ onNavigate, onAuthSuccess }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('customer');
  
  // Form states
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });
  
  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState({});

  const validateLoginForm = () => {
    const newErrors = {};
    
    if (!loginForm.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(loginForm.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!loginForm.password) {
      newErrors.password = 'Password is required';
    }
    
    return newErrors;
  };

  const validateSignupForm = () => {
    const newErrors = {};
    
    if (!signupForm.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!signupForm.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(signupForm.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!signupForm.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(signupForm.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (signupForm.password !== signupForm.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const formErrors = validateLoginForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const authData = {
        type: 'login',
        user: {
          email: loginForm.email,
          role: 'customer'
        }
      };
      console.log('Login success, calling onAuthSuccess with:', authData);
      onAuthSuccess(authData);
      
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const formErrors = validateSignupForm();
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setIsLoading(true);
    setErrors({});
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const authData = {
        type: 'signup',
        user: {
          name: signupForm.name,
          email: signupForm.email,
          role: selectedRole
        }
      };
      console.log('Signup success, calling onAuthSuccess with:', authData);
      onAuthSuccess(authData);
      
    } catch (error) {
      setErrors({ general: 'Signup failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    onAuthSuccess({
      type: 'social',
      provider: provider.toLowerCase(),
      user: {
        email: `user@${provider.toLowerCase()}.com`,
        role: selectedRole
      }
    });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-orange-400 via-red-500 to-pink-600 flex items-center justify-center p-0 lg:p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='40' cy='40' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
      </div>

      {/* Floating Food Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {['🍛', '🌶️', '🥘', '🍃', '☕', '🫓', '🧄', '🍋'].map((icon, index) => (
          <motion.div
            key={index}
            className="absolute text-4xl opacity-20"
            style={{
              top: `${10 + (index * 12)}%`,
              left: `${5 + (index * 10)}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 4 + index * 0.5,
              repeat: Infinity,
              delay: index * 0.3
            }}
          >
            {icon}
          </motion.div>
        ))}
      </div>

      {/* Back Button */}
      <motion.button
        onClick={() => onNavigate('welcome')}
        className="absolute top-6 left-6 flex items-center space-x-2 text-white/80 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-lg z-20"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
      >
        <span>←</span>
        <span>Back to Home</span>
      </motion.button>

      {/* Main Authentication Card */}
      <motion.div
        className="bg-white shadow-2xl w-full h-full lg:h-auto lg:rounded-2xl lg:max-w-6xl xl:max-w-7xl relative z-10 min-h-screen lg:min-h-[85vh] flex flex-col justify-center p-6 sm:p-8 lg:p-16 xl:p-20"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8 lg:mb-12">
          <motion.div
            className="text-5xl lg:text-7xl xl:text-8xl mb-4 lg:mb-6"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
          >
            🍛
          </motion.div>
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-2 lg:mb-4">Street Food</h1>
          <p className="text-gray-600 text-base lg:text-lg xl:text-xl max-w-2xl mx-auto">
            {activeTab === 'login' 
              ? 'Welcome back to your food journey' 
              : 'Join our street food community'
            }
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-8 lg:mb-12 bg-gray-100 rounded-lg p-1 max-w-md mx-auto">
          {['login', 'signup'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 lg:py-4 px-4 lg:px-6 rounded-md font-medium transition-all duration-200 text-sm lg:text-base ${
                activeTab === tab
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              {tab === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        {/* Forms Container - Centered with max width */}
        <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {activeTab === 'login' ? (
              <motion.form
                key="login"
                onSubmit={handleLogin}
                className="space-y-6 lg:space-y-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  <InputField
                    label="Email"
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    error={errors.email}
                    placeholder="your@email.com"
                    icon="📧"
                    required
                  />

                  <InputField
                    label="Password"
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    error={errors.password}
                    placeholder="Enter your password"
                    icon="🔒"
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-4 lg:py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-base lg:text-xl"
                  whileHover={!isLoading ? { scale: 1.02 } : {}}
                  whileTap={!isLoading ? { scale: 0.98 } : {}}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Signing In...</span>
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </motion.button>

                <div className="text-center">
                  <a href="#" className="text-orange-600 hover:underline text-base lg:text-lg">
                    Forgot your password?
                  </a>
                </div>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                onSubmit={handleSignup}
                className="space-y-8 lg:space-y-10"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 lg:mb-12">
                  <RoleSelection 
                    selectedRole={selectedRole} 
                    onRoleSelect={setSelectedRole} 
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  <InputField
                    label="Full Name"
                    type="text"
                    value={signupForm.name}
                    onChange={(e) => setSignupForm({...signupForm, name: e.target.value})}
                    error={errors.name}
                    placeholder="Enter your full name"
                    icon="👤"
                    required
                  />

                  <InputField
                    label="Email"
                    type="email"
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({...signupForm, email: e.target.value})}
                    error={errors.email}
                    placeholder="your@email.com"
                    icon="📧"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  <InputField
                    label="Password"
                    type="password"
                    value={signupForm.password}
                    onChange={(e) => setSignupForm({...signupForm, password: e.target.value})}
                    error={errors.password}
                    placeholder="Create a password"
                    icon="🔒"
                    required
                  />

                  <InputField
                    label="Confirm Password"
                    type="password"
                    value={signupForm.confirmPassword}
                    onChange={(e) => setSignupForm({...signupForm, confirmPassword: e.target.value})}
                    error={errors.confirmPassword}
                    placeholder="Confirm your password"
                    icon="🔒"
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold py-5 lg:py-7 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-base lg:text-xl mt-8"
                  whileHover={!isLoading ? { scale: 1.02 } : {}}
                  whileTap={!isLoading ? { scale: 0.98 } : {}}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Creating Account...</span>
                    </div>
                  ) : (
                    'Create Account'
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Social Login */}
          <div className="mt-8 lg:mt-12">
            <div className="relative flex items-center justify-center mb-6 lg:mb-8">
              <div className="border-t border-gray-300 flex-1"></div>
              <span className="px-4 text-base lg:text-lg text-gray-500 bg-white">or continue with</span>
              <div className="border-t border-gray-300 flex-1"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 max-w-2xl mx-auto">
              <SocialButton
                provider="Google"
                icon="🔍"
                onClick={() => handleSocialLogin('Google')}
              />
              <SocialButton
                provider="Apple"
                icon="🍎"
                onClick={() => handleSocialLogin('Apple')}
              />
            </div>
          </div>

          {/* Error Display */}
          <AnimatePresence>
            {errors.general && (
              <motion.div
                className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <p className="text-red-600 text-sm flex items-center space-x-2">
                  <span>⚠️</span>
                  <span>{errors.general}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="mt-8 lg:mt-12 text-center text-base lg:text-lg text-gray-500">
            {activeTab === 'login' ? (
              <span>
                New to Street Food?{' '}
                <button
                  onClick={() => setActiveTab('signup')}
                  className="text-orange-600 hover:underline font-medium"
                >
                  Create an account
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <button
                  onClick={() => setActiveTab('login')}
                  className="text-orange-600 hover:underline font-medium"
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

AuthPage.propTypes = {
  onNavigate: PropTypes.func.isRequired,
  onAuthSuccess: PropTypes.func.isRequired
};

InputField.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  icon: PropTypes.string
};

RoleSelection.propTypes = {
  selectedRole: PropTypes.string.isRequired,
  onRoleSelect: PropTypes.func.isRequired
};

SocialButton.propTypes = {
  provider: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired
};

export default AuthPage;