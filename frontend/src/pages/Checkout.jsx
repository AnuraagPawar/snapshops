import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Checkout = () => {
    const [step, setStep] = useState(1);
    const [state, dispatch] = useCart();
    const { cartItems } = state;
    const { user } = useAuth();
    const navigate = useNavigate();

    const [address, setAddress] = useState({
        address: '123, Tech Park',
        city: 'Bangalore',
        postalCode: '560001',
        country: 'India',
        phone: '9999999999'
    });

    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
    const [paymentDetails, setPaymentDetails] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        upiId: ''
    });
    const [errors, setErrors] = useState({});

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = subtotal > 500 ? 0 : 40;
    const taxPrice = subtotal * 0.18;
    const totalPrice = subtotal + shippingPrice + taxPrice;

    const validateAddress = () => {
        const newErrors = {};
        if (!address.address || address.address.trim().length < 5) {
            newErrors.address = 'Address must be at least 5 characters';
        }
        if (!address.city || address.city.trim().length < 2) {
            newErrors.city = 'City is required';
        }
        if (!address.postalCode || !/^\d{6}$/.test(address.postalCode)) {
            newErrors.postalCode = 'Postal code must be 6 digits';
        }
        if (!address.phone || !/^\d{10}$/.test(address.phone)) {
            newErrors.phone = 'Phone must be 10 digits';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validatePayment = () => {
        const newErrors = {};
        if (paymentMethod === 'Card') {
            if (!paymentDetails.cardNumber || !/^\d{16}$/.test(paymentDetails.cardNumber.replace(/\s/g, ''))) {
                newErrors.cardNumber = 'Card number must be 16 digits';
            }
            if (!paymentDetails.expiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentDetails.expiry)) {
                newErrors.expiry = 'Expiry must be MM/YY format';
            }
            if (!paymentDetails.cvv || !/^\d{3,4}$/.test(paymentDetails.cvv)) {
                newErrors.cvv = 'CVV must be 3-4 digits';
            }
        } else if (paymentMethod === 'UPI') {
            if (!paymentDetails.upiId || !/^[\w.]+@[\w]+$/.test(paymentDetails.upiId)) {
                newErrors.upiId = 'Invalid UPI ID format (e.g., user@upi)';
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = async () => {
        if (!user) {
            alert("Please sign in to place an order.");
            navigate('/login?redirect=checkout');
            return;
        }

        if (!validateAddress()) {
            alert('Please fix address errors before proceeding');
            setStep(1);
            return;
        }

        if (!validatePayment()) {
            alert('Please fix payment errors before proceeding');
            setStep(2);
            return;
        }

        try {
            const orderData = {
                orderItems: cartItems.map(item => ({
                    product: item.product,
                    name: item.name,
                    image: item.image,
                    price: item.price,
                    qty: item.qty
                })),
                shippingAddress: address,
                paymentMethod,
                itemsPrice: subtotal,
                taxPrice,
                shippingPrice,
                totalPrice
            };

            const response = await api.post('/orders', orderData);
            const newOrderId = response.data._id;

            const fullOrder = await api.get(`/orders/${newOrderId}`);

            dispatch({ type: 'CLEAR' });

            navigate(`/order-success/${fullOrder.data._id}`, { state: { order: fullOrder.data } });

        } catch (error) {
            console.error("Error placing order:", error);
            const msg = error.response?.data?.message || "Failed to place order. Please try again.";
            alert(`Error: ${msg}`);
        }
    };


    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <div className="bg-white border-b border-gray-200 p-4 flex justify-between items-center shadow-sm">
                <Link to="/" className="flex items-center gap-1">
                    <span className="text-2xl font-bold tracking-tighter text-snapshop-default">SnapShop</span>
                    <span className="text-sm pt-1 text-snapshop-orange">.in</span>
                </Link>
                <h1 className="text-2xl font-medium text-gray-700">Checkout</h1>
                <div className="text-gray-500 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    Secure
                </div>
            </div>

            <div className="max-w-5xl mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-8">
                <div className="flex-grow space-y-4">
                    <div className={`bg-white border rounded-lg shadow-sm overflow-hidden ${step === 1 ? 'border-snapshop-default ring-1 ring-snapshop-default' : 'border-gray-200'}`}>
                        <div className={`p-4 flex gap-4 cursor-pointer ${step === 1 ? 'bg-gray-50 border-b border-gray-200' : ''}`} onClick={() => setStep(1)}>
                            <span className={`font-bold text-lg w-6 ${step > 1 ? 'text-green-600' : ''}`}>{step > 1 ? '✓' : '1'}</span>
                            <h3 className="font-bold text-lg">Select a delivery address</h3>
                        </div>
                        {step === 1 && (
                            <div className="p-6 bg-white">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <input type="text" placeholder="Full Name" className="border p-2 rounded" defaultValue={user?.name} />
                                    <div>
                                        <input type="text" placeholder="Phone" className={`border p-2 rounded w-full ${errors.phone ? 'border-red-500' : ''}`} value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} />
                                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                    </div>
                                    <div className="md:col-span-2">
                                        <input type="text" placeholder="Address" className={`border p-2 rounded w-full ${errors.address ? 'border-red-500' : ''}`} value={address.address} onChange={e => setAddress({ ...address, address: e.target.value })} />
                                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                                    </div>
                                    <div>
                                        <input type="text" placeholder="City" className={`border p-2 rounded w-full ${errors.city ? 'border-red-500' : ''}`} value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} />
                                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                                    </div>
                                    <div>
                                        <input type="text" placeholder="Postal Code" className={`border p-2 rounded w-full ${errors.postalCode ? 'border-red-500' : ''}`} value={address.postalCode} onChange={e => setAddress({ ...address, postalCode: e.target.value })} />
                                        {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
                                    </div>
                                </div>
                                <button className="bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold rounded-lg px-6 py-2 shadow-sm transition-colors" onClick={() => { if (validateAddress()) setStep(2); }}>
                                    Use this address
                                </button>
                            </div>
                        )}
                    </div>

                    <div className={`bg-white border rounded-lg shadow-sm overflow-hidden ${step === 2 ? 'border-snapshop-default ring-1 ring-snapshop-default' : 'border-gray-200'}`}>
                        <div className={`p-4 flex gap-4 cursor-pointer ${step === 2 ? 'bg-gray-50 border-b border-gray-200' : ''}`} onClick={() => setStep(2)}>
                            <span className={`font-bold text-lg w-6 ${step > 2 ? 'text-green-600' : ''}`}>{step > 2 ? '✓' : '2'}</span>
                            <h3 className="font-bold text-lg">Select a payment method</h3>
                        </div>
                        {step === 2 && (
                            <div className="p-6 bg-white space-y-4">
                                <label className={`flex flex-col border p-4 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'Card' ? 'border-snapshop-default bg-indigo-50' : 'hover:bg-gray-50'}`}>
                                    <div className="flex items-center gap-3">
                                        <input type="radio" name="payment" value="Card" checked={paymentMethod === 'Card'} onChange={() => setPaymentMethod('Card')} className="text-snapshop-default focus:ring-snapshop-default" />
                                        <span className="font-bold">Credit or Debit Card</span>
                                        <span className="ml-auto text-2xl">💳</span>
                                    </div>
                                    {paymentMethod === 'Card' && (
                                        <div className="mt-4 grid grid-cols-2 gap-4 pl-7">
                                            <div className="col-span-2">
                                                <input type="text" placeholder="Card Number" className={`border p-2 rounded w-full ${errors.cardNumber ? 'border-red-500' : ''}`} value={paymentDetails.cardNumber} onChange={e => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })} />
                                                {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                                            </div>
                                            <div>
                                                <input type="text" placeholder="MM/YY" className={`border p-2 rounded w-full ${errors.expiry ? 'border-red-500' : ''}`} value={paymentDetails.expiry} onChange={e => setPaymentDetails({ ...paymentDetails, expiry: e.target.value })} />
                                                {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                                            </div>
                                            <div>
                                                <input type="text" placeholder="CVV" className={`border p-2 rounded w-full ${errors.cvv ? 'border-red-500' : ''}`} value={paymentDetails.cvv} onChange={e => setPaymentDetails({ ...paymentDetails, cvv: e.target.value })} />
                                                {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                                            </div>
                                        </div>
                                    )}
                                </label>
                                <label className={`flex flex-col border p-4 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'UPI' ? 'border-snapshop-default bg-indigo-50' : 'hover:bg-gray-50'}`}>
                                    <div className="flex items-center gap-3">
                                        <input type="radio" name="payment" value="UPI" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} className="text-snapshop-default focus:ring-snapshop-default" />
                                        <span className="font-bold">UPI / Net Banking</span>
                                        <span className="ml-auto text-xl">📱</span>
                                    </div>
                                    {paymentMethod === 'UPI' && (
                                        <div className="mt-4 pl-7">
                                            <input type="text" placeholder="Enter UPI ID (e.g. user@upi)" className={`border p-2 rounded w-full ${errors.upiId ? 'border-red-500' : ''}`} value={paymentDetails.upiId} onChange={e => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })} />
                                            {errors.upiId && <p className="text-red-500 text-xs mt-1">{errors.upiId}</p>}
                                        </div>
                                    )}
                                </label>
                                <label className={`flex items-center gap-3 border p-4 rounded-lg cursor-pointer transition-colors ${paymentMethod === 'Cash on Delivery' ? 'border-snapshop-default bg-indigo-50' : 'hover:bg-gray-50'}`}>
                                    <input type="radio" name="payment" value="Cash on Delivery" checked={paymentMethod === 'Cash on Delivery'} onChange={() => setPaymentMethod('Cash on Delivery')} className="text-snapshop-default focus:ring-snapshop-default" />
                                    <span className="font-bold">Cash on Delivery / Pay on Delivery</span>
                                    <span className="ml-auto text-xl">💵</span>
                                </label>
                                <button className="bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold rounded-lg px-6 py-2 shadow-sm transition-colors mt-2" onClick={() => { if (validatePayment()) setStep(3); }}>
                                    Use this payment method
                                </button>
                            </div>
                        )}
                    </div>

                    <div className={`bg-white border rounded-lg shadow-sm overflow-hidden ${step === 3 ? 'border-snapshop-default ring-1 ring-snapshop-default' : 'border-gray-200'}`}>
                        <div className={`p-4 flex gap-4 cursor-pointer ${step === 3 ? 'bg-gray-50 border-b border-gray-200' : ''}`} onClick={() => setStep(3)}>
                            <span className="font-bold text-lg w-6">3</span>
                            <h3 className="font-bold text-lg">Items and delivery</h3>
                        </div>
                        {step === 3 && (
                            <div className="p-6 bg-white">
                                <div className="space-y-4 mb-6">
                                    {cartItems.map((item) => (
                                        <div key={item.product} className="flex gap-4 border p-4 rounded-lg hover:shadow-sm transition-shadow">
                                            <div className="w-20 h-20 flex-shrink-0 bg-gray-100 p-2 rounded">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-800">{item.name}</h4>
                                                <div className="text-snapshop-light_blue font-bold">₹{item.price.toLocaleString()}</div>
                                                <div className="text-green-600 text-sm font-medium">In Stock</div>
                                                <div className="text-sm text-gray-500">Qty: {item.qty}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button onClick={handlePlaceOrder} className="bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold rounded-lg px-8 py-3 shadow-md w-full md:w-auto transition-all transform hover:scale-105">
                                    Place your order
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="w-full md:w-80 flex-shrink-0">
                    <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24 shadow-sm">
                        <button onClick={handlePlaceOrder} className="w-full bg-snapshop-yellow hover:bg-snapshop-orange text-white font-bold rounded-lg py-3 shadow-md mb-4 transition-all transform hover:scale-105">
                            Place your order
                        </button>
                        <div className="text-xs text-gray-500 text-center mb-4 border-b border-gray-200 pb-4">
                            By placing your order, you agree to SnapShop's <a href="#" className="text-snapshop-link hover:underline">privacy notice</a> and <a href="#" className="text-snapshop-link hover:underline">conditions of use</a>.
                        </div>
                        <h3 className="font-bold text-lg mb-4 text-gray-800">Order Summary</h3>
                        <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Items:</span>
                                <span>₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Delivery:</span>
                                <span>₹{shippingPrice.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax (18%):</span>
                                <span>₹{taxPrice.toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="border-t border-gray-200 my-4 pt-4 flex justify-between font-bold text-xl text-snapshop-light_blue">
                            <span>Order Total:</span>
                            <span>₹{totalPrice.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
