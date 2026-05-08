import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BsChatDotsFill } from 'react-icons/bs';
import './Chatbot.css';

const Chatbot = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Hide the floating button on the /chat page themselves
    if (location.pathname === '/chat') {
        return null;
    }

    return (
        <div className="chatbot-container">
            <button 
                className="chatbot-toggle shadow-lg transform hover:scale-110 transition-all duration-300" 
                onClick={() => navigate('/chat')}
                title="Open Yogasuthra AI"
            >
                <BsChatDotsFill />
            </button>
        </div>
    );
};

export default Chatbot;
