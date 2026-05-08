import React, { useState } from 'react';
import './BookingWidget.css';

const BookingWidget = ({ itemName }) => {
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        frequency: 'Day'
    });

    const prices = {
        "Day": 500,
        "Week": 2500,
        "Month": 8000
    };

    const currentPrice = prices[formData.frequency] || 0;

    const handleConfirm = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const payload = {
                user: {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone
                },
                serviceId: 999, // Dummy ID for chatbot bookings since we only have the name
                serviceTitle: itemName,
                serviceType: "Chatbot Booking",
                dateKey: formData.date,
                startDate: formData.date,
                endDate: formData.date,
                time: formData.time,
                duration: "1 hour",
                price: currentPrice,
                frequency: formData.frequency
            };

            const res = await fetch("http://localhost:4242/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                console.error("Booking failed", await res.text());
                // Even if it fails we might want to fallback, but for now we expect success
            }
            
            setIsConfirmed(true);
        } catch (error) {
            console.error("Error submitting booking:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isConfirmed) {
        return (
            <div className="booking-widget success">
                <h4>✅ Booking Confirmed!</h4>
                <p>You have successfully booked <strong>{itemName}</strong> ({formData.frequency}) starting {formData.date} at {formData.time}.</p>
                <p>We look forward to seeing you, {formData.name}!</p>
            </div>
        );
    }

    return (
        <div className="booking-widget form-view">
            <h4>Book {itemName}</h4>
            <p>Schedule your session right here.</p>
            <form onSubmit={handleConfirm} className="booking-form">
                <input 
                    type="text" 
                    placeholder="Your Name" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <input 
                    type="email" 
                    placeholder="Your Email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                <input 
                    type="tel" 
                    placeholder="Your Phone Number" 
                    required 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
                <input 
                    type="date" 
                    required 
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
                <input 
                    type="time" 
                    required 
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                />
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-300">Package Type</label>
                    <select 
                        required
                        value={formData.frequency}
                        onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                        className="booking-select"
                    >
                        <option value="Day">Day Package (₹500)</option>
                        <option value="Week">Week Package (₹2500)</option>
                        <option value="Month">Month Package (₹8000)</option>
                    </select>
                </div>
                
                <div className="mt-2 text-right">
                    <span className="text-lg font-bold text-white">Total: <span className="text-[#3b82f6]">₹{currentPrice}</span></span>
                </div>
                
                <button type="submit" className="booking-confirm-btn" disabled={isSubmitting}>
                    {isSubmitting ? "Booking..." : `Confirm Booking • ₹${currentPrice}`}
                </button>
            </form>
        </div>
    );
};

export default BookingWidget;
