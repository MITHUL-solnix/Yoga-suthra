import { useState, useEffect } from 'react';

const OrdersTab = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch('/api/orders');
            if (response.ok) {
                const data = await response.json();
                setOrders(data);
            } else {
                console.error("Failed to fetch orders");
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const response = await fetch(`/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (response.ok) {
                setOrders(orders.map(order =>
                    order.id === orderId ? { ...order, status: newStatus } : order
                ));
            } else {
                console.error("Failed to update status");
                alert("Failed to update status");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            alert("Error updating status");
        }
    };

    if (loading) {
        return <div className="text-center p-8 text-gray-500">Loading orders...</div>;
    }

    return (
        <div className="bg-white shadow-lg rounded-lg p-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Customer Orders</h2>
                <button
                    onClick={fetchOrders}
                    className="p-2 text-brand hover:text-brand/80 transition-colors"
                    title="Refresh Orders"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                </button>
            </div>

            {orders.length === 0 ? (
                <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-gray-500">No orders found.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID & Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">#{order.id}</div>
                                        <div className="text-sm text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </div>
                                        <div className="text-xs text-gray-400">
                                            {new Date(order.created_at).toLocaleTimeString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-gray-900">{order.customer_name}</div>
                                        <div className="text-sm text-gray-500">{order.customer_email}</div>
                                        <div className="text-sm text-gray-500">{order.customer_phone}</div>
                                        <div className="text-xs text-gray-400 mt-1 max-w-xs truncate" title={order.customer_address}>
                                            {order.customer_address}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900 font-medium">{order.product_title}</div>
                                        <div className="text-xs text-gray-500">Qty: {order.quantity}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-bold text-brand">₹{order.total_price}</div>
                                        {order.price !== order.total_price && (
                                            <div className="text-xs text-gray-400">Unit: ₹{order.price}</div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <select
                                            value={order.status || 'pending'}
                                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                            className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border-0 cursor-pointer focus:ring-2 focus:ring-brand focus:outline-none appearance-none ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    order.status === 'dispatched' ? 'bg-blue-100 text-blue-800' :
                                                        order.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                            order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                                'bg-gray-100 text-gray-800'
                                                }`}
                                        >
                                            <option value="pending" className="bg-white text-gray-900">Pending</option>
                                            <option value="dispatched" className="bg-white text-gray-900">Dispatched</option>
                                            <option value="completed" className="bg-white text-gray-900">Completed</option>
                                            <option value="cancelled" className="bg-white text-gray-900">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default OrdersTab;
