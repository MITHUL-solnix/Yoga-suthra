import { useState, useEffect } from 'react';
import {
    Users,
    IndianRupee,
    CalendarCheck,
    ShoppingBag,
    Briefcase,
    MessageSquare,
    Dumbbell,
    Package
} from 'lucide-react';

const CrmTab = ({ setActiveTab }) => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedModal, setSelectedModal] = useState(null);

    useEffect(() => {
        fetchCrmStats();
    }, []);

    const fetchCrmStats = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/crm-stats');
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Error fetching CRM stats:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <span className="loading loading-spinner loading-lg text-brand"></span>
            </div>
        );
    }

    if (!stats) {
        return <p className="text-center text-gray-500 py-8">Failed to load CRM data.</p>;
    }

    const { metrics, recentActivity } = stats;

    const cards = [
        { title: "Total Revenue", value: `₹${metrics.totalRevenue.toLocaleString()}`, icon: IndianRupee, color: "text-green-600", bg: "bg-green-100", action: () => setSelectedModal('revenue') },
        { title: "Unique Customers", value: metrics.totalUsers, icon: Users, color: "text-blue-600", bg: "bg-blue-100", action: () => setSelectedModal('customers') },
        { title: "Total Bookings", value: metrics.totalBookings, icon: CalendarCheck, color: "text-purple-600", bg: "bg-purple-100", action: () => setSelectedModal('bookings') },
        { title: "Product Orders", value: metrics.totalOrders, icon: ShoppingBag, color: "text-pink-600", bg: "bg-pink-100", action: () => setSelectedModal('orders') },
        { title: "Pending Job Apps", value: metrics.pendingApplications, titleColor: metrics.pendingApplications > 0 ? "text-red-500 font-bold" : "", icon: Briefcase, color: "text-yellow-600", bg: "bg-yellow-100", action: () => setSelectedModal('applications') },
        { title: "Contact Messages", value: metrics.totalMessages, icon: MessageSquare, color: "text-indigo-600", bg: "bg-indigo-100", action: () => setSelectedModal('messages') },
        { title: "Trainers Available", value: metrics.totalTrainers, icon: Dumbbell, color: "text-orange-600", bg: "bg-orange-100", action: () => setSelectedModal('trainers') },
        { title: "Products Listed", value: metrics.totalProducts, icon: Package, color: "text-teal-600", bg: "bg-teal-100", action: () => setSelectedModal('products') },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header Section */}
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Business Overview</h2>
                    <p className="text-sm text-gray-500 mt-1">Real-time metrics and recent activities</p>
                </div>
                <button
                    onClick={fetchCrmStats}
                    className="btn btn-sm btn-outline rounded-full border-brand text-brand hover:bg-brand hover:border-brand"
                >
                    Refresh Data
                </button>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        onClick={card.action}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1 cursor-pointer select-none"
                    >
                        <div className={`p-4 rounded-xl ${card.bg} ${card.color}`}>
                            <card.icon size={28} strokeWidth={2} />
                        </div>
                        <div>
                            <p className={`text-sm font-medium text-gray-500 ${card.titleColor || ''}`}>{card.title}</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{card.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modals */}
            {selectedModal === 'revenue' && (
                <dialog open className="modal modal-bottom sm:modal-middle bg-black/40">
                    <div className="modal-box">
                        <h3 className="font-bold text-xl mb-6 text-gray-800 border-b pb-2">Revenue Breakdown</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                <span className="text-gray-600 font-medium">From Services (Bookings)</span>
                                <span className="text-lg font-bold text-purple-600">₹{(metrics.bookingsRevenue || 0).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                <span className="text-gray-600 font-medium">From Shop (Orders)</span>
                                <span className="text-lg font-bold text-pink-600">₹{(metrics.ordersRevenue || 0).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center bg-green-50 p-4 rounded-lg border border-green-200 mt-4">
                                <span className="text-gray-900 font-bold">Total Revenue</span>
                                <span className="text-2xl font-bold text-green-600">₹{metrics.totalRevenue.toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="modal-action">
                            <button className="btn w-full sm:w-auto btn-outline hover:bg-gray-100" onClick={() => setSelectedModal(null)}>Close</button>
                        </div>
                    </div>
                </dialog>
            )}

            {selectedModal === 'customers' && (
                <dialog open className="modal modal-bottom sm:modal-middle bg-black/40">
                    <div className="modal-box max-h-[80vh] flex flex-col">
                        <h3 className="font-bold text-xl mb-4 text-gray-800 border-b pb-2">Unique Customers ({metrics.totalUsers})</h3>
                        <div className="overflow-y-auto flex-1 pr-2">
                            {!(metrics.uniqueCustomersList && metrics.uniqueCustomersList.length > 0) ? (
                                <p className="text-gray-500 text-center py-4">No customers yet (or update backend)</p>
                            ) : (
                                <ul className="space-y-3">
                                    {metrics.uniqueCustomersList.map((c, i) => (
                                        <li key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                                            <span className="font-medium text-gray-800">{c.name}</span>
                                            <span className={`text-xs px-2 py-1 rounded-full font-semibold ${c.type === 'Order' ? 'bg-pink-100 text-pink-700' : 'bg-purple-100 text-purple-700'}`}>
                                                {c.type}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div className="modal-action mt-6 pt-4 border-t">
                            <button className="btn w-full sm:w-auto btn-outline" onClick={() => setSelectedModal(null)}>Close</button>
                        </div>
                    </div>
                </dialog>
            )}

            {/* List Modals for remaining 6 metrics */}
            {['bookings', 'orders', 'applications', 'messages', 'products', 'trainers'].map((modalType) => {
                if (selectedModal !== modalType) return null;

                // Map the active modal to its corresponding array
                const listData = metrics[`${modalType}List`] || [];
                const titles = {
                    bookings: "Total Bookings",
                    orders: "Product Orders",
                    applications: "Pending Job Apps",
                    messages: "Contact Messages",
                    products: "Products Listed",
                    trainers: "Trainers Available"
                };

                return (
                    <dialog key={modalType} open className="modal modal-bottom sm:modal-middle bg-black/40">
                        <div className="modal-box max-h-[80vh] flex flex-col">
                            <h3 className="font-bold text-xl mb-4 text-gray-800 border-b pb-2">{titles[modalType]} ({listData.length})</h3>
                            <div className="overflow-y-auto flex-1 pr-2">
                                {listData.length === 0 ? (
                                    <p className="text-gray-500 text-center py-4">No {modalType} found</p>
                                ) : (
                                    <ul className="space-y-3">
                                        {listData.map((item, i) => (
                                            <li key={i} className="flex flex-col p-3 bg-gray-50 rounded-lg border border-gray-100">
                                                <div className="flex justify-between items-start mb-1">
                                                    <span className="font-medium text-gray-800">
                                                        {item.title || item.name || item.customer_name || item.user_name || item.service_title || item.product_title || 'Item'}
                                                    </span>
                                                    {(item.price || item.total_price) && (
                                                        <span className="font-bold text-brand">
                                                            ₹{item.total_price || item.price}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-gray-500 flex justify-between">
                                                    <span>{item.email || item.phone || item.role || item.category || ''}</span>
                                                    {item.created_at && (
                                                        <span>{new Date(item.created_at).toLocaleDateString()}</span>
                                                    )}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div className="modal-action mt-6 pt-4 border-t">
                                <button className="btn w-full sm:w-auto btn-outline" onClick={() => setSelectedModal(null)}>Close</button>
                                {/* Option to navigate to the full tab for intensive management */}
                                <button className="btn w-full sm:w-auto bg-brand text-white hover:bg-brand" onClick={() => { setSelectedModal(null); setActiveTab(modalType); }}>Manage in Tab</button>
                            </div>
                        </div>
                    </dialog>
                );
            })}

            {/* Recent Activity Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800">Recent Transactions Feed</h3>
                </div>
                {recentActivity.length === 0 ? (
                    <p className="p-8 text-center text-gray-500">No recent activity detected.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table w-full">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600 font-semibold border-b">
                                    <th>Type</th>
                                    <th>Customer</th>
                                    <th>Item / Service</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentActivity.map((activity, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors border-b last:border-0">
                                        <td>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${activity.type === 'Order' ? 'bg-pink-100 text-pink-700' : 'bg-purple-100 text-purple-700'}`}>
                                                {activity.type}
                                            </span>
                                        </td>
                                        <td className="font-medium text-gray-800">{activity.user || "Unknown"}</td>
                                        <td className="text-gray-600">{activity.title}</td>
                                        <td className="text-gray-500 text-sm">
                                            {new Date(activity.date).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                                        </td>
                                        <td className="font-bold text-gray-900">
                                            ₹{(Number(activity.price) || 0).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CrmTab;
