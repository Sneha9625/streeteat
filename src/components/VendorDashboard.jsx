import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for the dashboard
const mockNewOrders = [
  {
    id: 'ORD001',
    customerName: 'Rahul Sharma',
    items: ['Vada Pav x2', 'Masala Chai x1'],
    total: 75,
    time: '2 min ago',
    customerPhone: '+91 98765 43210',
    deliveryAddress: 'MG Road, Pune'
  },
  {
    id: 'ORD002',
    customerName: 'Priya Patel',
    items: ['Pani Puri x1', 'Bhel Puri x1'],
    total: 120,
    time: '5 min ago',
    customerPhone: '+91 87654 32109',
    deliveryAddress: 'FC Road, Pune'
  },
  {
    id: 'ORD003',
    customerName: 'Amit Kumar',
    items: ['Dabeli x2', 'Lassi x1'],
    total: 95,
    time: '8 min ago',
    customerPhone: '+91 76543 21098',
    deliveryAddress: 'Koregaon Park, Pune'
  }
];

const mockMenuItems = [
  {
    id: 1,
    name: 'Vada Pav',
    price: 25,
    category: 'Main',
    description: 'Mumbai\'s famous street food with spicy chutneys',
    image: '🥪',
    isAvailable: true,
    prepTime: '5 min'
  },
  {
    id: 2,
    name: 'Pani Puri',
    price: 60,
    category: 'Snacks',
    description: 'Crispy puris with tangy water and chutneys',
    image: '🥟',
    isAvailable: true,
    prepTime: '3 min'
  },
  {
    id: 3,
    name: 'Masala Chai',
    price: 15,
    category: 'Beverages',
    description: 'Fresh brewed tea with aromatic spices',
    image: '☕',
    isAvailable: false,
    prepTime: '2 min'
  }
];

const mockFeedback = [
  {
    id: 1,
    customerName: 'Sneha Reddy',
    rating: 5,
    comment: 'Amazing vada pav! Authentic taste and quick delivery.',
    date: '2 hours ago',
    orderItems: ['Vada Pav x2']
  },
  {
    id: 2,
    customerName: 'Rohit Singh',
    rating: 4,
    comment: 'Good food but could be a bit spicier. Overall satisfied!',
    date: '1 day ago',
    orderItems: ['Pani Puri x1', 'Bhel Puri x1']
  },
  {
    id: 3,
    customerName: 'Kavya Nair',
    rating: 5,
    comment: 'Best street food in the area! Will order again.',
    date: '2 days ago',
    orderItems: ['Dabeli x3']
  }
];

const mockEarningsData = [
  { day: 'Mon', sales: 1200, orders: 15 },
  { day: 'Tue', sales: 1800, orders: 22 },
  { day: 'Wed', sales: 1500, orders: 18 },
  { day: 'Thu', sales: 2200, orders: 28 },
  { day: 'Fri', sales: 2800, orders: 35 },
  { day: 'Sat', sales: 3200, orders: 42 },
  { day: 'Sun', sales: 2900, orders: 38 }
];

const mockPopularDishes = [
  { name: 'Vada Pav', value: 35, color: '#FF6B35' },
  { name: 'Pani Puri', value: 28, color: '#F7931E' },
  { name: 'Bhel Puri', value: 22, color: '#FFD23F' },
  { name: 'Dabeli', value: 15, color: '#06FFA5' }
];

