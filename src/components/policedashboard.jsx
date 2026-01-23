import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PoliceDashboard = () => {
    const navigate = useNavigate();
    const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');

    // Mock complaints data
    const [complaints, setComplaints] = useState([
        {
            id: 1,
            title: 'Phishing Email from Fake Bank',
            description: 'Received a fraudulent email claiming to be from my bank asking for account credentials. The email contained a link to a fake website.',
            type: 'Phishing Attack',
            status: 'Under Review',
            documents: 1,
            txId: '0x8f7d9c2b1a8e3f...',
            filedDate: 'Jan 21, 2024',
            accessRequired: false
        },
        {
            id: 2,
            title: 'Online Shopping Fraud',
            description: 'Paid money for a product online but never received it. Seller is not responding.',
            type: 'Online Fraud',
            status: 'Pending',
            documents: 0,
            txId: '0x4a5b6c7d8e9f0a...',
            filedDate: 'Jan 19, 2024',
            accessRequired: true
        },
        {
            id: 3,
            title: 'Social Media Account Hacked',
            description: 'My social media account was compromised and used to send malicious links to my contacts.',
            type: 'Identity Theft',
            status: 'Resolved',
            documents: 2,
            txId: '0x9e8d7c6b5a4f3e...',
            filedDate: 'Jan 16, 2024',
            accessRequired: false
        }
    ]);

    // Stats calculation
    const stats = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === 'Pending').length,
        underReview: complaints.filter(c => c.status === 'Under Review').length,
        resolved: complaints.filter(c => c.status === 'Resolved').length
    };

    // Filter complaints
    const filteredComplaints = complaints.filter(c => {
        const matchSearch =
            c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.type.toLowerCase().includes(searchTerm.toLowerCase());

        const matchStatus = statusFilter === 'All Status' || c.status === statusFilter;

        return matchSearch && matchStatus;
    });

    // Handle status change
    const handleStatusChange = (id, newStatus) => {
        setComplaints(prev =>
            prev.map(c => c.id === id ? { ...c, status: newStatus } : c)
        );
    };

    // Handle request access
    const handleRequestAccess = (id) => {
        alert(`Access request sent for complaint #${id}`);
        setComplaints(prev =>
            prev.map(c => c.id === id ? { ...c, accessRequired: false } : c)
        );
    };

    // Get status color
    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending':
                return { bg: '#fef3c7', text: '#f59e0b', border: '#fbbf24' };
            case 'Under Review':
                return { bg: '#dbeafe', text: '#3b82f6', border: '#60a5fa' };
            case 'Resolved':
                return { bg: '#d1fae5', text: '#10b981', border: '#34d399' };
            default:
                return { bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db' };
        }
    };

    // Sidebar items
    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'complaints', label: 'Complaints', icon: '📋' },
        { id: 'access', label: 'Access Requests', icon: '🔐' }
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#f9fafb' }}>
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
                {/* Logo */}
                <div style={{
                    padding: '24px 20px',
                    borderBottom: '1px solid #e5e7eb'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '22px'
                        }}>
                            🛡️
                        </div>
                        <span style={{ fontSize: '22px', fontWeight: '700', color: '#06b6d4' }}>CyberShield</span>
                    </div>
                </div>

                {/* User Info */}
                <div style={{
                    padding: '20px',
                    borderBottom: '1px solid #e5e7eb'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: '#06b6d4',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: '600',
                            fontSize: '18px'
                        }}>
                            O
                        </div>
                        <div>
                            <div style={{ fontWeight: '600', color: '#111827', fontSize: '15px' }}>Officer Sharma</div>
                            <div style={{ fontSize: '13px', color: '#6b7280' }}>Police</div>
                        </div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '6px' }}>Wallet</div>
                    <div style={{
                        fontSize: '11px',
                        color: '#4b5563',
                        background: '#f3f4f6',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        fontFamily: 'monospace',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                    }}>
                        0x8f7d9c2b1a8e3f4b5c6d7e8f9a0b1c2d...
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, padding: '12px' }}>
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSidebarItem(item.id)}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '14px 16px',
                                border: 'none',
                                borderRadius: '10px',
                                background: activeSidebarItem === item.id ? '#06b6d4' : 'transparent',
                                color: activeSidebarItem === item.id ? 'white' : '#6b7280',
                                fontSize: '15px',
                                fontWeight: activeSidebarItem === item.id ? '600' : '500',
                                cursor: 'pointer',
                                marginBottom: '6px',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                if (activeSidebarItem !== item.id) {
                                    e.currentTarget.style.background = '#f0f9ff';
                                    e.currentTarget.style.color = '#0891b2';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeSidebarItem !== item.id) {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = '#6b7280';
                                }
                            }}
                        >
                            <span style={{ fontSize: '18px' }}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* Logout */}
                <div style={{ padding: '20px', borderTop: '1px solid #e5e7eb' }}>
                    <button
                        onClick={() => {
                            localStorage.removeItem('policeLoggedIn');
                            navigate('/police');
                        }}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 16px',
                            border: 'none',
                            borderRadius: '10px',
                            background: 'transparent',
                            color: '#6b7280',
                            fontSize: '15px',
                            fontWeight: '500',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#fef2f2';
                            e.currentTarget.style.color = '#ef4444';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#6b7280';
                        }}
                    >
                        <span style={{ fontSize: '18px' }}>🚪</span>
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, marginLeft: '260px' }}>
                {/* Header */}
                <div style={{
                    background: 'white',
                    padding: '24px 32px',
                    borderBottom: '1px solid #e5e7eb'
                }}>
                    <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#111827', margin: '0 0 6px 0' }}>
                        Police Dashboard
                    </h1>
                    <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
                        View and manage cyber crime complaints
                    </p>
                </div>

                {/* Content */}
                <div style={{ padding: '32px' }}>
                    {/* Stats Cards */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '20px',
                        marginBottom: '32px'
                    }}>
                        {/* Total Cases */}
                        <div style={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '24px',
                            border: '1px solid #e5e7eb',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Total Cases</div>
                                <div style={{ fontSize: '24px' }}>📁</div>
                            </div>
                            <div style={{ fontSize: '36px', fontWeight: '700', color: '#111827' }}>{stats.total}</div>
                        </div>

                        {/* Pending */}
                        <div style={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '24px',
                            border: '1px solid #e5e7eb',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Pending</div>
                                <div style={{ fontSize: '24px' }}>⏱️</div>
                            </div>
                            <div style={{ fontSize: '36px', fontWeight: '700', color: '#111827' }}>{stats.pending}</div>
                        </div>

                        {/* Under Review */}
                        <div style={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '24px',
                            border: '1px solid #e5e7eb',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Under Review</div>
                                <div style={{ fontSize: '24px' }}>👁️</div>
                            </div>
                            <div style={{ fontSize: '36px', fontWeight: '700', color: '#111827' }}>{stats.underReview}</div>
                        </div>

                        {/* Resolved */}
                        <div style={{
                            background: 'white',
                            borderRadius: '12px',
                            padding: '24px',
                            border: '1px solid #e5e7eb',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Resolved</div>
                                <div style={{ fontSize: '24px' }}>✅</div>
                            </div>
                            <div style={{ fontSize: '36px', fontWeight: '700', color: '#111827' }}>{stats.resolved}</div>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div style={{
                        background: 'white',
                        borderRadius: '12px',
                        padding: '20px',
                        border: '1px solid #e5e7eb',
                        marginBottom: '24px',
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'center'
                    }}>
                        {/* Search */}
                        <div style={{ flex: 1, position: 'relative' }}>
                            <span style={{
                                position: 'absolute',
                                left: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                fontSize: '18px',
                                color: '#9ca3af'
                            }}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search complaints..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 16px 12px 44px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    background: '#f9fafb',
                                    transition: 'all 0.2s ease'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#06b6d4';
                                    e.target.style.background = 'white';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.background = '#f9fafb';
                                }}
                            />
                        </div>

                        {/* Filter */}
                        <div style={{ position: 'relative' }}>
                            <span style={{
                                position: 'absolute',
                                left: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                fontSize: '16px',
                                color: '#9ca3af'
                            }}>⚙️</span>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                style={{
                                    padding: '12px 40px 12px 44px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    background: '#f9fafb',
                                    cursor: 'pointer',
                                    color: '#374151',
                                    fontWeight: '500'
                                }}
                            >
                                <option>All Status</option>
                                <option>Pending</option>
                                <option>Under Review</option>
                                <option>Resolved</option>
                            </select>
                        </div>
                    </div>

                    {/* Complaints List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {filteredComplaints.length === 0 ? (
                            <div style={{
                                background: 'white',
                                borderRadius: '12px',
                                padding: '60px 20px',
                                border: '1px solid #e5e7eb',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                                <p style={{ color: '#6b7280', fontSize: '16px', margin: 0 }}>No complaints found</p>
                            </div>
                        ) : (
                            filteredComplaints.map((complaint) => {
                                const statusColors = getStatusColor(complaint.status);
                                return (
                                    <div
                                        key={complaint.id}
                                        style={{
                                            background: 'white',
                                            borderRadius: '12px',
                                            padding: '24px',
                                            border: '1px solid #e5e7eb',
                                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                                            transition: 'all 0.2s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                                            e.currentTarget.style.borderColor = '#d1d5db';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
                                            e.currentTarget.style.borderColor = '#e5e7eb';
                                        }}
                                    >
                                        {/* Header */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                                <span style={{
                                                    padding: '6px 14px',
                                                    borderRadius: '20px',
                                                    fontSize: '13px',
                                                    fontWeight: '600',
                                                    background: statusColors.bg,
                                                    color: statusColors.text,
                                                    border: `1px solid ${statusColors.border}`
                                                }}>
                                                    {complaint.status}
                                                </span>
                                                <span style={{
                                                    padding: '6px 14px',
                                                    borderRadius: '20px',
                                                    fontSize: '13px',
                                                    fontWeight: '500',
                                                    background: '#fef3c7',
                                                    color: '#d97706'
                                                }}>
                                                    {complaint.type}
                                                </span>
                                                {complaint.accessRequired && (
                                                    <span style={{
                                                        padding: '6px 14px',
                                                        borderRadius: '20px',
                                                        fontSize: '13px',
                                                        fontWeight: '500',
                                                        background: '#fee2e2',
                                                        color: '#dc2626'
                                                    }}>
                                                        Access Required
                                                    </span>
                                                )}
                                            </div>
                                            <div style={{ fontSize: '13px', color: '#9ca3af' }}>
                                                Filed: {complaint.filedDate}
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h3 style={{
                                            fontSize: '20px',
                                            fontWeight: '600',
                                            color: '#111827',
                                            margin: '0 0 12px 0'
                                        }}>
                                            {complaint.title}
                                        </h3>

                                        {/* Description */}
                                        <p style={{
                                            fontSize: '14px',
                                            color: '#6b7280',
                                            lineHeight: '1.6',
                                            margin: '0 0 16px 0'
                                        }}>
                                            {complaint.description}
                                        </p>

                                        {/* Footer */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
                                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#6b7280' }}>
                                                    <span>📄</span>
                                                    <span>{complaint.documents} Document{complaint.documents !== 1 ? 's' : ''}</span>
                                                </div>
                                                <div style={{ fontSize: '12px', color: '#9ca3af', fontFamily: 'monospace' }}>
                                                    TX: {complaint.txId}
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                {complaint.accessRequired ? (
                                                    <button
                                                        onClick={() => handleRequestAccess(complaint.id)}
                                                        style={{
                                                            padding: '10px 20px',
                                                            background: '#06b6d4',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '8px',
                                                            fontSize: '14px',
                                                            fontWeight: '600',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.2s ease'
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
                                                        Request Access
                                                    </button>
                                                ) : (
                                                    <>
                                                        <select
                                                            value={complaint.status}
                                                            onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                                                            style={{
                                                                padding: '10px 16px',
                                                                border: '1px solid #e5e7eb',
                                                                borderRadius: '8px',
                                                                fontSize: '14px',
                                                                fontWeight: '500',
                                                                color: '#374151',
                                                                background: 'white',
                                                                cursor: 'pointer',
                                                                outline: 'none'
                                                            }}
                                                        >
                                                            <option>Pending</option>
                                                            <option>Under Review</option>
                                                            <option>Resolved</option>
                                                        </select>
                                                        <button
                                                            style={{
                                                                padding: '10px 20px',
                                                                background: 'white',
                                                                color: '#06b6d4',
                                                                border: '1px solid #06b6d4',
                                                                borderRadius: '8px',
                                                                fontSize: '14px',
                                                                fontWeight: '600',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s ease'
                                                            }}
                                                            onMouseEnter={(e) => {
                                                                e.currentTarget.style.background = '#06b6d4';
                                                                e.currentTarget.style.color = 'white';
                                                            }}
                                                            onMouseLeave={(e) => {
                                                                e.currentTarget.style.background = 'white';
                                                                e.currentTarget.style.color = '#06b6d4';
                                                            }}
                                                        >
                                                            View Details
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PoliceDashboard;
