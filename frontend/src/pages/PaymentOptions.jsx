import React from 'react';

const PaymentOptions = () => {
    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 font-sans">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Payment Options</h1>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h2 className="font-bold text-lg mb-4">Credit & Debit Cards</h2>
                    <div className="border rounded-lg p-4 flex items-center justify-between bg-gray-50">
                        <div className="flex items-center gap-4">
                            <div className="text-2xl">💳</div>
                            <div>
                                <div className="font-bold">Visa ending in 4242</div>
                                <div className="text-sm text-gray-500">Expires 12/28</div>
                            </div>
                        </div>
                        <button className="text-red-600 font-medium text-sm hover:underline">Remove</button>
                    </div>
                    <div className="mt-6">
                        <button className="text-snapshop-link font-bold hover:underline flex items-center gap-2">
                            <span className="text-xl">+</span> Add a payment method
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default PaymentOptions;
