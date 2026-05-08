import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../Providers/AuthProvider';
import swal from 'sweetalert';

const CheckoutModal = ({ product, onClose }) => {
    const { user } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        zip: ''
    });

    // Calculate Price
    const originalPrice = Number(product.price);
    const discountValue = Number(product.discount) || 0;
    const finalPrice = Math.round(originalPrice - (originalPrice * discountValue / 100));

    // Fetch user profile data if logged in
    useEffect(() => {
        if (user) {
            // Pre-fill from auth
            setFormData(prev => ({
                ...prev,
                email: user.email || '',
                name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.displayName || '',
                phone: user.phone_number || '',
                address: user.address || '',
                zip: user.zip || ''
            }));
        }
    }, [user]);

    // We don't need a separate fetch because AuthProvider already provides user profile

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const orderData = {
            customer_name: formData.name,
            customer_email: formData.email,
            customer_phone: formData.phone,
            customer_address: `${formData.address}, ${formData.zip}`,
            product_id: product.id,
            product_title: product.title,
            price: finalPrice,
            quantity: 1, // Defaulting to 1 for now
            total_price: finalPrice
        };

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                swal("Success", "Order placed successfully! We will contact you shortly.", "success");
                onClose();
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || "Failed to place order");
            }
        } catch (error) {
            console.error(error);
            swal("Error", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div
                className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col transform transition-all scale-100 animate-fadeIn"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-brand/10 p-6 border-b border-brand/10 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto max-h-[80vh]">
                    {/* Order Summary */}
                    <div className="bg-gray-50 p-4 rounded-xl mb-6 flex gap-4 items-center border border-gray-100">
                        <div className="w-16 h-16 bg-white rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                            <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800 line-clamp-1">{product.title}</h3>
                            <p className="text-brand font-bold">₹{finalPrice}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                                placeholder="+91 9876543210"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Address</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    rows="2"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                                    placeholder="Street Address, City"
                                ></textarea>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                                <input
                                    type="text"
                                    name="zip"
                                    value={formData.zip}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all"
                                    placeholder="123456"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand hover:bg-brand/90 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                            >
                                {loading ? 'Placing Order...' : `Pay ₹${finalPrice} & Place Order`}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CheckoutModal;
