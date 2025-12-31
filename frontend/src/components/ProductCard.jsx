import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductImage } from "../utils/imageUtils";
import { useToast } from "../context/ToastContext";

const ProductCard = ({ product }) => {
  const [, dispatch] = useCart();
  const { showToast } = useToast();
  const [imgIndex, setImgIndex] = useState(0);
  const intervalRef = useRef(null);

  if (!product) return null;

  const normalizedImages = Array.isArray(product.images)
    ? product.images
      .map((img) => (typeof img === "string" ? img : img?.url))
      .filter(Boolean)
    : [];

  const displayedImage = normalizedImages[imgIndex] || getProductImage(product);

  const startSlide = () => {
    if (normalizedImages.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % normalizedImages.length);
    }, 1000);
  };

  const stopSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    setImgIndex(0);
  };

  useEffect(() => {
    return () => intervalRef.current && clearInterval(intervalRef.current);
  }, []);

  const price = product.price || 0;
  const original = product.originalPrice || Math.round(price * 1.15);
  const discountPercent =
    original > price
      ? Math.round(((original - price) / original) * 100)
      : 0;

  const addToCart = (e) => {
    e.preventDefault();
    dispatch({
      type: "ADD",
      payload: {
        product: product._id,
        name: product.name,
        price: price,
        image: displayedImage,
        countInStock: product.countInStock,
        qty: 1,
      },
    });
    showToast("Added to Cart!");
  };

  return (
    <Link
      to={`/product/${product._id}`}
      onMouseEnter={startSlide}
      onMouseLeave={stopSlide}
      className="block bg-white border border-gray-200 rounded-lg overflow-hidden 
                 hover:shadow-xl transition-all duration-300 hover:-translate-y-1
                 flex flex-col"
    >
      {/* IMAGE */}
      <div className="relative pt-[100%] bg-gray-50 overflow-hidden">
        <img
          src={displayedImage}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover p-3
                     transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {product.isPrime && (
          <div className="absolute top-2 left-2 bg-snapshop-yellow px-2 py-1 rounded text-xs font-bold text-white shadow">
            PRIME
          </div>
        )}

        {product.countInStock === 0 && (
          <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            Out of Stock
          </div>
        )}
      </div>

      {/* INFO */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-gray-900 text-sm md:text-base font-medium mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* rating */}
        <div className="flex items-center gap-2 mb-2 text-sm">
          <div className="flex text-snapshop-orange">
            {"⭐".repeat(Math.round(product.rating || 0))}
            <span className="text-gray-300">
              {"⭐".repeat(5 - Math.round(product.rating || 0))}
            </span>
          </div>
          <span className="text-xs text-snapshop-link">
            ({product.numReviews || 0})
          </span>
        </div>

        {/* PRICE */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-xs">₹</span>
            <span className="text-xl md:text-2xl font-semibold text-gray-900">
              {price.toLocaleString()}
            </span>

            {original > price && (
              <>
                <span className="text-xs line-through text-gray-500">
                  ₹{original.toLocaleString()}
                </span>
                <span className="text-xs text-green-600">
                  {discountPercent}% off
                </span>
              </>
            )}
          </div>

          <div className="text-xs text-gray-600 mt-2">
            Prime delivery by <span className="font-semibold">Tomorrow</span>
          </div>

          <button
            onClick={addToCart}
            disabled={product.countInStock === 0}
            className={`w-full mt-3 py-2 rounded-full text-sm font-bold transition-colors ${product.countInStock > 0
              ? "bg-snapshop-yellow hover:bg-snapshop-orange text-white"
              : "bg-gray-200 text-gray-400"
              }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
