import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import ProductCarousel from "../components/ProductCarousel";
import { getProductImage } from "../utils/imageUtils";
import { useToast } from "../context/ToastContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  const [, dispatch] = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setActiveImage(0);
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const addToCart = () => {
    dispatch({
      type: "ADD",
      payload: {
        product: product._id,
        name: product.name,
        price: product.price,
        image: getProductImage(product),
        countInStock: product.countInStock,
        qty,
      },
    });
    showToast("Added to Cart!");

  };

  const handleBuyNow = () => {
    dispatch({
      type: "ADD",
      payload: {
        product: product._id,
        name: product.name,
        price: product.price,
        image: getProductImage(product),
        countInStock: product.countInStock,
        qty,
      },
    });
    navigate("/checkout");
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-snapshop-orange"></div>
      </div>
    );

  if (!product)
    return (
      <div className="text-center py-10 text-gray-500">
        Product not found
      </div>
    );

  const mainImage = getProductImage(product);

  const gallery =
    product.images?.length > 0
      ? product.images.map((img) =>
        typeof img === "string" ? img : img.url
      )
      : [mainImage];

  const displayGallery =
    gallery.length < 3
      ? [...gallery, ...gallery, ...gallery].slice(0, 4)
      : gallery;

  return (
    <div className="bg-white min-h-screen pb-10">
      <div className="max-w-[1500px] mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* LEFT: IMAGE GALLERY */}
          <div className="lg:col-span-1 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto md:h-[500px] scrollbar-thin scrollbar-thumb-gray-300">
              {displayGallery.map((img, idx) => (
                <div
                  key={idx}
                  className={`border rounded p-1 cursor-pointer w-16 h-16 flex-shrink-0 flex items-center justify-center ${idx === activeImage
                    ? "border-snapshop-orange shadow-md ring-1 ring-snapshop-orange"
                    : "border-gray-200 hover:border-snapshop-orange"
                    }`}
                  onMouseEnter={() => setActiveImage(idx)}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>

            <div className="flex-grow flex items-center justify-center border border-gray-100 rounded p-4 h-[400px] md:h-[500px] relative group">
              <img
                src={displayGallery[activeImage]}
                alt={product.name}
                className="max-w-full max-h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>

          {/* MIDDLE: PRODUCT INFO */}
          <div className="lg:col-span-2">
            <h1 className="text-2xl md:text-3xl font-medium text-gray-900 mb-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4 border-b border-gray-200 pb-4">
              <div className="flex text-snapshop-orange text-sm">
                {"⭐".repeat(Math.round(product.rating || 0))}
                <span className="text-gray-300">
                  {"⭐".repeat(5 - Math.round(product.rating || 0))}
                </span>
              </div>
              <span className="text-snapshop-link text-sm hover:underline cursor-pointer">
                {product.numReviews} ratings
              </span>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-sm align-top relative top-1">₹</span>
                <span className="text-3xl font-medium text-gray-900">
                  {product.price.toLocaleString()}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Inclusive of all taxes
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold mb-2">About this item</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                {product.description
                  ?.split(". ")
                  .map(
                    (desc, idx) =>
                      desc && <li key={idx}>{desc}</li>
                  )}
              </ul>
            </div>
          </div>

          {/* RIGHT: BUY BOX */}
          <div className="lg:col-span-1">
            <div className="border border-gray-300 rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-medium text-gray-900 mb-2">
                ₹{product.price.toLocaleString()}
              </div>

              <div className="text-sm text-gray-600 mb-4">
                FREE delivery{" "}
                <span className="font-bold text-black">Tomorrow</span>. Details
              </div>

              <div className="text-lg text-green-700 font-medium mb-4">
                {product.countInStock > 0
                  ? "In stock"
                  : "Out of Stock"}
              </div>

              {product.countInStock > 0 && (
                <div className="mb-4">
                  <label className="block text-xs font-bold mb-1">
                    Quantity:
                  </label>
                  <select
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="border border-gray-300 rounded shadow-sm p-1 text-sm bg-gray-50 focus:ring-snapshop-orange focus:border-snapshop-orange"
                  >
                    {[...Array(Math.min(10, product.countInStock)).keys()].map(
                      (x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      )
                    )}
                  </select>
                </div>
              )}

              <button
                onClick={addToCart}
                disabled={product.countInStock === 0}
                className={`w-full py-2 rounded-full shadow-sm text-sm mb-2 transition-all font-bold ${product.countInStock > 0
                  ? "bg-snapshop-yellow hover:bg-snapshop-orange border border-yellow-500 cursor-pointer text-white"
                  : "bg-gray-300 cursor-not-allowed"
                  }`}
              >
                Add to Cart
              </button>

              <button onClick={handleBuyNow}
                disabled={product.countInStock === 0}
                className={`w-full py-2 rounded-full shadow-sm text-sm mb-4 transition-all font-bold ${product.countInStock > 0
                  ? "bg-orange-400 hover:bg-orange-500 border border-orange-600 cursor-pointer text-white"
                  : "bg-gray-300 cursor-not-allowed"
                  }`}
              >
                Buy Now
              </button>

              <div className="text-xs text-gray-500 flex items-center gap-2 mb-4">
                <span className="text-gray-400">🔒</span> Secure
                transaction
              </div>

              <div className="text-xs text-gray-600">
                <div className="grid grid-cols-2 gap-1">
                  <span className="text-gray-500">Ships from</span>{" "}
                  <span>SnapShop</span>
                  <span className="text-gray-500">Sold by</span>{" "}
                  <span className="text-snapshop-link hover:underline cursor-pointer">
                    Appario Retail Private Ltd
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS CAROUSEL */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <ProductCarousel
            title="Related Products"
            category={product.category?.name || product.category}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
