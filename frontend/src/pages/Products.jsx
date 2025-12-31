import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

const VALID_CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home",
  "Books",
  "Toys",
  "Beauty",
  "Sports",
  "Automotive",
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const keyword = query.get("keyword") || "";
  let category = query.get("category") || "";

  // filters
  const [priceRange, setPriceRange] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let url = `/products?pageSize=40&sort=${sort}`;

        if (keyword.trim() !== "")
          url += `&keyword=${encodeURIComponent(keyword)}`;

        if (category.trim() !== "")
          url += `&category=${encodeURIComponent(category)}`;

        const { data } = await api.get(url);
        setProducts(data.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword, category, sort]);

  // apply filters
  const filteredProducts = products.filter((product) => {
    if (priceRange) {
      if (product.price < priceRange[0] || product.price > priceRange[1])
        return false;
    }
    if (minRating > 0 && product.rating < minRating) return false;
    return true;
  });

  const updateCategory = (cat) => {
    navigate(`/products?category=${cat}`);
  };

  return (
    <div className="bg-white min-h-screen">

      {/* TOP INFO BAR */}
      <div className="border-b border-gray-200 shadow-sm p-2 mb-4">
        <div className="max-w-[1500px] mx-auto flex justify-between items-center text-sm">
          <span>
            Showing{" "}
            <strong>{filteredProducts.length}</strong> results for{" "}
            <span className="font-bold text-snapshop-orange">
              "{keyword || category || "All Products"}"
            </span>
          </span>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded p-1 bg-gray-100 text-xs cursor-pointer hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-snapshop-orange"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Avg. Customer Review</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* LAYOUT */}
      <div className="max-w-[1500px] mx-auto flex gap-4 px-4 pb-8">

        {/* SIDEBAR */}
        <div className="w-64 hidden md:block flex-shrink-0 bg-white rounded-xl shadow-md border border-snapshop-gray p-5 h-fit sticky top-24">

          {/* Delivery */}
          <div className="mb-6">
            <h3 className="font-bold text-sm mb-3 text-snapshop-default uppercase tracking-wide border-b border-snapshop-gray pb-1">Delivery Day</h3>
            <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-snapshop-yellow transition-colors">
              <input type="checkbox" className="accent-snapshop-yellow h-4 w-4" />
              <span className="text-slate-700">Get It by Tomorrow</span>
            </label>
          </div>

          {/* Category */}
          <div className="mb-6">
            <h3 className="font-bold text-sm mb-3 text-snapshop-default uppercase tracking-wide border-b border-snapshop-gray pb-1">Category</h3>
            <ul className="text-sm space-y-2">
              {VALID_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => updateCategory(cat)}
                    className={`w-full text-left transition-colors ${category === cat
                      ? "font-bold text-snapshop-yellow bg-snapshop-light_blue px-2 py-1 rounded-md"
                      : "text-slate-700 hover:text-snapshop-yellow hover:bg-snapshop-light_blue px-2 py-1 rounded-md"
                      }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <div className="mb-6">
            <h3 className="font-bold text-sm mb-3 text-snapshop-default uppercase tracking-wide border-b border-snapshop-gray pb-1">Price</h3>
            <ul className="text-sm space-y-2">
              {[
                { label: "Under ₹1,000", range: [0, 1000] },
                { label: "₹1,000 - ₹5,000", range: [1000, 5000] },
                { label: "₹5,000 - ₹10,000", range: [5000, 10000] },
                { label: "Over ₹10,000", range: [10000, 1000000] },
              ].map((item, idx) => (
                <li
                  key={idx}
                  onClick={() => setPriceRange(item.range)}
                  className="cursor-pointer text-slate-700 hover:text-snapshop-yellow hover:bg-snapshop-light_blue px-2 py-1 rounded-md transition-colors"
                >
                  {item.label}
                </li>
              ))}
              <li onClick={() => setPriceRange(null)} className="cursor-pointer text-snapshop-link font-medium hover:text-snapshop-yellow mt-2 px-2">
                Reset Price
              </li>
            </ul>
          </div>

          {/* Rating */}
          <div className="mb-2">
            <h3 className="font-bold text-sm mb-3 text-snapshop-default uppercase tracking-wide border-b border-snapshop-gray pb-1">Avg. Customer Review</h3>
            <ul className="text-sm space-y-2">
              {[4, 3, 2, 1].map((star) => (
                <li
                  key={star}
                  onClick={() => setMinRating(star)}
                  className="cursor-pointer flex items-center gap-2 text-slate-700 hover:bg-snapshop-light_blue px-2 py-1 rounded-md transition-colors"
                >
                  <span className="text-snapshop-yellow text-base">{"⭐".repeat(star)}</span>
                  <span className="text-xs">& Up</span>
                </li>
              ))}
              <li
                onClick={() => setMinRating(0)}
                className="cursor-pointer text-snapshop-link font-medium hover:text-snapshop-yellow mt-2 px-2"
              >
                Reset Rating
              </li>
            </ul>
          </div>

        </div>

        {/* PRODUCT GRID */}
        <div className="flex-grow">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-snapshop-orange"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-10 text-gray-500">
                  No products found.
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Products;
