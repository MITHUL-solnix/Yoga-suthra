import { useState, useEffect } from 'react';

const SubscribersTab = () => {
    const [subscribers, setSubscribers] = useState([]);
    const [updates, setUpdates] = useState([]);
    const [loadingSubs, setLoadingSubs] = useState(true);
    const [loadingUpdates, setLoadingUpdates] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Form state
    const [info, setInfo] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    useEffect(() => {
        fetchSubscribers();
        fetchUpdates();

        // Add an interval to auto-refresh the updates list so statuses change automatically
        const intervalId = setInterval(() => {
            fetchUpdates();
        }, 15000); // Poll every 15 seconds

        return () => clearInterval(intervalId);
    }, []);

    const fetchSubscribers = async () => {
        try {
            const res = await fetch(`/api/subscribers?t=${Date.now()}`);
            if (res.ok) {
                const data = await res.json();
                setSubscribers(data);
            }
        } catch (error) {
            console.error('Error fetching subscribers:', error);
        } finally {
            setLoadingSubs(false);
        }
    };

    const fetchUpdates = async () => {
        try {
            const res = await fetch(`/api/subscriber-updates?t=${Date.now()}`);
            if (res.ok) {
                const data = await res.json();
                setUpdates(data);
            }
        } catch (error) {
            console.error('Error fetching subscriber updates:', error);
        } finally {
            setLoadingUpdates(false);
        }
    };

    const handleScheduleUpdate = async (e) => {
        e.preventDefault();
        if (!info || !date || !time) {
            alert("Please fill all fields to schedule an update.");
            return;
        }

        setSubmitting(true);
        // Combine date and time
        const scheduled_date = new Date(`${date}T${time}`).toISOString();

        try {
            const response = await fetch('/api/subscriber-updates', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ info, scheduled_date })
            });

            if (response.ok) {
                setInfo('');
                setDate('');
                setTime('');
                await fetchUpdates(); // Refresh the list before notifying
                alert('Update scheduled successfully!');
            } else {
                const errData = await response.json();
                alert(`Error: ${errData.error || 'Failed to schedule update'}`);
            }
        } catch (error) {
            console.error('Error scheduling update:', error);
            alert('An error occurred while scheduling the update.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* LEFT COLUMN: Schedule Form & Scheduled Updates */}
            <div className="space-y-8">
                {/* Schedule Update Form */}
                <div className="bg-white shadow-lg rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4 text-brand border-b pb-2">Schedule Subscriber Update</h2>
                    <form onSubmit={handleScheduleUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Update Information / Message</label>
                            <textarea
                                rows="4"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-brand focus:border-brand"
                                placeholder="Write the update details that will be sent to all subscribers..."
                                value={info}
                                onChange={(e) => setInfo(e.target.value)}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <input
                                    type="date"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-brand focus:border-brand"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    min={new Date().toISOString().split('T')[0]} // prevent past dates
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                                <input
                                    type="time"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-brand focus:border-brand"
                                    value={time}
                                    onChange={(e) => setTime(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-brand hover:bg-brand/90 text-white font-bold py-2 rounded-md transition-colors disabled:opacity-50"
                        >
                            {submitting ? 'Scheduling...' : 'Schedule Update'}
                        </button>
                    </form>
                </div>

                {/* Scheduled Updates List */}
                <div className="bg-white shadow-lg rounded-lg p-6">
                    <div className="flex justify-between items-center mb-4 border-b pb-2">
                        <h2 className="text-xl font-semibold text-brand">Scheduled Updates</h2>
                        <button 
                            onClick={fetchUpdates} 
                            className="p-1 text-brand hover:bg-pink-50 transition-colors rounded-full"
                            title="Refresh Updates"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </button>
                    </div>
                    {loadingUpdates ? (
                        <p className="text-gray-500">Loading...</p>
                    ) : updates.length === 0 ? (
                        <p className="text-gray-500">No scheduled updates.</p>
                    ) : (
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                            {updates.map((update) => (
                                <div key={update.id} className="border border-gray-200 rounded-md p-4 bg-gray-50">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${update.status === 'sent' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {update.status.toUpperCase()}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {new Date(update.scheduled_date).toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="text-gray-800 text-sm whitespace-pre-wrap">{update.info}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* RIGHT COLUMN: Subscriber List */}
            <div className="bg-white shadow-lg rounded-lg p-6 h-fit">
                <div className="flex justify-between items-center mb-4 border-b pb-2">
                    <h2 className="text-xl font-semibold text-brand">Subscribers List</h2>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={fetchSubscribers} 
                            className="p-1 text-brand hover:bg-pink-50 transition-colors rounded-full"
                            title="Refresh List"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </button>
                        <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full">
                            {subscribers.length} Total
                        </span>
                    </div>
                </div>

                {loadingSubs ? (
                    <p className="text-gray-500 text-center py-4">Loading subscribers...</p>
                ) : subscribers.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">No structured subscribers yet.</p>
                ) : (
                    <div className="overflow-hidden border border-gray-200 rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Subscribed Date</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200 max-h-[600px] overflow-y-auto block w-full table-fixed">
                                {subscribers.map((sub) => (
                                    <tr key={sub.id} className="w-full flex">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 w-2/3 truncate">
                                            {sub.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 w-1/3 text-right">
                                            {new Date(sub.created_at).toLocaleDateString()}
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

export default SubscribersTab;
