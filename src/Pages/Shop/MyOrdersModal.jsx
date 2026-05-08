import { useState, useEffect } from 'react';

const MyOrdersModal = ({ user, onClose }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && user.email) {
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        try {
            const response = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`);
            if (response.ok) {
                const data = await response.json();
                setOrders(data);
            } else {
                console.error("Failed to fetch user orders");
            }
        } catch (error) {
            console.error("Error fetching user orders:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div
                className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col transform transition-all scale-100 animate-fadeIn"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-brand/10 p-6 border-b border-brand/10 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">My Orders</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto max-h-[80vh]">
                    {loading ? (
                        <div className="text-center py-8 text-gray-500">Loading your orders...</div>
                    ) : orders.length === 0 ? (
                        <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-gray-500">You haven't placed any orders yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="bg-white border text-left border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-bold text-gray-800 text-lg">{order.product_title}</h3>
                                            <span className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full border ${order.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                    order.status === 'dispatched' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                        order.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' :
                                                            order.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                                                                'bg-gray-50 text-gray-700 border-gray-200'
                                                }`}>
                                                {order.status ? order.status.charAt(0).toUpperCase() + order.status.slice(1) : 'Pending'}
                                            </span>
                                        </div>
                                        <div className="text-sm text-gray-500 grid gap-1">
                                            <p><span className="font-medium">Order ID:</span> #{order.id}</p>
                                            <p><span className="font-medium">Date:</span> {new Date(order.created_at).toLocaleDateString()}</p>
                                            <p><span className="font-medium">Quantity:</span> {order.quantity}</p>
                                        </div>
                                    </div>
                                    <div className="flex-shrink-0 text-left sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 mt-2 sm:mt-0">
                                        <p className="text-sm text-gray-500 mb-1">Total Paid</p>
                                        <p className="text-2xl font-bold text-brand">₹{order.total_price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyOrdersModal;