// Tab Navigation Component
const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'orders', icon: '📥', label: 'Orders', badge: 3 },
    { id: 'menu', icon: '🍲', label: 'Menu' },
    { id: 'feedback', icon: '💬', label: 'Reviews', badge: 2 },
    { id: 'analytics', icon: '📈', label: 'Analytics' },
    { id: 'profile', icon: '🎖️', label: 'Profile' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors relative ${
              activeTab === tab.id
                ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center space-x-2">
              <span className="text-base">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.badge && (
                <span className="bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[1.25rem] h-5 flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

// New Orders Tab Component
const NewOrdersTab = () => {
  const [orders, setOrders] = useState(mockNewOrders);

  const handleOrderAction = (orderId, action) => {
    setOrders(orders.filter(order => order.id !== orderId));
    // In real app, send API request here
    console.log(`Order ${orderId} ${action}`);
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          📥 New Orders ({orders.length})
        </h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          🔄 Auto-refresh every 30s
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📪</div>
          <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
            No new orders
          </h3>
          <p className="text-gray-400 dark:text-gray-500">
            New orders will appear here automatically
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    Order #{order.id}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {order.customerName} • {order.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600 dark:text-green-400">
                    ₹{order.total}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    📱 {order.customerPhone}
                  </p>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Items:</p>
                <div className="flex flex-wrap gap-1">
                  {order.items.map((item, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  📍 {order.deliveryAddress}
                </p>
              </div>

              <div className="flex space-x-2">
                <motion.button
                  onClick={() => handleOrderAction(order.id, 'accepted')}
                  className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ✅ Accept
                </motion.button>
                <motion.button
                  onClick={() => handleOrderAction(order.id, 'rejected')}
                  className="flex-1 bg-red-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  ❌ Reject
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

// Menu Management Tab Component
const MenuManagementTab = () => {
  const [menuItems, setMenuItems] = useState(mockMenuItems);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const toggleAvailability = (itemId) => {
    setMenuItems(menuItems.map(item =>
      item.id === itemId ? { ...item, isAvailable: !item.isAvailable } : item
    ));
  };

  const deleteItem = (itemId) => {
    setMenuItems(menuItems.filter(item => item.id !== itemId));
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          🍲 Menu Management
        </h2>
        <motion.button
          onClick={() => setShowAddForm(true)}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ➕ Add Dish
        </motion.button>
      </div>

      <div className="grid gap-4">
        {menuItems.map((item) => (
          <motion.div
            key={item.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4"
            layout
          >
            <div className="flex items-start space-x-4">
              <div className="text-4xl">{item.image}</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600 dark:text-green-400">
                      ₹{item.price}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      ⏱️ {item.prepTime}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      item.isAvailable 
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                    }`}>
                      {item.isAvailable ? '✅ Available' : '❌ Unavailable'}
                    </span>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-xs font-medium">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <motion.button
                      onClick={() => toggleAvailability(item.id)}
                      className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-1 rounded"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      🔄
                    </motion.button>
                    <motion.button
                      onClick={() => setEditingItem(item)}
                      className="text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 p-1 rounded"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      ✏️
                    </motion.button>
                    <motion.button
                      onClick={() => deleteItem(item.id)}
                      className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      🗑️
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Customer Feedback Tab Component
const CustomerFeedbackTab = () => {
  const averageRating = mockFeedback.reduce((sum, feedback) => sum + feedback.rating, 0) / mockFeedback.length;

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          💬 Customer Reviews
        </h2>
        <div className="text-right">
          <div className="flex items-center space-x-1">
            <span className="text-2xl">⭐</span>
            <span className="font-bold text-lg text-gray-800 dark:text-white">
              {averageRating.toFixed(1)}
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {mockFeedback.length} reviews
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {mockFeedback.map((feedback) => (
          <motion.div
            key={feedback.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {feedback.customerName}
                </h3>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < feedback.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {feedback.date}
              </p>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-3">
              "{feedback.comment}"
            </p>

            <div className="flex flex-wrap gap-1">
              {feedback.orderItems.map((item, index) => (
                <span
                  key={index}
                  className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs px-2 py-1 rounded"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Analytics Tab Component
const AnalyticsTab = () => {
  const totalSales = mockEarningsData.reduce((sum, day) => sum + day.sales, 0);
  const totalOrders = mockEarningsData.reduce((sum, day) => sum + day.orders, 0);
  const avgOrderValue = totalSales / totalOrders;

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white">
        📈 Earnings & Analytics
      </h2>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
          <div className="text-2xl mb-2">💰</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Weekly Sales</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-400">₹{totalSales}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
          <div className="text-2xl mb-2">📦</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Total Orders</p>
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{totalOrders}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
          <div className="text-2xl mb-2">📊</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Avg Order</p>
          <p className="text-xl font-bold text-orange-600 dark:text-orange-400">₹{Math.round(avgOrderValue)}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
          <div className="text-2xl mb-2">⭐</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Rating</p>
          <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">4.7</p>
        </div>
      </div>

      {/* Sales Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          📈 Weekly Sales Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockEarningsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: 'none', 
                borderRadius: '8px',
                color: '#F9FAFB'
              }} 
            />
            <Line 
              type="monotone" 
              dataKey="sales" 
              stroke="#F97316" 
              strokeWidth={3}
              dot={{ fill: '#F97316', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Popular Dishes */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            🏆 Popular Dishes
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={mockPopularDishes}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {mockPopularDishes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            📊 Daily Orders
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockEarningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Bar dataKey="orders" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// Profile Tab Component
const ProfileTab = () => {
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white">
        🎖️ Vendor Profile
      </h2>

      {/* Profile Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-3xl text-white">
            🍴
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Maharaja Street Foods
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              📍 FC Road, Pune • ⭐ 4.7 (234 reviews)
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              🕐 Open: 10:00 AM - 11:00 PM
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <p className="text-xl font-bold text-green-600 dark:text-green-400">₹15,200</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Monthly Earnings</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-blue-600 dark:text-blue-400">198</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Total Orders</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-orange-600 dark:text-orange-400">2.5k</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-purple-600 dark:text-purple-400">95%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Success Rate</p>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          🏆 Authentic Mumbai street food experience in Pune! Serving the most delicious 
          vada pav, pani puri, and other street delicacies for over 15 years. 
          Family recipe passed down through generations with the freshest ingredients.
        </p>
      </div>

      {/* Certifications */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          🏅 Certifications & Badges
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">🛡️</div>
            <p className="font-medium text-green-800 dark:text-green-300">Food Safety</p>
            <p className="text-xs text-green-600 dark:text-green-400">FSSAI Certified</p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">⚡</div>
            <p className="font-medium text-blue-800 dark:text-blue-300">Fast Delivery</p>
            <p className="text-xs text-blue-600 dark:text-blue-400">Avg 15 min</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 text-center">
            <div className="text-3xl mb-2">⭐</div>
            <p className="font-medium text-yellow-800 dark:text-yellow-300">Top Rated</p>
            <p className="text-xs text-yellow-600 dark:text-yellow-400">4.7+ Rating</p>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          📸 Food Gallery
        </h3>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {['🥪', '🥟', '🍛', '🥤', '🍜', '🌶️'].map((emoji, index) => (
            <div
              key={index}
              className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg flex items-center justify-center text-3xl hover:scale-105 transition-transform cursor-pointer"
            >
              {emoji}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Vendor Dashboard Component
const VendorDashboard = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('orders');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  // Render active tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'orders':
        return <NewOrdersTab />;
      case 'menu':
        return <MenuManagementTab />;
      case 'feedback':
        return <CustomerFeedbackTab />;
      case 'analytics':
        return <AnalyticsTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <NewOrdersTab />;
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors ${isDarkMode ? 'dark' : ''}`}>
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={() => onNavigate && onNavigate('welcome')}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              ←
            </motion.button>
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">
              🍴 Vendor Dashboard
            </h1>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Status Indicator */}
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Online</span>
            </div>
            
            {/* Dark Mode Toggle */}
            <motion.button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </motion.button>

            {/* Notifications */}
            <motion.button
              className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔔
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="pb-6"
        >
          {renderTabContent()}
        </motion.div>
      </AnimatePresence>

      {/* Quick Actions Floating Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
      >
        <motion.button
          className="bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setActiveTab('orders')}
        >
          ⚡
        </motion.button>
      </motion.div>
    </div>
  );
};

// PropTypes
VendorDashboard.propTypes = {
  onNavigate: PropTypes.func
};

TabNavigation.propTypes = {
  activeTab: PropTypes.string.isRequired,
  onTabChange: PropTypes.func.isRequired
};

export default VendorDashboard;