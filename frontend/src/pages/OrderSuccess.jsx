import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import api from '../services/api';

const OrderSuccess = () => {
    const { id } = useParams();
    const location = useLocation();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (location.state?.order) {
            console.log("Using order data from navigation state");
            setOrder(location.state.order);
            setLoading(false);
            return;
        }

        const fetchOrder = async () => {
            console.log('Fetching order with ID:', id);
            if (!id) {
                setError("Invalid Order ID");
                setLoading(false);
                return;
            }
            try {
                const { data } = await api.get(`/orders/${id}`);
                console.log('Order data received:', data);
                if (!data) throw new Error("Order data is empty");
                setOrder(data);
                console.log('Order state updated successfully');
            } catch (err) {
                console.error("Error fetching order:", err);
                setError(err.response?.data?.message || err.message || "Failed to load order");
            } finally {
                setLoading(false);
                console.log('Loading complete');
            }
        };
        fetchOrder();
    }, [id, location.state]);

    console.log('Current state - Loading:', loading, 'Order:', order, 'Error:', error);

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-snapshop-default"></div>
        </div>
    );

    if (error) return (
        <div className="bg-gray-50 min-h-screen">
            <div className="text-center py-20 text-xl text-red-600">Error: {error}</div>
        </div>
    );

    if (!order) return (
        <div className="bg-gray-50 min-h-screen">
            <div className="text-center py-20 text-xl">Order not found.</div>
        </div>
    );

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4">
            <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
                {/* Header */}
                <div className="bg-snapshop-default text-white p-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">Order Placed Successfully!</h1>
                        <p className="text-indigo-100">Thank you for shopping with SnapShop.</p>
                    </div>
                    <div className="text-right">
                        <div className="text-sm opacity-80">Order ID</div>
                        <div className="font-mono font-bold">{order._id}</div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    <div className="flex flex-col md:flex-row justify-between mb-8 gap-6">
                        <div>
                            <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Shipping Address</h3>
                            <div className="font-medium text-gray-800">
                                {order.shippingAddress?.address}<br />
                                {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}<br />
                                {order.shippingAddress?.country}<br />
                                Phone: {order.shippingAddress?.phone}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2">Payment Method</h3>
                            <div className="font-medium text-gray-800">
                                {order.paymentMethod}
                            </div>
                            <div className={`mt-2 inline-block px-2 py-1 rounded text-xs font-bold ${order.isPaid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {order.isPaid ? 'PAID' : 'PAYMENT PENDING'}
                            </div>
                        </div>
                    </div>

                    {/* Items Table */}
                    <div className="border rounded-lg overflow-hidden mb-8">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-4 text-sm font-medium text-gray-500">Item</th>
                                    <th className="p-4 text-sm font-medium text-gray-500 text-center">Qty</th>
                                    <th className="p-4 text-sm font-medium text-gray-500 text-right">Price</th>
                                    <th className="p-4 text-sm font-medium text-gray-500 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {order.orderItems?.map((item, index) => (
                                    <tr key={index}>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded flex-shrink-0">
                                                    <img src={item.image || 'https://via.placeholder.com/40'} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                                                </div>
                                                <span className="font-medium text-gray-800 line-clamp-1">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-center text-gray-600">{item.qty}</td>
                                        <td className="p-4 text-right text-gray-600">₹{item.price}</td>
                                        <td className="p-4 text-right font-medium text-gray-800">₹{item.price * item.qty}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Summary */}
                    <div className="flex justify-end">
                        <div className="w-full md:w-1/2 space-y-2">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{order.itemsPrice?.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span>₹{order.shippingPrice?.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax</span>
                                <span>₹{order.taxPrice?.toLocaleString()}</span>
                            </div>
                            <div className="border-t pt-2 mt-2 flex justify-between font-bold text-xl text-snapshop-default">
                                <span>Total</span>
                                <span>₹{order.totalPrice?.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-6 border-t border-gray-100 text-center">
                    <Link to="/" className="inline-block bg-snapshop-default hover:bg-snapshop-light_blue text-white font-bold py-2 px-6 rounded-full transition-colors">
                        Continue Shopping
                    </Link>
                    <div className="mt-4 text-xs text-gray-400">
                        Need help? Contact support@snapshop.in
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
