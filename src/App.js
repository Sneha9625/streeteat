import React, { useState, useEffect } from 'react';
import AuthPage from './components/AuthPage';
import WelcomeLanding from './components/WelcomeLanding';
import Dashboard from './components/Dashboard';
import VendorDetailPage from './components/VendorDetailPage';
import IngredientGuessingGame from './components/IngredientGuessingGame';
import CartCheckout from './components/CartCheckout';
import OrderConfirmation from './components/OrderConfirmation';
import RegionalCuisineExplorer from './components/RegionalCuisineExplorer';
import NorthStatesExplorer from './components/NorthStatesExplorer';
import SouthStatesExplorer from './components/SouthStatesExplorer';
import WestStatesExplorer from './components/WestStatesExplorer';
import EastStatesExplorer from './components/EastStatesExplorer';
import CollaboratorsPage from './components/CollaboratorsPage';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [user, setUser] = useState(null);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [showGame, setShowGame] = useState(false);
  const [cart, setCart] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);

  // Load persisted data
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedCart = localStorage.getItem('cart');
    const savedDiscounts = localStorage.getItem('discounts');
    
    console.log('App useEffect - savedUser:', savedUser);
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      console.log('Setting currentPage to collaborators for existing user');
      setCurrentPage('collaborators'); // Go to collaborators page first for logged-in users
    } else {
      console.log('No saved user, setting currentPage to welcome');
      setCurrentPage('welcome'); // Go to welcome page for new users
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    if (savedDiscounts) {
      setDiscounts(JSON.parse(savedDiscounts));
    }
  }, []);

  // Persist cart changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Persist discount changes
  useEffect(() => {
    localStorage.setItem('discounts', JSON.stringify(discounts));
  }, [discounts]);

  const handleLogin = (userData, isSignup = false) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    // Redirect to collaborators page after signup, dashboard after login
    setCurrentPage(isSignup ? 'collaborators' : 'dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setDiscounts([]);
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    localStorage.removeItem('discounts');
    setCurrentPage('welcome'); // Go back to welcome page after logout
  };

  const handleNavigation = (page, data = null) => {
    if (page === 'vendor' && data?.vendorId) {
      setSelectedVendor(data.vendorId);
    }
    setCurrentPage(page);
  };

  const handleOpenGame = () => {
    setShowGame(true);
  };

  const handleCloseGame = () => {
    setShowGame(false);
  };

  // Handle get started actions from welcome page
  const handleGetStarted = (action) => {
    if (action === 'login' || action === 'signup') {
      setCurrentPage('auth');
    }
  };

  // Cart management functions
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const updateCartQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== itemId));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Game completion handler
  const handleGameComplete = (won, score) => {
    if (won && user?.userType === 'tourist') {
      const newDiscount = {
        id: Date.now(),
        percentage: 20,
        code: 'TOURIST20',
        validUntil: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
        reason: 'Tourist Game Winner',
        autoApply: true
      };
      setDiscounts(prev => [...prev, newDiscount]);
    }
    setShowGame(false);
  };

  // Get active discounts for cart
  const getActiveDiscounts = () => {
    return discounts.filter(discount => discount.validUntil > Date.now());
  };

  // Handle authentication success
  const handleAuthSuccess = (authData) => {
    console.log('handleAuthSuccess called with:', authData);
    const userData = authData.user;
    const isSignup = authData.type === 'signup' || authData.isSignup || false;
    console.log('isSignup:', isSignup, 'userData:', userData);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    // Always redirect to collaborators page first (before dashboard)
    console.log('Redirecting to collaborators page');
    setCurrentPage('collaborators');
  };

  const renderCurrentPage = () => {
    console.log('renderCurrentPage called with currentPage:', currentPage);
    switch (currentPage) {
      case 'welcome':
        return <WelcomeLanding onGetStarted={handleGetStarted} onNavigate={handleNavigation} />;
      
      case 'auth':
        return <AuthPage onNavigate={handleNavigation} onAuthSuccess={handleAuthSuccess} />;
      
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            onNavigate={handleNavigation}
            onLogout={handleLogout}
          />
        );
      
      case 'collaborators':
        return (
          <CollaboratorsPage
            onNavigate={handleNavigation}
          />
        );
      
      case 'vendor':
        return (
          <VendorDetailPage
            vendorId={selectedVendor}
            user={user}
            onNavigate={handleNavigation}
            onAddToCart={addToCart}
            cart={cart}
            activeDiscounts={getActiveDiscounts()}
          />
        );
      
      case 'northStates':
        return (
          <NorthStatesExplorer
            user={user}
            onNavigate={handleNavigation}
            onAddToCart={addToCart}
            cart={cart}
          />
        );
      
      case 'south-explorer':
        return (
          <SouthStatesExplorer
            user={user}
            onNavigate={handleNavigation}
            onAddToCart={addToCart}
            cart={cart}
          />
        );
      
      case 'west-explorer':
        return (
          <WestStatesExplorer
            user={user}
            onNavigate={handleNavigation}
            onAddToCart={addToCart}
            cart={cart}
          />
        );
      
      case 'east-explorer':
        return (
          <EastStatesExplorer
            user={user}
            onNavigate={handleNavigation}
            onAddToCart={addToCart}
            cart={cart}
          />
        );
      
      case 'cart':
        return (
          <CartCheckout
            user={user}
            cart={cart}
            onUpdateQuantity={updateCartQuantity}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            onNavigate={handleNavigation}
            activeDiscounts={getActiveDiscounts()}
            onOrderComplete={(order) => {
              setCurrentOrder(order);
              setCurrentPage('orderConfirmation');
            }}
          />
        );

      case 'orderConfirmation':
        return (
          <OrderConfirmation
            order={currentOrder}
            onBackToHome={() => handleNavigation('dashboard')}
          />
        );
      
      default:
        return <WelcomeLanding onGetStarted={handleGetStarted} onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
      
      {/* Ingredient Guessing Game Modal */}
      {showGame && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <IngredientGuessingGame
              onGameComplete={handleGameComplete}
              onClose={handleCloseGame}
              user={user}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;