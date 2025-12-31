import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [cartState] = useCart();

  const cartCount = cartState?.cartItems?.reduce((acc, item) => acc + item.qty, 0) || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?keyword=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/products");
    }
  };

  const isActive = (slug) => location.search.includes(`category=${slug}`);

  const navClass = (slug) =>
    `py-3 text-sm font-medium border-b-2 transition-all ${isActive(slug)
      ? "border-snapshop-yellow text-snapshop-yellow font-bold"
      : "border-transparent text-slate-600 hover:text-snapshop-yellow hover:border-snapshop-yellow/50"
    }`;

  return (
    <header className="sticky top-0 z-50 font-sans shadow-md bg-snapshop-default">
      {/* ---------- TOP NAV ---------- */}
      <div className="max-w-[1500px] mx-auto flex items-center p-4 gap-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 group">
          <span className="text-3xl font-bold tracking-tighter text-white group-hover:text-snapshop-yellow transition-colors">
            SnapShop
          </span>
        </Link>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex-grow flex h-12 rounded-lg overflow-hidden bg-white shadow-sm border border-transparent focus-within:border-snapshop-yellow focus-within:ring-2 focus-within:ring-snapshop-yellow/50 transition-all"
        >
          <button className="px-4 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <input
            type="text"
            placeholder="Search for products..."
            className="flex-grow p-2 text-slate-700 outline-none bg-transparent placeholder-slate-400 font-medium"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-snapshop-yellow hover:bg-snapshop-orange px-6 text-white font-bold transition-colors">
            Search
          </button>
        </form>

        {/* ACCOUNT DROPDOWN FIXED */}
        <div className="relative group cursor-pointer">

          {/* Trigger wrapped INSIDE group so hover never breaks */}
          {/* Trigger wrapped INSIDE group so hover never breaks */}
          <Link to={user ? "/account" : "/login"} className="flex items-center gap-2 hover:text-snapshop-yellow transition-colors">
            <div className="text-right hidden sm:block">
              <span className="block text-xs text-snapshop-light_blue font-medium">
                {user ? `Hello, ${user.name}` : "Welcome"}
              </span>
              <span className="block text-sm font-bold text-white group-hover:text-snapshop-yellow">
                Account & Lists
              </span>
            </div>

            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white group-hover:text-snapshop-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>

          {/* Dropdown Menu */}
          <div className="absolute hidden group-hover:block bg-white text-slate-900 right-0 top-full w-48 p-4 rounded-lg shadow-xl border border-snapshop-gray mt-2 z-50">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="block bg-snapshop-yellow text-white text-center rounded-md py-2 font-bold hover:bg-snapshop-orange transition-colors shadow-sm mb-2"
                >
                  Sign In
                </Link>
                <p className="text-xs text-center text-slate-500">
                  New customer?{" "}
                  <Link className="text-snapshop-yellow hover:underline font-bold" to="/register">
                    Start here
                  </Link>
                </p>
              </>
            ) : (
              <>
                <Link to="/account" className="block px-4 py-2 text-sm text-slate-700 hover:bg-snapshop-light_blue hover:text-snapshop-yellow transition-colors">
                  Your Account
                </Link>
                <Link to="/orders" className="block px-4 py-2 text-sm text-slate-700 hover:bg-snapshop-light_blue hover:text-snapshop-yellow transition-colors">
                  Your Orders
                </Link>
                <button
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-snapshop-light_blue rounded-md transition-colors text-sm font-medium text-slate-700"
                >
                  Sign Out
                </button>
              </>
            )}
          </div>
        </div>

        {/* Returns & Orders Link */}
        <Link to="/orders" className="hidden sm:block text-white hover:text-snapshop-yellow transition-colors">
          <span className="block text-xs text-snapshop-light_blue font-medium">Returns</span>
          <span className="block text-sm font-bold">& Orders</span>
        </Link>

        {/* Cart */}
        <Link to="/cart" className="flex items-center gap-3 hover:text-snapshop-yellow transition-colors relative group">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white group-hover:text-snapshop-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-snapshop-yellow text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-snapshop-default">
              {cartCount}
            </span>
          </div>
          <span className="font-bold text-white group-hover:text-snapshop-yellow hidden sm:block">Cart</span>
        </Link>
      </div>

      {/* ---------- CATEGORY NAV ---------- */}
      <div className="bg-snapshop-light_blue border-t border-snapshop-gray">
        <div className="max-w-[1500px] mx-auto flex items-center gap-8 px-4 overflow-x-auto whitespace-nowrap scrollbar-hide">

          <div className="relative group z-50">
            <Link to="/products" className="py-2 text-sm font-bold text-snapshop-link flex items-center gap-2 hover:text-snapshop-yellow transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              All Categories
            </Link>

            <div className="absolute left-0 top-full w-56 bg-white shadow-xl rounded-b-lg border border-snapshop-gray hidden group-hover:block overflow-hidden py-2">
              {[
                "Mobiles", "Fashion", "Electronics", "Home", "Beauty",
                "Books", "Toys", "Sports", "Automotive", "Office"
              ].map((cat) => (
                <Link
                  key={cat}
                  to={`/products?category=${cat.toLowerCase()}`}
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-snapshop-light_blue hover:text-snapshop-yellow transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div className="h-4 w-px bg-snapshop-gray"></div>

          <Link to="/products?category=best-sellers" className={navClass("best-sellers")}>Best Sellers</Link>
          <Link to="/products?category=toys" className={navClass("toys")}>Toys</Link>
          <Link to="/products?category=fashion" className={navClass("fashion")}>Fashion</Link>
          <Link to="/products?category=electronics" className={navClass("electronics")}>Electronics</Link>
          <Link to="/products?category=prime" className={navClass("prime")}>Prime</Link>
          <Link to="/products?category=home" className={navClass("home")}>Home & Kitchen</Link>
          <Link to="/products?category=beauty" className={navClass("beauty")}>Beauty</Link>
          <Link to="/products?category=books" className={navClass("books")}>Books</Link>
          <Link to="/products?category=sports" className={navClass("sports")}>Sports</Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
