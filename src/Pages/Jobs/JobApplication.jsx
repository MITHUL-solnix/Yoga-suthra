import { useState, useContext, useRef } from 'react';
import { AuthContext } from '../../Providers/AuthProvider';
import MyApplicationsModal from './MyApplicationsModal';
import { useNavigate } from 'react-router-dom';

const JobApplication = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');
    const [form, setForm] = useState({
        name: '',
        age: '',
        gender: '',
        mobile: '',
        email: '',
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [errors, setErrors] = useState({});
    const [showMyApplications, setShowMyApplications] = useState(false);
    const fileInputRef = useRef(null);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Name is required';
        if (!form.age || isNaN(form.age) || form.age < 18 || form.age > 65)
            newErrors.age = 'Enter a valid age (18–65)';
        if (!form.gender) newErrors.gender = 'Please select your gender';
        if (!/^\d{10}$/.test(form.mobile)) newErrors.mobile = 'Enter a valid 10-digit mobile number';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email address';
        if (!image) newErrors.image = 'Profile photo is required';
        return newErrors;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
        setServerError('');
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
            setErrors({ ...errors, image: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validated = validate();
        if (Object.keys(validated).length > 0) {
            setErrors(validated);
            return;
        }

        setLoading(true);
        setServerError('');

        try {
            let image_url = null;
            
            // First, upload the image if one is selected
            if (image) {
                const formData = new FormData();
                formData.append('image', image);
                
                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });
                
                if (!uploadRes.ok) {
                    const uploadErr = await uploadRes.json();
                    throw new Error(uploadErr.error || 'Failed to upload photo. Please try again.');
                }
                
                const uploadData = await uploadRes.json();
                image_url = uploadData.url;
                console.log("📸 Image URI received:", image_url);
            }

            const payload = { ...form, image_url };
            console.log("📤 POSTing application to /api/job-applications:", payload);

            const res = await fetch('/api/job-applications', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!res.ok) {
                const err = await res.json();
                console.error("❌ Submission Error response:", err);
                throw new Error(err.error || 'Something went wrong');
            }
            console.log("✅ Application successfully submitted!");
            setSubmitted(true);
        } catch (err) {
            setServerError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50 px-4">
                <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-800 mb-3">Application Submitted!</h2>
                    <p className="text-gray-500 text-lg leading-relaxed">
                        Thank you for applying. <br />
                        <span className="font-semibold text-[#ED0B5A]">We will contact you shortly.</span>
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-8 px-8 py-3 rounded-full bg-[#ED0B5A] text-white font-bold hover:bg-pink-700 transition-all"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 py-16 px-4">
                <div className="max-w-2xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-10 relative">
                        <div className="absolute right-0 top-0">
                            {user && (
                                <button
                                    onClick={() => setShowMyApplications(true)}
                                    className="bg-white border-2 border-[#ED0B5A] text-[#ED0B5A] hover:bg-[#ED0B5A] hover:text-white font-bold py-2 px-4 rounded-xl shadow-sm transition-all text-sm flex items-center gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                    </svg>
                                    Check Status
                                </button>
                            )}
                        </div>
                        <h1 className="text-5xl font-extrabold text-[#ED0B5A] mb-3">Join Our Team</h1>
                        <p className="text-gray-500 text-lg">
                            Are you a passionate yoga trainer? Apply below and we'll get back to you!
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Photo Upload */}
                            <div className="flex flex-col items-center mb-8">
                                <label className="block text-sm font-bold text-gray-700 mb-4 w-full">Professional Photo</label>
                                <div 
                                    className={`relative w-32 h-32 rounded-3xl border-4 border-dashed cursor-pointer overflow-hidden transition-all flex items-center justify-center ${errors.image ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-[#ED0B5A] hover:bg-pink-50'}`}
                                    onClick={() => fileInputRef.current.click()}
                                >
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-center p-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                            <span className="text-xs text-gray-400 font-medium">Add Photo</span>
                                        </div>
                                    )}
                                </div>
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    ref={fileInputRef} 
                                    onChange={handleImageChange} 
                                    className="hidden" 
                                />
                                {errors.image && <p className="text-red-500 text-sm mt-2">{errors.image}</p>}
                                <p className="text-xs text-gray-400 mt-2 font-medium">Capture your best self in a professional portrait.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Name */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className={`w-full border-2 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#ED0B5A] transition-all ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                                    />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                </div>

                                {/* Age */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Age</label>
                                    <input
                                        type="number"
                                        name="age"
                                        value={form.age}
                                        onChange={handleChange}
                                        placeholder="Your age (18–65)"
                                        min="18"
                                        max="65"
                                        className={`w-full border-2 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#ED0B5A] transition-all ${errors.age ? 'border-red-400' : 'border-gray-200'}`}
                                    />
                                    {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
                                </div>

                                {/* Gender */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Gender</label>
                                    <select
                                        name="gender"
                                        value={form.gender}
                                        onChange={handleChange}
                                        className={`w-full border-2 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#ED0B5A] transition-all ${errors.gender ? 'border-red-400' : 'border-gray-200'}`}
                                    >
                                        <option value="">Select gender...</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                        <option value="Prefer not to say">Prefer not to say</option>
                                    </select>
                                    {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
                                </div>

                                {/* Mobile */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Mobile Number</label>
                                    <input
                                        type="tel"
                                        name="mobile"
                                        value={form.mobile}
                                        onChange={handleChange}
                                        placeholder="10-digit mobile number"
                                        maxLength={10}
                                        className={`w-full border-2 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#ED0B5A] transition-all ${errors.mobile ? 'border-red-400' : 'border-gray-200'}`}
                                    />
                                    {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        className={`w-full border-2 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#ED0B5A] transition-all ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                                    />
                                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Server Error */}
                            {serverError && (
                                <p className="text-red-500 text-sm text-center bg-red-50 border border-red-200 rounded-xl p-3">
                                    ⚠️ {serverError}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 rounded-2xl bg-[#ED0B5A] text-white font-extrabold text-lg hover:bg-pink-700 transition-all transform hover:scale-[1.02] shadow-lg shadow-pink-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 mt-6"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Submitting...
                                    </span>
                                ) : 'Submit Application'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {showMyApplications && user && (
                <MyApplicationsModal
                    user={user}
                    onClose={() => setShowMyApplications(false)}
                />
            )}
        </>
    );
};

export default JobApplication;
