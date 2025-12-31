import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Account = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
                    <p className="text-gray-600 mb-6">You need to be logged in to view your account.</p>
                    <Link to="/login" className="bg-snapshop-yellow px-6 py-2 rounded-lg font-bold hover:bg-snapshop-orange transition-colors">
                        Sign In
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 font-sans">
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Your Account</h1>
                    <button onClick={handleLogout} className="text-red-600 hover:text-red-800 font-medium">
                        Sign Out
                    </button>
                </div>

                {/* Profile Details Section */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8 flex items-center gap-6">
                    <div className="w-20 h-20 bg-snapshop-default rounded-full flex items-center justify-center text-white text-3xl font-bold">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-sm text-gray-400 mt-1">Member since {new Date().getFullYear()}</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Orders */}
                    <Link to="/orders" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center gap-4">
                        <div className="bg-orange-100 p-3 rounded-full text-2xl">📦</div>
                        <div>
                            <h2 className="font-bold text-lg text-gray-800">Your Orders</h2>
                            <p className="text-sm text-gray-500">Track, return, or buy things again</p>
                        </div>
                    </Link>

                    {/* Login & Security */}
                    <Link to="/account/security" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-2xl">🔒</div>
                        <div>
                            <h2 className="font-bold text-lg text-gray-800">Login & Security</h2>
                            <p className="text-sm text-gray-500">Edit name, email, and password</p>
                        </div>
                    </Link>

                    {/* Addresses */}
                    <Link to="/account/addresses" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-full text-2xl">📍</div>
                        <div>
                            <h2 className="font-bold text-lg text-gray-800">Your Addresses</h2>
                            <p className="text-sm text-gray-500">Edit addresses for orders</p>
                        </div>
                    </Link>

                    {/* Payment Options */}
                    <Link to="/account/payment" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center gap-4">
                        <div className="bg-purple-100 p-3 rounded-full text-2xl">💳</div>
                        <div>
                            <h2 className="font-bold text-lg text-gray-800">Payment Options</h2>
                            <p className="text-sm text-gray-500">Edit or add payment methods</p>
                        </div>
                    </Link>

                    {/* Contact Us */}
                    <Link to="/help" className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 flex items-center gap-4">
                        <div className="bg-yellow-100 p-3 rounded-full text-2xl">🎧</div>
                        <div>
                            <h2 className="font-bold text-lg text-gray-800">Contact Us</h2>
                            <p className="text-sm text-gray-500">Contact our customer service</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Account;
