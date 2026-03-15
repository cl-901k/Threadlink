import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import './index.css';

// Import Pages
import Home from './pages/Home/Home';
import Shop from './pages/Shop/Shop';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import Account from './pages/Account/Account';
import SellerDashboard from './pages/SellerDashboard/SellerDashboard';
import Analytics from './pages/SellerDashboard/Analytics/Analytics';
import Products from './pages/SellerDashboard/Products/Products';
import Orders from './pages/SellerDashboard/Orders/Orders';
import Reviews from './pages/SellerDashboard/Reviews/Reviews';
import Login from './pages/Auth/Login/Login.jsx';
import Register from './pages/Auth/Register/Register.jsx';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import NotFound from './pages/NotFound/NotFound';
import OrderConfirmation from './pages/OrderConfirmation/OrderConfirmation';


// Import Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PWAInstall from './components/common/PWAInstall';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Toaster position="top-right" />
           <div className="min-h-screen flex flex-col">
            <Navbar />
            <PWAInstall />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
                <Route path="/account" element={<Account />} />
                
                {/* Seller Routes */}
                <Route path="/seller" element={<SellerDashboard />} />
                <Route path="/seller/analytics" element={<Analytics />} />
                <Route path="/seller/products" element={<Products />} />
                <Route path="/seller/orders" element={<Orders />} />
                <Route path="/seller/reviews" element={<Reviews />} />
                
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
