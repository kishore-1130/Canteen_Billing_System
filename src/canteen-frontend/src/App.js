import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import DashboardView from './components/DashboardView';
import OrdersPanel from './components/OrdersPanel';
import FullMenu from './components/FullMenu';
import MenuCard from './components/MenuCard';
import Cart from './components/Cart';
import Receipt from './components/Receipt';
import PaymentPage from './components/PaymentPage';
import AuthPage from './components/AuthPage';
import ProfilePage from './components/ProfilePage';
import AdminDashboard from './components/AdminDashboard';
import MyOrders from './components/MyOrders';
import Favorites from './components/Favorites';

const App = () => {
  // 1. GLOBAL STATE
  const [user, setUser] = useState(() => {
    // Check local storage on initial load
    const savedUser = localStorage.getItem('canteenUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Keep local storage in sync with user state
  useEffect(() => {
    if (user) {
      localStorage.setItem('canteenUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('canteenUser');
    }
  }, [user]);
  const [view, setView] = useState('MENU'); // 'MENU' | 'CART' | 'PROFILE'
  const [cart, setCart] = useState([]);
  const [orderResponse, setOrderResponse] = useState(null);
  const [message, setMessage] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);

  const [menuItems, setMenuItems] = useState([
    { itemId: 1, name: "Ghee Dosai", price: 50, category: "Breakfast", type: "veg", inStock: true },
    { itemId: 2, name: "Ghee Podi Dosai", price: 50 },
    { itemId: 3, name: "Idli (2 Nos)", price: 55 },
    { itemId: 4, name: "Kal Dosai", price: 19 },
    { itemId: 5, name: "Masala Dosai", price: 30 },
    { itemId: 6, name: "Masala Vadai", price: 45 },
    { itemId: 7, name: "Medhu Vadai", price: 10 },
    { itemId: 8, name: "Onion Dosai", price: 10 },
    { itemId: 9, name: "Onion Kal Dosai", price: 45 },
    { itemId: 10, name: "Onion Podi Dosai", price: 35 },
    { itemId: 11, name: "Parotta (2 Nos)", price: 50 },
    { itemId: 12, name: "Plain Dosai", price: 40 },
    { itemId: 13, name: "Podi Dosai", price: 35 },
    { itemId: 14, name: "Poori (2 Nos)", price: 40 },
    { itemId: 15, name: "Apple Juice (300 ml)", price: 65 },
    { itemId: 16, name: "Banana Lassi (300 ml)", price: 65 },
    { itemId: 17, name: "Grape Juice (300 ml)", price: 55 },
    { itemId: 18, name: "Lassi (300 ml)", price: 55 },
    { itemId: 19, name: "Lime Juice (300 ml)", price: 25 },
    { itemId: 20, name: "Lime Soda (300 ml)", price: 35 },
    { itemId: 21, name: "Mango Juice (300 ml)", price: 55 },
    { itemId: 22, name: "Mango Lassi (300 ml)", price: 65 },
    { itemId: 23, name: "Mango Milkshake (300 ml)", price: 65 },
    { itemId: 24, name: "Muskmelon Juice (300 ml)", price: 45 },
    { itemId: 25, name: "Orange Juice (300 ml)", price: 65 },
    { itemId: 26, name: "Pineapple Juice (300 ml)", price: 55 },
    { itemId: 27, name: "Rose Milk (300 ml)", price: 45 },
    { itemId: 28, name: "Watermelon Juice (300 ml)", price: 45 },
    { itemId: 29, name: "Chicken 65 (Bone)", price: 95 },
    { itemId: 30, name: "Chicken Fried Rice", price: 136 },
    { itemId: 31, name: "Chicken Kothu Parotta", price: 136 },
    { itemId: 32, name: "Chicken Manchurian", price: 136 },
    { itemId: 33, name: "Chicken Noodles", price: 136 },
    { itemId: 34, name: "Chilli Chicken", price: 136 },
    { itemId: 35, name: "Chilly Parotta", price: 125 },
    { itemId: 36, name: "Egg Podimas", price: 66 },
    { itemId: 37, name: "Egg Fried Rice", price: 33 },
    { itemId: 38, name: "Egg Kothu Parotta", price: 100 },
    { itemId: 39, name: "Egg Noodles", price: 95 },
    { itemId: 40, name: "Gobi 65", price: 100 },
    { itemId: 41, name: "Gobi Manchurian", price: 93 },
    { itemId: 42, name: "Veg Fried Rice", price: 93 },
    { itemId: 43, name: "Veg Noodles", price: 90 },
    { itemId: 44, name: "Aloo Samosa", price: 15 },
    { itemId: 45, name: "Bread Omelette", price: 45 },
    { itemId: 46, name: "Channa Masala", price: 45 },
    { itemId: 47, name: "Dhahi Puri", price: 45 },
    { itemId: 48, name: "Dhahi Samosa", price: 56 },
    { itemId: 49, name: "Masala Puri", price: 45 },
    { itemId: 50, name: "Mix Chaat", price: 55 },
    { itemId: 51, name: "Papdi Chaat", price: 45 },
    { itemId: 52, name: "Samosa Channa", price: 45 },
    { itemId: 53, name: "Chicken Biryani with Egg", price: 166 },
    { itemId: 54, name: "Chicken Cutlet", price: 25 },
    { itemId: 55, name: "Chicken Samosa", price: 25 },
    { itemId: 56, name: "Boost", price: 20 },
    { itemId: 57, name: "Coffee", price: 15 },
    { itemId: 58, name: "Horlicks", price: 20 },
    { itemId: 59, name: "Milk", price: 13 },
    { itemId: 60, name: "Tea", price: 12 },
    { itemId: 61, name: "Crunchy Chicken (1 Pc)", price: 85, category: "Snacks", type: "non-veg", inStock: true },
    { itemId: 62, name: "Crunchy Chicken (2 Pcs)", price: 165, category: "Snacks", type: "non-veg", inStock: true }
  ]);

  // 2. LOGIC HELPERS
  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (item) => {
    if (item.inStock === false) {
      setMessage("Sorry, this item is currently out of stock!");
      return;
    }

    setMessage("");
    const exists = cart.find(i => i.itemId === item.itemId);
    if (exists) {
      setCart(cart.map(i => i.itemId === item.itemId ? { ...i, quantity: i.quantity + 1 } : i));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.itemId === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.itemId !== id));

  const toggleFavorite = (item) => {
    if (favorites.includes(item.itemId)) {
      setFavorites(favorites.filter(id => id !== item.itemId));
    } else {
      setFavorites([...favorites, item.itemId]);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      setMessage("Error: Your cart is empty.");
      return;
    }
    setShowPayment(true);
  };

  const processOrderAfterPayment = async (method) => {
    const itemMap = {};
    cart.forEach(item => itemMap[item.itemId] = item.quantity);

    try {
      const res = await axios.post('http://localhost:8080/api/orders/place', {
        collegeId: user.collegeId,
        items: itemMap,
        paymentMethod: method
      });
      setOrderResponse(res.data);
      setCart([]);
      setShowPayment(false);
    } catch (err) {
      setMessage(err.response?.data || "Backend sync failed.");
      setShowPayment(false);
    }
  };

  // 3. CONDITIONAL RENDERING (The Router)

  // Step 1: Not Logged In
  if (!user) {
    return <AuthPage onLoginSuccess={(userData) => setUser(userData)} />;
  }

  // Step 2: Order Receipt View
  if (orderResponse) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Receipt order={orderResponse} onNewOrder={() => setOrderResponse(null)} />
      </div>
    );
  }

  // Step 3: Admin Dashboard View
  if (user?.role === 'ADMIN') {
    return (
      <AdminDashboard
        onLogout={() => setUser(null)}
        menuItems={menuItems}
        setMenuItems={setMenuItems}
      />
    );
  }

  // Step 4: Profile Page View
  if (view === 'PROFILE') {
    return (
      <ProfilePage
        user={user}
        onBack={() => setView('MENU')}
        onLogout={() => setUser(null)}
      />
    );
  }

  // Step 5: Main Canteen Dashboard (Default for Students)
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      <Sidebar currentView={view} onViewChange={setView} onLogout={() => setUser(null)} />

      {/* Main Center Area */}
      <div className="flex-1 ml-64 mr-80 flex flex-col min-h-screen relative">
        <TopNav
          user={user}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
          onViewChange={setView}
        />

        <main className="flex-grow w-full relative">
          {view === 'MENU' && (
            <DashboardView
              user={user}
              filteredItems={filteredItems}
              addToCart={addToCart}
              onViewChange={setView}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
              activeOrdersCount={2}
              totalOrdersCount={124}
            />
          )}

          {view === 'FULL_MENU' && (
            <FullMenu
              items={filteredItems}
              addToCart={addToCart}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}

          {view === 'ORDERS' && (
            <MyOrders />
          )}

          {view === 'FAVORITES' && (
            <Favorites
              items={menuItems}
              addToCart={addToCart}
              onViewChange={setView}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}

          {view === 'CART' && (
            <div className="max-w-6xl mx-auto p-4 md:p-8 w-full">
              <button
                onClick={() => setView('MENU')}
                className="mb-8 text-gray-500 hover:text-gray-900 font-medium flex items-center gap-2 transition"
              >
                &larr; Back to Dashboard
              </button>
              <Cart
                cartItems={cart}
                onRemove={removeFromCart}
                onUpdateQuantity={updateQuantity}
                onCheckout={handleCheckout}
                message={message}
                onViewChange={setView}
              />
            </div>
          )}
        </main>
      </div>

      {/* Right Sidebar */}
      <OrdersPanel />

      {/* Zomato-Style Sticky Bottom Cart (Only visible in FULL_MENU for this layout, or CART) */}
      {(view === 'FULL_MENU') && cart.length > 0 && (
        <div className="fixed bottom-0 left-64 right-80 p-6 z-50 pointer-events-none flex justify-center">
          <div className="w-full max-w-xl bg-orange-500 rounded-2xl shadow-2xl p-4 flex justify-between items-center text-white pointer-events-auto cursor-pointer hover:bg-orange-600 transition" onClick={() => setView('CART')}>
            <div>
              <p className="text-sm font-medium opacity-90">{cart.reduce((sum, item) => sum + item.quantity, 0)} Items</p>
              <p className="text-lg font-black block">₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</p>
            </div>
            <div className="flex items-center gap-2 font-bold text-lg">
              View Cart <span className="text-2xl">&rarr;</span>
            </div>
          </div>
        </div>
      )}

      {showPayment && (
        <PaymentPage
          totalAmount={cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
          onPaymentSuccess={processOrderAfterPayment}
          onCancel={() => setShowPayment(false)}
        />
      )}
    </div>
  );
};

export default App;