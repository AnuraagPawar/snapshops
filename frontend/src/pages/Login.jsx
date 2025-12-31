import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../components/Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get('redirect') || '/';
      navigate(redirect);
    } catch (error) {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <Link to="/" className="nav-logo-link">
          <span className="snapshop-logo-text">SnapShop</span>
        </Link>
      </div>

      <div className="auth-card shadow-lg">
        <h1 className="text-2xl font-semibold mb-4 text-gray-800">Sign in</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email or mobile phone number</label>
            <input
              type="text"
              id="email"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
              <a href="#" className="text-xs text-snapshop-link hover:underline">Forgot Password?</a>
            </div>
            <input
              type="password"
              id="password"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold py-2 rounded shadow-md transition-colors">
            Sign in
          </button>
        </form>

        <div className="mt-6 text-xs text-gray-600 leading-relaxed">
          By continuing, you agree to SnapShop's <a href="#" className="text-snapshop-link hover:underline">Conditions of Use</a> and <a href="#" className="text-snapshop-link hover:underline">Privacy Notice</a>.
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">Don't have an account?</p>
          <Link to="/register" className="text-snapshop-link font-semibold hover:underline">
            Sign up now
          </Link>
        </div>
      </div>

      <div className="auth-footer mt-8 text-center text-xs text-gray-500">
        <div className="flex justify-center gap-4 mb-2">
          <a href="#" className="hover:underline">Conditions of Use</a>
          <a href="#" className="hover:underline">Privacy Notice</a>
          <a href="#" className="hover:underline">Help</a>
        </div>
        <p>© 1996-2025, SnapShop.com, Inc. or its affiliates</p>
      </div>
    </div>
  );
};

export default Login;
