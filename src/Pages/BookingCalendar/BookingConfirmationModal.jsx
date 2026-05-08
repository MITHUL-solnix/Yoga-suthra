import React, { useState } from 'react';

const BookingConfirmationModal = ({ isOpen, onClose, checkOutDetails, onConfirm, isBooking }) => {
    if (!isOpen) return null;

    const [userDetails, setUserDetails] = useState({
        name: '',
        email: '',
        phone: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleConfirm = () => {
        if (!userDetails.name || !userDetails.email || !userDetails.phone) {
            alert("Please fill in all fields.");
            return;
        }
        onConfirm(userDetails);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                >
                    ✕
                </button>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Confirm Booking</h2>

                <div className="mb-6 bg-gray-50 p-4 rounded-md">
                    <h3 className="font-semibold text-lg text-brand">{checkOutDetails.serviceTitle}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                        <strong>Date:</strong> {checkOutDetails.dateKey}
                    </p>
                    <p className="text-sm text-gray-600">
                        <strong>Time:</strong> {checkOutDetails.time}
                    </p>
                    <p className="text-sm text-gray-600">
                        <strong>Type:</strong> {checkOutDetails.duration}
                    </p>
                    <p className="text-lg font-bold text-gray-800 mt-2">
                        Total: ₹{checkOutDetails.price}
                    </p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={userDetails.name}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring focus:ring-brand focus:ring-opacity-50 border p-2"
                            placeholder="Your Name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={userDetails.email}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring focus:ring-brand focus:ring-opacity-50 border p-2"
                            placeholder="your.email@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            value={userDetails.phone}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring focus:ring-brand focus:ring-opacity-50 border p-2"
                            placeholder="1234567890"
                        />
                    </div>
                </div>

                <div className="mt-8">
                    <button
                        onClick={handleConfirm}
                        disabled={isBooking}
                        className="w-full bg-brand text-white font-bold py-3 rounded-md hover:bg-opacity-90 transition duration-300 disabled:opacity-50"
                    >
                        {isBooking ? 'Processing...' : 'Confirm & Book'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmationModal;
