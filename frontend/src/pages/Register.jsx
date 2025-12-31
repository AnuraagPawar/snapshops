import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../components/Auth.css';

const Register = () => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, mobile, email, password);
      alert("Registration successful! Please sign in.");
      navigate('/login');
    } catch (error) {
      console.error("Registration error:", error);
      alert(error.response?.data?.message || "Registration failed");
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
        <h1 className="text-2xl font-semibold mb-4 text-gray-800">Create Account</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">Your name</label>
            <input
              type="text"
              id="name"
              placeholder="First and last name"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="mobile" className="text-sm font-medium text-gray-700">Mobile number</label>
            <input
              type="tel"
              id="mobile"
              placeholder="Mobile number"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent outline-none transition-all"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              placeholder="At least 6 characters"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-snapshop-yellow focus:border-transparent outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="text-xs text-gray-500 mt-1">
              Passwords must be at least 6 characters.
            </div>
          </div>
          <button type="submit" className="w-full bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold py-2 rounded shadow-md transition-colors">
            Verify mobile number
          </button>
        </form>

        <div className="mt-6 text-xs text-gray-600 leading-relaxed">
          By creating an account or logging in, you agree to SnapShop's <a href="#" className="text-snapshop-link hover:underline">Conditions of Use</a> and <a href="#" className="text-snapshop-link hover:underline">Privacy Notice</a>.
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">Already have an account?</p>
          <Link to="/login" className="text-snapshop-link font-semibold hover:underline">
            Sign in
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

export default Register;
