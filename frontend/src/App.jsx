import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import OrderSuccess from './pages/OrderSuccess';
import About from './pages/About';
import Careers from './pages/Careers';
import Press from './pages/Press';
import Science from './pages/Science';
import Account from './pages/Account';
import Orders from './pages/Orders';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import Help from './pages/Help';
import Addresses from './pages/Addresses';
import LoginSecurity from './pages/LoginSecurity';
import PaymentOptions from './pages/PaymentOptions';
import ConditionsOfUse from './pages/ConditionsOfUse';
import PrivacyNotice from './pages/PrivacyNotice';
import InterestBasedAds from './pages/InterestBasedAds';
import './components/SnapShopNavbar.css';

import ScrollToTop from './components/ScrollToTop';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  return (
    <ToastProvider>
      <div className="flex flex-col min-h-screen bg-snapshop-background font-sans">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/order-success/:id" element={<OrderSuccess />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/press" element={<Press />} />
            <Route path="/science" element={<Science />} />
            <Route path="/account" element={<Account />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/returns" element={<Returns />} />
            <Route path="/account/addresses" element={<Addresses />} />
            <Route path="/account/security" element={<LoginSecurity />} />
            <Route path="/account/payment" element={<PaymentOptions />} />
            <Route path="/conditions" element={<ConditionsOfUse />} />
            <Route path="/privacy" element={<PrivacyNotice />} />
            <Route path="/ads" element={<InterestBasedAds />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
