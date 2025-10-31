/*
 * StreetEats - Regional Navigation Bar Component
 * Features: Navigation between North, South, East, West regions
 */

import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const RegionalNavbar = ({ currentRegion, onNavigate, onClose }) => {
  const regions = [
    {
      id: 'north',
      name: 'North States',
      emoji: '🏔️',
      page: 'north-explorer',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 'south',
      name: 'South States',
      emoji: '🌴',
      page: 'south-explorer',
      gradient: 'from-green-500 to-blue-500'
    },
    {
      id: 'west',
      name: 'West States',
      emoji: '🏰',
      page: 'west-explorer',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'east',
      name: 'East States',
      emoji: '🐅',
      page: 'east-explorer',
      gradient: 'from-teal-500 to-cyan-500'
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">🍛</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">StreetEats</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Regional Dashboard</p>
              </div>
            </div>
          </div>

          {/* Regional Navigation */}
          <div className="flex items-center space-x-2">
            {regions.map((region) => (
              <motion.button
                key={region.id}
                onClick={() => onNavigate(region.page)}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                  currentRegion === region.id
                    ? `bg-gradient-to-r ${region.gradient} text-white shadow-lg`
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-lg">{region.emoji}</span>
                <span className="hidden sm:inline">{region.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <select className="bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-3 py-2 rounded-lg text-sm">
              <option>🇬🇧 English</option>
              <option>🇮🇳 हिंदी</option>
            </select>
            
            <motion.button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-600 dark:text-gray-400"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-xl">↤</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

RegionalNavbar.propTypes = {
  currentRegion: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default RegionalNavbar;