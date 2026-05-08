import React, { useState, useRef, useEffect } from 'react';
import { BsSendFill, BsPlusLg } from 'react-icons/bs';
import { FaUser, FaRobot, FaBars } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import BookingWidget from '../../components/Chatbot/BookingWidget';
import './ChatbotPage.css';

const ChatbotPage = () => {
    const [messages, setMessages] = useState(() => {
        const saved = sessionStorage.getItem('yogi_chat_history');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch(e) {}
        }
        return [];
    });
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const textareaRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
        sessionStorage.setItem('yogi_chat_history', JSON.stringify(messages));
    }, [messages, isLoading]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [input]);

    const handleSend = async (e, forcedMessage = null) => {
        if (e) e.preventDefault();

        const userMessage = forcedMessage || input.trim();
        if (!userMessage || isLoading) return;

        setInput('');
        if (textareaRef.current) {
             textareaRef.current.style.height = 'auto';
        }
        
        const newMessages = [...messages, { role: 'user', content: userMessage }];
        setMessages(newMessages);

        setIsLoading(true);
        // Add placeholder empty bot message
        setMessages([...newMessages, { role: 'bot', content: '' }]);

        try {
            const response = await fetch('http://localhost:8000/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: userMessage }),
            });

            if (!response.ok) {
                throw new Error('Backend responding with error');
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let accumulatedResponse = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                accumulatedResponse += chunk;

                setMessages(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1].content = accumulatedResponse;
                    return updated;
                });
            }

        } catch (error) {
            console.error("Backend Error:", error);
            setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1].content = "My apologies, I am having trouble connecting to my deeper knowledge. Please make sure the backend server (cb/main.py) is running on port 8000.";
                return updated;
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend(e);
        }
    };

    const suggestions = [
        "I have severe lower back pain, what do you recommend?",
        "What are the best treatments for weight loss?",
        "I'm feeling very stressed.",
        "Tell me about your Yoga Teachers"
    ];

    const resetChat = () => {
        setMessages([]);
        sessionStorage.removeItem('yogi_chat_history');
    };

    return (
        <div className="chatbot-page-container">
            {/* Sidebar */}
            <aside className="chatbot-sidebar">
                <button className="new-chat-btn" onClick={resetChat}>
                    <span>New Chat</span>
                    <BsPlusLg />
                </button>
                <nav className="sidebar-nav">
                    <a href="/" className="nav-item">
                        <span>🏠</span> Return Home
                    </a>
                    {/* Add more nav items if needed */}
                </nav>
            </aside>

            {/* Main Chat Area */}
            <main className="chatbot-main">
                <header className="chat-header">
                    <div className="flex items-center gap-3">
                        <span className="md:hidden text-gray-300 cursor-pointer">
                            <FaBars />
                        </span>
                        <h1>Yogasuthra AI Pipeline</h1>
                    </div>
                </header>

                <div className="chat-messages-container">
                    {messages.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-logo">
                                <FaRobot />
                            </div>
                            <h2>How can I help with your wellness today?</h2>
                            <p>Describe any health issues, pain, or fitness goals, and I will instantly match you with our expert classes and treatments.</p>
                            
                            <div className="suggestion-chips">
                                {suggestions.map((s, idx) => (
                                    <button 
                                        key={idx} 
                                        className="suggestion-chip"
                                        onClick={() => handleSend(null, s)}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        messages.map((msg, index) => (
                            <div key={index} className="chat-message-wrapper">
                                <div className="chat-message">
                                    <div className={`chat-avatar ${msg.role}`}>
                                        {msg.role === 'user' ? <FaUser /> : <FaRobot />}
                                    </div>
                                    <div className="chat-content">
                                        {msg.content ? (
                                            <ReactMarkdown 
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    code({node, inline, className, children, ...props}) {
                                                        const match = /language-(\w+)/.exec(className || '');
                                                        if (!inline && match && match[1] === 'booking') {
                                                            return <BookingWidget itemName={String(children).replace(/\n$/, '')} />;
                                                        }
                                                        return <code className={className} {...props}>{children}</code>;
                                                    }
                                                }}
                                            >
                                                {msg.content}
                                            </ReactMarkdown>
                                        ) : (
                                            <div className="loading-dots">
                                                <div className="dot"></div>
                                                <div className="dot"></div>
                                                <div className="dot"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chat-input-wrapper">
                    <div className="chat-input-container">
                        <textarea
                            ref={textareaRef}
                            className="chat-input"
                            placeholder="Message Yogasuthra AI..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            rows={1}
                        />
                        <button 
                            className="chat-send-btn" 
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                        >
                            <BsSendFill size={18} />
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ChatbotPage;
