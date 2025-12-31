import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-snapshop-default text-white font-sans mt-auto">
      <div
        className="bg-slate-700 hover:bg-slate-600 text-center py-4 text-sm cursor-pointer transition-colors font-medium"
        onClick={scrollToTop}
      >
        Back to top
      </div>

      <div className="bg-snapshop-default py-12 border-b border-gray-700">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-8 text-center md:text-left">

          {/* Column 1 */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg mb-6">Get to Know Us</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white hover:underline transition-colors">About SnapShop</Link></li>
              <li><Link to="/careers" className="hover:text-white hover:underline transition-colors">Careers</Link></li>
              <li><Link to="/press" className="hover:text-white hover:underline transition-colors">Press Releases</Link></li>
              <li><Link to="/science" className="hover:text-white hover:underline transition-colors">SnapShop Science</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-lg mb-6">Let Us Help You</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/account" className="hover:text-white hover:underline transition-colors">Your Account</Link></li>
              <li><Link to="/orders" className="hover:text-white hover:underline transition-colors">Your Orders</Link></li>
              <li><Link to="/shipping" className="hover:text-white hover:underline transition-colors">Shipping Rates & Policies</Link></li>
              <li><Link to="/returns" className="hover:text-white hover:underline transition-colors">Returns & Replacements</Link></li>
              <li><Link to="/help" className="hover:text-white hover:underline transition-colors">Help Centre</Link></li>
            </ul>
          </div>

        </div>
      </div>

      <div className="bg-snapshop-default py-8 text-center border-t border-gray-800">
        <div className="flex justify-center items-center gap-2 mb-6">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white hover:text-gray-200 transition-colors">
            SnapShop<span className="text-snapshop-orange text-sm">.in</span>
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400 px-4 mb-4">
          <Link to="/conditions" className="hover:text-white cursor-pointer transition-colors">Conditions of Use</Link>
          <Link to="/privacy" className="hover:text-white cursor-pointer transition-colors">Privacy Notice</Link>
          <Link to="/ads" className="hover:text-white cursor-pointer transition-colors">Interest-Based Ads</Link>
        </div>

        <div className="text-xs text-gray-500">
          © 2024-{new Date().getFullYear()}, SnapShop.in, Inc. or its affiliates
        </div>
      </div>
    </footer>
  );
};

export default Footer;
