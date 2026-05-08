import { useState, useEffect } from 'react';

const ApplicationsTab = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await fetch('/api/job-applications');
            if (response.ok) {
                const data = await response.json();
                setApplications(data);
            } else {
                console.error("Failed to fetch applications");
            }
        } catch (error) {
            console.error("Error fetching applications:", error);
        } finally {
            setLoading(false);
        }
    };

    // Helper to get image URL for rendering
    const getImageUrl = (path) => {
        if (!path) return null;
        if (path.startsWith('http')) return path;
        return path; // Proxied via Vite (/uploads/...)
    };

    const updateApplicationStatus = async (appId, newStatus) => {
        const app = applications.find(a => a.id === appId);
        if (!app) return;

        // Special handling for the 'hired' state change to convert into a trainer
        if (newStatus === 'hired' && app.status !== 'hired') {
            const price = window.prompt(`Enter hourly price for ${app.name} (e.g., 50):`);
            if (price === null) return; // User cancelled
            
            if (!price || isNaN(price)) {
                alert("Please enter a valid numeric price.");
                return;
            }

            try {
                // 1. Create the trainer profile
                console.log("👷 Creating trainer profile from application:", { name: app.name, image: app.image_url });
                
                const trainerRes = await fetch('/api/trainers', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: app.name,
                        role: "Yoga Trainer",
                        price: Number(price),
                        phone: app.mobile,
                        email: app.email,
                        description: `Professional yoga trainer joined from job application on ${new Date().toLocaleDateString()}.`,
                        img: app.image_url || null // Already relative via frontend or backend
                    }),
                });

                if (!trainerRes.ok) {
                    const err = await trainerRes.json();
                    console.error("❌ Trainer Creation Failed:", err);
                    throw new Error(err.error || "Failed to create trainer profile.");
                }

                console.log("✅ Trainer profile created successfully!");
                alert(`Successfully hired ${app.name}! They have been added to the Trainers page.`);
            } catch (err) {
                console.error("Hiring Error:", err);
                alert("Failed to convert applicant to trainer: " + err.message);
                return; // Stop status update if trainer creation failed
            }
        }

        try {
            const response = await fetch(`/api/job-applications/${appId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (response.ok) {
                setApplications(applications.map(a =>
                    a.id === appId ? { ...a, status: newStatus } : a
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
        return <div className="text-center p-8 text-gray-500">Loading applications...</div>;
    }
    return (
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Job Applications</h2>
                        <p className="text-gray-500 mt-2">View and manage all received job applications</p>
                    </div>
                    <button 
                        onClick={fetchApplications} 
                        className="p-2 text-gray-400 hover:text-pink-600 transition-colors rounded-full hover:bg-pink-50"
                        title="Refresh Applications"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>
                </div>
                <div className="bg-pink-50 px-6 py-3 rounded-full border border-pink-100">
                    <span className="text-pink-600 font-semibold tracking-wide">
                        Total Applications: {applications.length}
                    </span>
                </div>
            </div>

            {applications.length === 0 ? (
                <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-gray-500 text-lg">No job applications found yet.</p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
                    <table className="min-w-full divide-y divide-gray-200 bg-white">
                        <thead>
                            <tr className="bg-gray-50 text-left">
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider rounded-tl-2xl">Photo</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Applicant Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Demographics</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date Applied</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider rounded-tr-2xl">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {applications.map((app) => (
                                <tr key={app.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm flex-shrink-0 flex items-center justify-center">
                                            {app.image_url ? (
                                                <img 
                                                    src={getImageUrl(app.image_url)} 
                                                    alt={app.name} 
                                                    className="w-full h-full object-cover" 
                                                    onError={(e) => {
                                                        console.warn(`⚠️ Applicant image failed for ${app.name}:`, app.image_url);
                                                        e.target.style.display = 'none';
                                                    }}
                                                />
                                            ) : (
                                                <div className="text-gray-300">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-gray-800">{app.name}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-600 font-medium">{app.mobile}</div>
                                        <div className="text-sm text-gray-400">{app.email}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 mr-2">
                                            Age: {app.age}
                                        </span>
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                                            {app.gender}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                                        {new Date(app.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={app.status || 'pending'}
                                            onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                                            className={`px-3 py-1 inline-flex text-xs font-bold rounded-full border-0 cursor-pointer focus:ring-2 focus:ring-brand focus:outline-none appearance-none ${app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    app.status === 'viewed' ? 'bg-blue-100 text-blue-800' :
                                                        app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                            app.status === 'hired' ? 'bg-green-100 text-green-800' :
                                                                'bg-gray-100 text-gray-800'
                                                }`}
                                        >
                                            <option value="pending" className="bg-white text-gray-900">Pending</option>
                                            <option value="viewed" className="bg-white text-gray-900">Viewed</option>
                                            <option value="rejected" className="bg-white text-gray-900">Rejected</option>
                                            <option value="hired" className="bg-white text-gray-900">Hired</option>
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

export default ApplicationsTab;
