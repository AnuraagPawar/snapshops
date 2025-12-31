import React from 'react';

const Returns = () => {
    return (
        <div className="bg-white min-h-screen font-sans py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Returns & Replacements</h1>

                <div className="bg-blue-50 border border-blue-100 p-6 rounded-lg mb-10 flex items-start gap-4">
                    <div className="text-2xl">📦</div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">Start a Return</h3>
                        <p className="text-gray-600 mb-4">Select the items you want to return from your recent orders.</p>
                        <a href="/orders" className="bg-snapshop-yellow px-6 py-2 rounded-lg font-bold hover:bg-snapshop-orange transition-colors inline-block">
                            Go to Your Orders
                        </a>
                    </div>
                </div>

                <div className="space-y-8">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">Return Policy</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Items shipped from SnapShop.in can be returned within 30 days of receipt of shipment in most cases. Some products have different policies or requirements associated with them.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">Refunds</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Once we receive your return, a refund is issued to the original payment method (or to your SnapShop Balance) within 5-7 business days.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">Replacements</h2>
                        <p className="text-gray-600 leading-relaxed">
                            If you received a damaged or defective item, we’ll ship you a replacement of the exact same item. If you want to exchange an item for a different size or color, you can return it and place a new order.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Returns;
