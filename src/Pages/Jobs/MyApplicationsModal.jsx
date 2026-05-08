import { useState, useEffect } from 'react';

const MyApplicationsModal = ({ user, onClose }) => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && user.email) {
            fetchApplications();
        }
    }, [user]);

    const fetchApplications = async () => {
        try {
            const response = await fetch(`/api/job-applications?email=${encodeURIComponent(user.email)}`);
            if (response.ok) {
                const data = await response.json();
                setApplications(data);
            } else {
                console.error("Failed to fetch user applications");
            }
        } catch (error) {
            console.error("Error fetching user applications:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div
                className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col transform transition-all scale-100 animate-fadeIn"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-[#ED0B5A]/10 p-6 border-b border-[#ED0B5A]/20 flex justify-between items-center">
                    <h2 className="text-2xl font-extrabold text-[#ED0B5A]">My Applications</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 bg-white rounded-full p-1" title="Close">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto max-h-[75vh]">
                    {loading ? (
                        <div className="text-center py-10 text-gray-500 flex flex-col items-center">
                            <svg className="animate-spin h-8 w-8 text-[#ED0B5A] mb-4" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Checking status...
                        </div>
                    ) : applications.length === 0 ? (
                        <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <p className="text-gray-500 text-lg">You haven't applied for any positions yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {applications.map((app) => (
                                <div key={app.id} className="bg-white border text-left border-gray-100 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm hover:shadow-md transition-all">
                                    <div className="flex flex-col sm:flex-row items-center gap-6 w-full">
                                        {app.image_url && (
                                            <div className="w-16 h-16 rounded-xl overflow-hidden shadow-md flex-shrink-0">
                                                <img 
                                                    src={app.image_url} 
                                                    alt="Application" 
                                                    className="w-full h-full object-cover" 
                                                    onError={(e) => e.target.style.display = 'none'}
                                                />
                                            </div>
                                        )}
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="font-bold text-gray-800 text-xl">Yoga Trainer Application</h3>
                                                <span className={`px-3 py-1 inline-flex text-xs font-bold uppercase tracking-wider rounded-full ${app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        app.status === 'viewed' ? 'bg-blue-100 text-blue-800' :
                                                            app.status === 'hired' ? 'bg-green-100 text-green-800' :
                                                                app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                                    'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {app.status || 'Pending'}
                                                </span>
                                            </div>
                                            <div className="text-sm text-gray-500 mt-4 space-y-1">
                                                <p><span className="font-medium text-gray-700">Name:</span> {app.name}</p>
                                                <p><span className="font-medium text-gray-700">Applied on:</span> {new Date(app.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                            </div>
                                        </div>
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

export default MyApplicationsModal;
