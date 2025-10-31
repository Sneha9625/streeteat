/*
 * StreetEats - Collaborators Page Component
 * Features: Grid layout of vendor cards, search/filter, responsive design
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import collaboratorsData from '../data/collaborators.json';

// Individual Vendor Card Component
const VendorCard = ({ vendor, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      className="relative h-96 cursor-pointer perspective-1000"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => setIsFlipped(!isFlipped)}
      whileHover={{ scale: 1.02 }}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front of card */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="relative">
            <img
              src={vendor.photo}
              alt={`${vendor.name} - Street Food Chef`}
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
              ⭐ {vendor.rating}
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">
              {vendor.name}
            </h3>
            <p className="text-sm text-orange-600 dark:text-orange-400 mb-2">
              {vendor.socialFame}
            </p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              🍛 {vendor.specialty}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 flex items-center">
              📍 {vendor.location}
            </p>
            <div className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
              {vendor.story}
            </div>
            <div className="mt-3 text-xs text-orange-500 dark:text-orange-400">
              Click to see more details →
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg rotate-y-180 p-4">
          <div className="h-full flex flex-col">
            <div className="flex items-center mb-3">
              <img
                src={vendor.photo}
                alt={vendor.name}
                className="w-12 h-12 rounded-full object-cover mr-3"
              />
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white">{vendor.name}</h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">{vendor.stallName}</p>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Experience & Qualifications
                </h5>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {vendor.yearsExperience} years • {vendor.qualifications}
                </p>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Contact Information
                </h5>
                <div className="space-y-1">
                  <a
                    href={`mailto:${vendor.contact.email}`}
                    className="flex items-center text-xs text-blue-600 dark:text-blue-400 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    📧 {vendor.contact.email}
                  </a>
                  <a
                    href={`https://instagram.com/${vendor.contact.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-xs text-pink-600 dark:text-pink-400 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    📱 {vendor.contact.instagram}
                  </a>
                  <a
                    href={`tel:${vendor.contact.phone}`}
                    className="flex items-center text-xs text-green-600 dark:text-green-400 hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    📞 {vendor.contact.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="text-xs text-orange-500 dark:text-orange-400 text-center mt-3">
              Click to flip back ←
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Search and Filter Bar Component
const SearchFilterBar = ({ searchTerm, onSearchChange, filteredCount, totalCount }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">🔍</span>
          <input
            type="text"
            placeholder="Search by name, location, or specialty..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>
      </div>
      
      {searchTerm && (
        <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          Found {filteredCount} collaborator{filteredCount !== 1 ? 's' : ''} matching "{searchTerm}" out of {totalCount} total
        </div>
      )}
    </div>
  );
};

// Statistics Component
const StatsSection = ({ collaborators }) => {
  const totalFollowers = collaborators.reduce((sum, vendor) => {
    const followersText = vendor.socialFame.match(/(\d+\.?\d*)M/);
    if (followersText) {
      return sum + parseFloat(followersText[1]) * 1000000;
    }
    const followersK = vendor.socialFame.match(/(\d+)K/);
    if (followersK) {
      return sum + parseInt(followersK[1]) * 1000;
    }
    return sum;
  }, 0);

  const avgRating = (collaborators.reduce((sum, vendor) => sum + vendor.rating, 0) / collaborators.length).toFixed(1);
  const avgExperience = Math.round(collaborators.reduce((sum, vendor) => sum + vendor.yearsExperience, 0) / collaborators.length);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-xl text-center">
        <div className="text-2xl font-bold">{collaborators.length}</div>
        <div className="text-sm opacity-90">Collaborators</div>
      </div>
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-xl text-center">
        <div className="text-2xl font-bold">{(totalFollowers / 1000000).toFixed(1)}M</div>
        <div className="text-sm opacity-90">Total Reach</div>
      </div>
      <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-xl text-center">
        <div className="text-2xl font-bold">{avgRating}</div>
        <div className="text-sm opacity-90">Avg Rating</div>
      </div>
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-4 rounded-xl text-center">
        <div className="text-2xl font-bold">{avgExperience}</div>
        <div className="text-sm opacity-90">Avg Experience</div>
      </div>
    </div>
  );
};

// Main Collaborators Page Component
const CollaboratorsPage = ({ onNavigate }) => {
  const [collaborators, setCollaborators] = useState([]);
  const [filteredCollaborators, setFilteredCollaborators] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call loading
    const loadCollaborators = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCollaborators(collaboratorsData);
      setFilteredCollaborators(collaboratorsData);
      setLoading(false);
    };

    loadCollaborators();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredCollaborators(collaborators);
    } else {
      const filtered = collaborators.filter(vendor =>
        vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.stallName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.socialFame.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCollaborators(filtered);
    }
  }, [searchTerm, collaborators]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-12">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Meet Our Chefs & Street-Food Heroes
              </h1>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                Discover the passionate culinary artists and influencers who bring authentic flavors to your table
              </p>
            </motion.div>
          </div>
        </div>

        {/* Loading Skeleton */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array(12).fill(0).map((_, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="w-full h-48 bg-gray-300 dark:bg-gray-700"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-4">
              👥
              <h1 className="text-4xl md:text-5xl font-bold ml-4">
                Welcome to StreetEats!
              </h1>
            </div>
            <p className="text-xl opacity-90 max-w-3xl mx-auto mb-4">
              Meet our passionate culinary artists and influencers who bring authentic street food flavors to your table
            </p>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              🎉 Explore our community of 50+ street food heroes, then continue to browse delicious dishes
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation */}
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
          >
            Continue to Menu → 
          </button>
        </div>

        {/* Statistics */}
        <StatsSection collaborators={collaborators} />

        {/* Search and Filter */}
        <SearchFilterBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          filteredCount={filteredCollaborators.length}
          totalCount={collaborators.length}
        />

        {/* Collaborators Grid */}
        {filteredCollaborators.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            layout
          >
            <AnimatePresence>
              {filteredCollaborators.map((vendor, index) => (
                <VendorCard
                  key={vendor.id}
                  vendor={vendor}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-medium text-gray-600 dark:text-gray-400 mb-2">
              No collaborators found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Try adjusting your search term "{searchTerm}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// PropTypes
VendorCard.propTypes = {
  vendor: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    photo: PropTypes.string.isRequired,
    socialFame: PropTypes.string.isRequired,
    specialty: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    stallName: PropTypes.string.isRequired,
    story: PropTypes.string.isRequired,
    qualifications: PropTypes.string.isRequired,
    contact: PropTypes.shape({
      email: PropTypes.string.isRequired,
      instagram: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired
    }).isRequired,
    rating: PropTypes.number.isRequired,
    yearsExperience: PropTypes.number.isRequired
  }).isRequired,
  index: PropTypes.number.isRequired
};

SearchFilterBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  filteredCount: PropTypes.number.isRequired,
  totalCount: PropTypes.number.isRequired
};

StatsSection.propTypes = {
  collaborators: PropTypes.array.isRequired
};

CollaboratorsPage.propTypes = {
  onNavigate: PropTypes.func.isRequired
};

export default CollaboratorsPage;