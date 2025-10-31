/*
 * StreetEats - Authentication Component
 * Features: Login/Signup with smooth animations
 */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { login, signup } from '../services/authService';

const AuthComponent = ({ mode, onSuccess, onModeSwitch }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const payload = {
        email: formData.email,
        password: formData.password,
      };

      if (mode === 'signup') {
        payload.name = formData.name;
      }

      const response = mode === 'login'
        ? await login(payload)
        : await signup(payload);

      onSuccess(response);
    } catch (submitError) {
      const message = submitError.response?.data?.message || 'Unable to authenticate. Please try again.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-500 to-pink-600 flex items-center justify-center p-4">
      <motion.div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          {mode === 'login' ? 'Welcome Back!' : 'Join StreetEats'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'signup' && (
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              placeholder="Enter your full name"
              required
            />
          )}

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Enter your email"
            required
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Enter your password"
            required
          />

          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-4 rounded-lg font-medium disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => onModeSwitch('auth', { mode: mode === 'login' ? 'signup' : 'login' })}
            className="text-orange-500 hover:underline font-medium"
          >
            {mode === 'login' ? 'Create Account' : 'Sign In Instead'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

AuthComponent.propTypes = {
  mode: PropTypes.oneOf(['login', 'signup']).isRequired,
  onSuccess: PropTypes.func.isRequired,
  onModeSwitch: PropTypes.func.isRequired
};

export default AuthComponent;
