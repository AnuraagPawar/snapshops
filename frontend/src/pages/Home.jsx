import React from 'react';
import { useAuth } from '../context/AuthContext';
import HeroSlider from '../components/HeroSlider';
import CategoryGrid from '../components/CategoryGrid';
import ProductCarousel from '../components/ProductCarousel';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="bg-snapshop-background min-h-screen pb-10">
      {/* Hero Section */}
      <HeroSlider />

      {/* Categories - Overlapping the slider slightly for that premium look */}
      <CategoryGrid />

      {/* Product Sections */}
      <div className="space-y-8 mt-6">
        <ProductCarousel title="Best Sellers" category={null} />
        <ProductCarousel title="Top Deals in Electronics" category="Electronics" />
        <ProductCarousel title="Refresh Your Wardrobe" category="Fashion" />
        <ProductCarousel title="Home & Kitchen Essentials" category="Home" />
        <ProductCarousel title="Beauty & Personal Care" category="Beauty" />
        <ProductCarousel title="Sports & Outdoors" category="Sports" />
        <ProductCarousel title="Books for You" category="Books" />
      </div>

      {/* Bottom Banner or Call to Action could go here */}
      {!user && (
        <div className="max-w-[1500px] mx-auto px-4 mt-8 mb-8">
          <div className="bg-white p-8 rounded shadow-sm text-center">
            <h2 className="text-2xl font-bold mb-2">See personalized recommendations</h2>
            <button className="bg-snapshop-yellow w-full md:w-64 py-2 rounded-md font-bold text-sm shadow-sm hover:bg-snapshop-orange transition-colors text-white">Sign in</button>
            <div className="text-xs mt-2">New customer? <a href="/register" className="text-snapshop-link hover:underline">Start here.</a></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
