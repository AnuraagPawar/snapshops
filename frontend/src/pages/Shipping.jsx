import React from 'react';

const Shipping = () => {
    return (
        <div className="bg-white min-h-screen font-sans py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-gray-800">Shipping Rates & Policies</h1>

                <div className="prose max-w-none text-gray-600">
                    <p className="mb-6">
                        SnapShop is committed to delivering your orders as quickly and efficiently as possible. We partner with top logistics providers to ensure your package arrives safely.
                    </p>

                    <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">Shipping Speeds and Charges</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse mb-8">
                            <thead>
                                <tr className="bg-gray-100 border-b border-gray-200">
                                    <th className="p-4 font-bold">Shipping Option</th>
                                    <th className="p-4 font-bold">Delivery Time</th>
                                    <th className="p-4 font-bold">Cost</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr>
                                    <td className="p-4">Standard Delivery</td>
                                    <td className="p-4">3-5 Business Days</td>
                                    <td className="p-4">Free on orders over ₹500</td>
                                </tr>
                                <tr>
                                    <td className="p-4">Two-Day Delivery</td>
                                    <td className="p-4">2 Business Days</td>
                                    <td className="p-4">₹40 per item</td>
                                </tr>
                                <tr>
                                    <td className="p-4">One-Day Delivery</td>
                                    <td className="p-4">1 Business Day</td>
                                    <td className="p-4">₹100 per item</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">International Shipping</h2>
                    <p className="mb-4">
                        We currently ship to over 100 countries worldwide. International shipping rates vary based on destination and package weight. Customs duties and taxes may apply and are the responsibility of the recipient.
                    </p>

                    <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">Tracking Your Order</h2>
                    <p className="mb-4">
                        Once your order ships, you will receive a confirmation email with a tracking number. You can also track your package in the <a href="/orders" className="text-snapshop-link hover:underline">Your Orders</a> section.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Shipping;
