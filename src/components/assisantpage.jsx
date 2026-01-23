import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HelpAssistant() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'assistant',
            text: "Hello! I'm your CyberShield Assistant. How can I help you today?",
            time: '07:46 pm'
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [activeView, setActiveView] = useState('help');

    const handleSendMessage = () => {
        if (inputMessage.trim() === '') return;

        const newMessage = {
            id: messages.length + 1,
            sender: 'user',
            text: inputMessage,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        };

        setMessages([...messages, newMessage]);
        setInputMessage('');

        // Simulate assistant response
        setTimeout(() => {
            const assistantReply = {
                id: messages.length + 2,
                sender: 'assistant',
                text: "I understand your question. I'm here to help you with filing complaints, understanding the process, or any other questions you may have. Could you provide more details?",
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
            };
            setMessages(prev => [...prev, assistantReply]);
        }, 1000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    const sidebarItems = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'complaints', label: 'My Complaints', icon: '📋' },
        { id: 'help', label: 'Help Assistant', icon: '💬' }
    ];

    return (
        <div style={{ minHeight: '100vh', background: '#f9fafb', display: 'flex' }}>
            {/* Sidebar */}
            <div style={{
                width: '260px',
                background: 'white',
                borderRight: '1px solid #e5e7eb',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                left: 0,
                top: 0
            }}>
                {/* Logo & User Info */}
                <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px'
                        }}>
                            🛡️
                        </div>
                        <span style={{ fontSize: '20px', fontWeight: '700', color: '#111827' }}>CyberShield</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '20px',
                            fontWeight: '600'
                        }}>
                            J
                        </div>
                        <div>
                            <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>John Citizen</div>
                            <div style={{ fontSize: '13px', color: '#6b7280' }}>Citizen</div>
                        </div>
                    </div>

                    <div style={{ marginTop: '16px' }}>
                        <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '4px' }}>Wallet</div>
                        <div style={{ fontSize: '11px', color: '#6b7280', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                            0x123456789abcdef123456789ab...
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, padding: '16px' }}>
                    {sidebarItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => {
                                if (item.id === 'home' || item.id === 'complaints') {
                                    navigate('/citizen/CitizenDashboard');
                                } else {
                                    setActiveView(item.id);
                                }
                            }}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px 16px',
                                marginBottom: '8px',
                                background: activeView === item.id ? '#06b6d4' : 'transparent',
                                color: activeView === item.id ? 'white' : '#6b7280',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                if (activeView !== item.id) {
                                    e.currentTarget.style.background = '#f3f4f6';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeView !== item.id) {
                                    e.currentTarget.style.background = 'transparent';
                                }
                            }}
                        >
                            <span style={{ fontSize: '18px' }}>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                {/* Logout */}
                <div style={{ padding: '16px', borderTop: '1px solid #e5e7eb' }}>
                    <button
                        onClick={() => navigate('/citizen')}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            background: 'transparent',
                            color: '#6b7280',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#fee2e2';
                            e.currentTarget.style.color = '#dc2626';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#6b7280';
                        }}
                    >
                        <span style={{ fontSize: '18px' }}>🚪</span>
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ marginLeft: '260px', flex: 1, padding: '32px' }}>
                {/* Header */}
                <div style={{ marginBottom: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#111827', margin: '0 0 8px 0' }}>
                                Help Assistant
                            </h1>
                            <p style={{ fontSize: '15px', color: '#6b7280', margin: 0 }}>
                                Get help with filing complaints, understanding the process, or any other questions. The assistant supports multiple languages.
                            </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <button style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '10px 16px',
                                background: 'white',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '14px',
                                color: '#374151',
                                cursor: 'pointer'
                            }}>
                                <span>🌐</span>
                                <span>English</span>
                                <span style={{ fontSize: '12px' }}>▼</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Chat Container */}
                <div style={{
                    background: 'white',
                    borderRadius: '16px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    height: 'calc(100vh - 200px)'
                }}>
                    {/* Chat Header */}
                    <div style={{
                        padding: '20px 24px',
                        borderBottom: '1px solid #e5e7eb',
                        background: 'white'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                background: '#06b6d4',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '24px'
                            }}>
                                🛡️
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    color: '#111827'
                                }}>
                                    CyberShield Assistant
                                </div>
                                <div style={{
                                    fontSize: '13px',
                                    color: '#6b7280'
                                }}>
                                    English • Always here to help
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '24px',
                        background: '#fafafa'
                    }}>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '20px'
                        }}>
                            {messages.map((message) => (
                                <div
                                    key={message.id}
                                    style={{
                                        display: 'flex',
                                        justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                                    }}
                                >
                                    <div style={{
                                        display: 'flex',
                                        gap: '12px',
                                        maxWidth: '70%',
                                        flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
                                    }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            background: message.sender === 'assistant' ? '#06b6d4' : '#9ca3af',
                                            fontSize: message.sender === 'assistant' ? '20px' : '16px',
                                            color: 'white',
                                            fontWeight: '600'
                                        }}>
                                            {message.sender === 'assistant' ? '🛡️' : 'J'}
                                        </div>
                                        <div>
                                            <div style={{
                                                padding: '12px 16px',
                                                borderRadius: '12px',
                                                background: message.sender === 'assistant' ? '#e0f2fe' : '#06b6d4',
                                                color: message.sender === 'assistant' ? '#374151' : 'white',
                                                fontSize: '14px',
                                                lineHeight: '1.6'
                                            }}>
                                                {message.text}
                                            </div>
                                            <div style={{
                                                fontSize: '12px',
                                                color: '#9ca3af',
                                                marginTop: '4px',
                                                paddingLeft: '4px'
                                            }}>
                                                {message.time}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Input Area */}
                    <div style={{
                        padding: '20px 24px',
                        borderTop: '1px solid #e5e7eb',
                        background: 'white'
                    }}>
                        <div style={{
                            display: 'flex',
                            gap: '12px',
                            alignItems: 'center'
                        }}>
                            <input
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your question..."
                                style={{
                                    flex: 1,
                                    padding: '12px 16px',
                                    background: '#e0f2fe',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    color: '#374151',
                                    outline: 'none',
                                    transition: 'all 0.2s'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#06b6d4';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(6, 182, 212, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                            <button
                                onClick={handleSendMessage}
                                style={{
                                    padding: '12px 16px',
                                    background: '#06b6d4',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.2s',
                                    fontSize: '18px'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#0891b2';
                                    e.currentTarget.style.transform = 'translateY(-1px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = '#06b6d4';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                ✈️
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}