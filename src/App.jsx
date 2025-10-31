/*
 * StreetEats - Main App Component
 * Integrates all regional explorers and manages navigation
 */

import React, { useCallback, useEffect, useState } from 'react';
import NorthStatesExplorer from './components/NorthStatesExplorer';
import SouthStatesExplorer from './components/SouthStatesExplorer';
import WestStatesExplorer from './components/WestStatesExplorer';
import EastStatesExplorer from './components/EastStatesExplorer';
import WelcomeLanding from './components/WelcomeLanding';
import AuthComponent from './components/AuthComponent';
import UserDashboard from './components/UserDashboard';
import CartPage from './components/CartPage';
import OrderConfirmation from './components/OrderConfirmation';
import { AUTH_TOKEN_STORAGE_KEY } from './services/apiClient';
import { fetchUserProfile, logout as logoutService } from './services/authService';
import { createOrder } from './services/orderService';
import { getDiscountStatus, updateDiscountStatus } from './services/discountService';

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [pageData, setPageData] = useState(null);
  const [cart, setCart] = useState([]);
  const [authToken, setAuthToken] = useState(() => localStorage.getItem(AUTH_TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [freeFirstOrder, setFreeFirstOrder] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Navigation handler
  const handleNavigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) {
      setPageData(data);
    }
  };

  // Add item to cart
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      if (prevCart.length > 0 && product.vendorId && prevCart[0].vendorId && prevCart[0].vendorId !== product.vendorId) {
        alert('StreetEats currently supports orders from one vendor at a time. Please checkout or clear your cart before ordering from another vendor.');
        return prevCart;
      }

      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove item from cart
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  // Update item quantity in cart
  const handleUpdateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const loadDiscountStatus = useCallback(async () => {
    if (!authToken) {
      setFreeFirstOrder(false);
      return;
    }

    try {
      const status = await getDiscountStatus();
      setFreeFirstOrder(Boolean(status));
    } catch (error) {
      console.error('Failed to fetch discount status', error);
    }
  }, [authToken]);

  useEffect(() => {
    const initializeAuth = async () => {
      if (!authToken) {
        setInitializing(false);
        return;
      }

      try {
        const profile = await fetchUserProfile();
        setUser(profile);
        await loadDiscountStatus();
      } catch (error) {
        console.error('Failed to load profile', error);
        localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
        setAuthToken(null);
        setUser(null);
        setFreeFirstOrder(false);
      } finally {
        setInitializing(false);
      }
    };

    initializeAuth();
  }, [authToken, loadDiscountStatus]);

  useEffect(() => {
    const handleDiscountAwarded = async () => {
      if (!authToken) {
        alert('Log in to claim your 100% discount reward!');
        return;
      }

      try {
        await updateDiscountStatus(true);
        await loadDiscountStatus();
      } catch (error) {
        console.error('Failed to update discount status', error);
      }
    };

    const handleOrderCreated = () => {
      if (authToken) {
        loadDiscountStatus();
      }
    };

    window.addEventListener('free-first-order-awarded', handleDiscountAwarded);
    window.addEventListener('streeteats-order-created', handleOrderCreated);

    return () => {
      window.removeEventListener('free-first-order-awarded', handleDiscountAwarded);
      window.removeEventListener('streeteats-order-created', handleOrderCreated);
    };
  }, [authToken, loadDiscountStatus]);

  const handleAuthSuccess = async (authResponse) => {
    if (!authResponse) {
      return;
    }

    if (authResponse.token) {
      setAuthToken(authResponse.token);
    }

    if (authResponse.user) {
      setUser(authResponse.user);
      setFreeFirstOrder(Boolean(authResponse.user.freeFirstOrder));
    } else {
      await loadDiscountStatus();
    }

    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    logoutService();
    setAuthToken(null);
    setUser(null);
    setCart([]);
    setFreeFirstOrder(false);
    setCurrentPage('landing');
  };

  const handlePlaceOrder = async () => {
    if (!user || !authToken) {
      setPageData({ mode: 'login' });
      setCurrentPage('auth');
      return;
    }

    if (cart.length === 0) {
      return;
    }

    const hasUnavailableItems = cart.some((item) => !item.vendorId);
    if (hasUnavailableItems) {
      alert('Some dishes in your cart are not yet available for online ordering. Please remove them and choose items from live StreetEats vendors.');
      return;
    }

    const primaryVendorId = cart[0].vendorId;
    const mixedVendors = cart.some((item) => item.vendorId !== primaryVendorId);

    if (mixedVendors) {
      alert('Please place separate orders for each vendor.');
      return;
    }

    setIsPlacingOrder(true);

    try {
      const orderPayload = {
        vendorId: primaryVendorId,
        items: cart.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.image || '',
          description: item.description || '',
        })),
        discountApplied: freeFirstOrder,
        guessedIngredients: [],
        discountPercentage: freeFirstOrder ? 100 : 0,
      };

      await createOrder(orderPayload);

      if (freeFirstOrder) {
        await updateDiscountStatus(false);
        setFreeFirstOrder(false);
      }

      setCart([]);
      window.dispatchEvent(new Event('streeteats-order-created'));
      alert('Order placed successfully!');
      setCurrentPage('dashboard');
    } catch (error) {
      console.error('Failed to place order', error);
      const message = error.response?.data?.message || 'Failed to place order. Please try again.';
      alert(message);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (initializing) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-600 dark:text-gray-300">
        Loading StreetEats...
      </div>
    );
  }

  // Enhanced renderCurrentPage function
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <WelcomeLanding onGetStarted={handleNavigate} />;

      case 'auth':
        return (
          <AuthComponent
            mode={pageData?.mode || 'login'}
            onSuccess={handleAuthSuccess}
            onModeSwitch={handleNavigate}
          />
        );

      case 'dashboard':
        return (
          <UserDashboard
            user={user}
            isAuthenticated={Boolean(user && authToken)}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onLogout={handleLogout}
            freeFirstOrder={freeFirstOrder}
            refreshDiscount={loadDiscountStatus}
          />
        );

      case 'north-explorer':
        return (
          <NorthStatesExplorer
            user={user}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            cart={cart}
          />
        );

      case 'south-explorer':
        return (
          <SouthStatesExplorer
            user={user}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            cart={cart}
          />
        );

      case 'west-explorer':
        return (
          <WestStatesExplorer
            user={user}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            cart={cart}
          />
        );

      case 'east-explorer':
        return (
          <EastStatesExplorer
            user={user}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            cart={cart}
          />
        );

      case 'cart':
        return (
          <CartPage
            cart={cart}
            onNavigate={handleNavigate}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onPlaceOrder={handlePlaceOrder}
            isPlacingOrder={isPlacingOrder}
            freeFirstOrder={freeFirstOrder}
          />
        );

      case 'order-confirmation':
        return (
          <OrderConfirmation
            order={pageData?.order}
            onBackToHome={() => handleNavigate('dashboard')}
          />
        );

      default:
        return <WelcomeLanding onGetStarted={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {renderCurrentPage()}
    </div>
  );
};

export default App;