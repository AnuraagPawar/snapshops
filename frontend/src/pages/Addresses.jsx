import React from 'react';
import { useAuth } from '../context/AuthContext';

const Addresses = () => {
    const { user } = useAuth();

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 font-sans">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Addresses</h1>
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Add Address Card */}
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer transition-colors h-64">
                        <span className="text-4xl mb-2">+</span>
                        <span className="font-bold">Add Address</span>
                    </div>
                    {/* Mock Address */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm relative h-64">
                        <div className="absolute top-4 right-4 text-xs font-bold text-gray-400">Default</div>
                        <h3 className="font-bold text-lg mb-2">{user?.name || 'User'}</h3>
                        <p className="text-gray-600">123, Tech Park</p>
                        <p className="text-gray-600">Bangalore, 560001</p>
                        <p className="text-gray-600">India</p>
                        <p className="text-gray-600 mt-2">Phone: 9999999999</p>
                        <div className="absolute bottom-6 left-6 flex gap-4 text-sm font-medium text-snapshop-link">
                            <button className="hover:underline">Edit</button>
                            <button className="hover:underline">Remove</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Addresses;
