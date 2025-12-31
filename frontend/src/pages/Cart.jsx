import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const navigate = useNavigate();
  const [state, dispatch] = useCart();
  const { cartItems } = state;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  const updateQty = (id, qty) => {
    if (qty === 0) {
      removeFromCart(id);
    } else {
      dispatch({ type: 'ADD', payload: { ...cartItems.find(x => x.product === id), qty } });
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row gap-8">

        {/* Left: Cart Items */}
        <div className="flex-grow bg-white p-6 shadow-sm rounded-lg">
          <div className="border-b border-gray-200 pb-4 mb-6 flex justify-between items-end">
            <h1 className="text-3xl font-medium text-gray-800">Shopping Cart</h1>
            <span className="text-sm text-gray-500 hidden md:block">Price</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold text-gray-700 mb-2">Your SnapShop Cart is empty.</h2>
              <p className="text-gray-500 mb-6">Check out your wishlist or browse today's deals.</p>
              <Link to="/" className="bg-snapshop-default hover:bg-snapshop-light_blue text-white px-6 py-2 rounded-full font-bold transition-colors">Start Shopping</Link>
            </div>
          ) : (
            <div className="space-y-8">
              {cartItems.map((item) => (
                <div key={item.product} className="flex flex-col md:flex-row gap-6 border-b border-gray-100 pb-6 last:border-0">
                  <div className="w-full md:w-48 h-48 flex-shrink-0 bg-gray-50 rounded-lg p-2 flex items-center justify-center">
                    <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                  </div>

                  <div className="flex-grow">
                    <Link to={`/product/${item.product}`} className="text-xl font-medium text-gray-800 hover:text-snapshop-default hover:underline line-clamp-2 mb-2">
                      {item.name}
                    </Link>
                    <div className="text-sm text-green-600 font-bold mb-2">In stock</div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <span className="bg-snapshop-default text-white text-xs px-2 py-0.5 rounded">Prime</span>
                      <span>Eligible for FREE Shipping</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
                        <button className="px-3 py-1 hover:bg-gray-200" onClick={() => updateQty(item.product, item.qty - 1)}>-</button>
                        <span className="px-2 font-medium">{item.qty}</span>
                        <button className="px-3 py-1 hover:bg-gray-200" onClick={() => updateQty(item.product, item.qty + 1)}>+</button>
                      </div>
                      <span className="text-gray-300">|</span>
                      <button onClick={() => removeFromCart(item.product)} className="text-snapshop-link hover:underline text-sm font-medium">Delete</button>
                      <span className="text-gray-300">|</span>
                      <button className="text-snapshop-link hover:underline text-sm font-medium">Save for later</button>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-2xl text-gray-900">₹{item.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="text-right text-xl mt-6 pt-4 border-t border-gray-100">
              Subtotal ({itemCount} items): <span className="font-bold text-gray-900">₹{subtotal.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Right: Checkout Box */}
        {cartItems.length > 0 && (
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white p-6 shadow-sm rounded-lg mb-6 sticky top-24">
              <div className="text-xl mb-6">
                Subtotal ({itemCount} items): <span className="font-bold block text-2xl mt-1">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 mb-6 bg-green-50 p-3 rounded border border-green-100 text-green-800 text-sm">
                <span className="text-lg">✅</span>
                <span>Your order qualifies for FREE Delivery.</span>
              </div>
              <div className="flex items-center gap-2 mb-6">
                <input type="checkbox" id="gift" className="rounded text-snapshop-default focus:ring-snapshop-default w-4 h-4" />
                <label htmlFor="gift" className="text-sm text-gray-700">This order contains a gift</label>
              </div>
              <button
                className="w-full bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold rounded-lg py-3 shadow-md transition-all transform hover:scale-105"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Buy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
