import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/myorders');
                setOrders(data);
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        } else {
            setLoading(false);
        }
    }, [user]);

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
                    <Link to="/login" className="bg-snapshop-yellow px-6 py-2 rounded-lg font-bold">Sign In</Link>
                </div>
            </div>
        );
    }

    if (loading) return <div className="p-10 text-center">Loading orders...</div>;

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-4 font-sans">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Orders</h1>

                {orders.length === 0 ? (
                    <div className="bg-white p-10 rounded-lg shadow-sm text-center">
                        <p className="text-gray-600 mb-4">You haven't placed any orders yet.</p>
                        <Link to="/" className="bg-snapshop-yellow px-6 py-2 rounded-lg font-bold hover:bg-snapshop-orange transition-colors">Start Shopping</Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                                <div className="bg-gray-100 p-4 flex flex-col md:flex-row justify-between text-sm text-gray-600 gap-4">
                                    <div className="flex gap-8">
                                        <div>
                                            <div className="uppercase text-xs font-bold">Order Placed</div>
                                            <div>{new Date(order.createdAt).toLocaleDateString()}</div>
                                        </div>
                                        <div>
                                            <div className="uppercase text-xs font-bold">Total</div>
                                            <div>₹{order.totalPrice?.toLocaleString()}</div>
                                        </div>
                                        <div>
                                            <div className="uppercase text-xs font-bold">Ship To</div>
                                            <div className="text-snapshop-link hover:underline cursor-pointer">{user.name}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="uppercase text-xs font-bold">Order # {order._id}</div>
                                        <Link to={`/order-success/${order._id}`} className="text-snapshop-link hover:underline">View Order Details</Link>
                                    </div>
                                </div>

                                <div className="p-6">
                                    {(() => {
                                        const orderDate = new Date(order.createdAt);
                                        const now = new Date();
                                        const hoursSinceOrder = (now - orderDate) / (1000 * 60 * 60);

                                        let status = 'ordered';
                                        let statusText = 'Order Placed';
                                        let progressWidth = '25%';

                                        if (order.isDelivered || hoursSinceOrder > 72) {
                                            status = 'delivered';
                                            statusText = 'Order Delivered Successfully';
                                            progressWidth = '100%';
                                        } else if (hoursSinceOrder > 48) {
                                            status = 'shipped';
                                            statusText = 'Out for Delivery';
                                            progressWidth = '75%';
                                        } else if (hoursSinceOrder > 24) {
                                            status = 'packed';
                                            statusText = 'Packed and Ready to Ship';
                                            progressWidth = '50%';
                                        } else {
                                            status = 'ordered';
                                            statusText = 'Order Confirmed';
                                            progressWidth = '25%';
                                        }

                                        return (
                                            <>
                                                <h3 className="font-bold text-lg mb-4 text-gray-800">
                                                    {statusText}
                                                </h3>

                                                {/* Order Status Tracker */}
                                                <div className="mb-6">
                                                    <div className="flex items-center justify-between text-xs font-bold text-gray-500 mb-2">
                                                        <span className="text-green-600">Ordered</span>
                                                        <span className={status === 'ordered' ? 'text-snapshop-yellow' : 'text-green-600'}>Packed</span>
                                                        <span className={status === 'ordered' || status === 'packed' ? 'text-gray-400' : status === 'shipped' ? 'text-snapshop-yellow' : 'text-green-600'}>Shipped</span>
                                                        <span className={status === 'delivered' ? 'text-green-600' : 'text-gray-400'}>Delivered</span>
                                                    </div>
                                                    <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                                                        <div
                                                            className={`absolute top-0 left-0 h-full ${status === 'delivered' ? 'bg-green-600' : 'bg-snapshop-yellow'} transition-all duration-500`}
                                                            style={{ width: progressWidth }}
                                                        ></div>
                                                    </div>
                                                    <div className="mt-2 text-xs text-gray-500">
                                                        {status === 'delivered' && "Your package was delivered."}
                                                        {status === 'shipped' && "Your package is out for delivery."}
                                                        {status === 'packed' && "Your package has been packed and will ship soon."}
                                                        {status === 'ordered' && "Your order has been confirmed and is being processed."}
                                                    </div>
                                                </div>
                                            </>
                                        );
                                    })()}

                                    <div className="space-y-4">
                                        {order.orderItems.map((item, idx) => {
                                            const product = item.product || {};
                                            const productId = product._id || item.product;
                                            const productName = item.name || product.name || 'Product';

                                            let productImage = item.image;
                                            if (!productImage && product.images && product.images.length > 0) {
                                                const firstImg = product.images[0];
                                                productImage = typeof firstImg === 'string' ? firstImg : firstImg.url;
                                            }
                                            productImage = productImage || 'https://via.placeholder.com/150';

                                            return (
                                                <div key={idx} className="flex gap-4">
                                                    <div className="w-20 h-20 bg-gray-50 flex-shrink-0 p-2 rounded">
                                                        <img src={productImage} alt={productName} className="w-full h-full object-contain mix-blend-multiply" />
                                                    </div>
                                                    <div>
                                                        <Link to={`/product/${productId}`} className="font-bold text-snapshop-link hover:underline line-clamp-2">
                                                            {productName}
                                                        </Link>
                                                        <div className="text-sm text-gray-500 mt-1">Qty: {item.qty}</div>
                                                        <button className="mt-2 bg-snapshop-yellow text-xs font-bold px-3 py-1 rounded shadow-sm hover:bg-snapshop-orange transition-colors">
                                                            Buy it again
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
