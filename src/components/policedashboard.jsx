import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PoliceDashboard = () => {
    const navigate = useNavigate();
    const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

    // Mock complaints data
    const [complaints, setComplaints] = useState([
        {
            id: 1,
            title: 'Phishing Email from Fake Bank',
            description: 'Received a fraudulent email claiming to be from my bank asking for account credentials. The email contained a link to a fake website.',
            type: 'Phishing Attack',
            status: 'Under Review',
            priority: 'High',
            documents: 1,
            txId: '0x8f7d9c2b1a8e3f...',
            filedDate: 'Jan 21, 2024',
            accessRequired: false,
            reporter: 'Anonymous',
            evidence: ['screenshot_email.png'],
            notes: [
                { date: 'Jan 21, 2024', text: 'Case received and assigned', author: 'System' },
                { date: 'Jan 22, 2024', text: 'Initial review started', author: 'Officer Sharma' }
            ]
        },
        {
            id: 2,
            title: 'Online Shopping Fraud',
            description: 'Paid money for a product online but never received it. Seller is not responding.',
            type: 'Online Fraud',
            status: 'Pending',
            priority: 'Medium',
            documents: 0,
            txId: '0x4a5b6c7d8e9f0a...',
            filedDate: 'Jan 19, 2024',
            accessRequired: true,
            reporter: 'John D.',
            evidence: [],
            notes: [
                { date: 'Jan 19, 2024', text: 'Case filed', author: 'System' }
            ]
        },
        {
            id: 3,
            title: 'Social Media Account Hacked',
            description: 'My social media account was compromised and used to send malicious links to my contacts.',
            type: 'Identity Theft',
            status: 'Resolved',
            priority: 'High',
            documents: 2,
            txId: '0x9e8d7c6b5a4f3e...',
            filedDate: 'Jan 16, 2024',
            accessRequired: false,
            reporter: 'Anonymous',
            evidence: ['account_activity.pdf', 'messages_screenshot.png'],
            notes: [
                { date: 'Jan 16, 2024', text: 'Case filed', author: 'System' },
                { date: 'Jan 17, 2024', text: 'Investigation started', author: 'Officer Sharma' },
                { date: 'Jan 20, 2024', text: 'Account recovered, case resolved', author: 'Officer Sharma' }
            ]
        }
    ]);

    // Access requests data
    const [accessRequests, setAccessRequests] = useState([
        { id: 1, complaintId: 2, requestedBy: 'Officer Sharma', requestDate: 'Jan 20, 2024', status: 'Pending', reason: 'Need full case details for investigation' },
        { id: 2, complaintId: 4, requestedBy: 'Officer Kumar', requestDate: 'Jan 18, 2024', status: 'Approved', reason: 'Cross-reference with related case' },
        { id: 3, complaintId: 5, requestedBy: 'Officer Sharma', requestDate: 'Jan 15, 2024', status: 'Denied', reason: 'Initial case review' }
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
        if (selectedComplaint && selectedComplaint.id === id) {
            setSelectedComplaint(prev => ({ ...prev, status: newStatus }));
        }
    };

    // Handle request access
    const handleRequestAccess = (id) => {
        alert(`Access request sent for complaint #${id}`);
        setComplaints(prev =>
            prev.map(c => c.id === id ? { ...c, accessRequired: false } : c)
        );
    };

    // Handle add note
    const [newNote, setNewNote] = useState('');
    const handleAddNote = (complaintId) => {
        if (!newNote.trim()) return;
        const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        setComplaints(prev =>
            prev.map(c => c.id === complaintId ? {
                ...c,
                notes: [...c.notes, { date: today, text: newNote, author: 'Officer Sharma' }]
            } : c)
        );
        if (selectedComplaint && selectedComplaint.id === complaintId) {
            setSelectedComplaint(prev => ({
                ...prev,
                notes: [...prev.notes, { date: today, text: newNote, author: 'Officer Sharma' }]
            }));
        }
        setNewNote('');
    };

    // Handle access request actions
    const handleAccessRequestAction = (requestId, action) => {
        setAccessRequests(prev =>
            prev.map(r => r.id === requestId ? { ...r, status: action } : r)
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
            case 'Approved':
                return { bg: '#d1fae5', text: '#10b981', border: '#34d399' };
            case 'Denied':
                return { bg: '#fee2e2', text: '#ef4444', border: '#fca5a5' };
            default:
                return { bg: '#f3f4f6', text: '#6b7280', border: '#d1d5db' };
        }
    };

    // Get priority color
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'Critical':
                return { bg: '#fee2e2', text: '#dc2626' };
            case 'High':
                return { bg: '#ffedd5', text: '#ea580c' };
            case 'Medium':
                return { bg: '#fef3c7', text: '#d97706' };
            case 'Low':
                return { bg: '#d1fae5', text: '#059669' };
            default:
                return { bg: '#f3f4f6', text: '#6b7280' };
        }
    };

    // Sidebar items
    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'complaints', label: 'Complaints', icon: '📋' },
        { id: 'access', label: 'Access Requests', icon: '🔐' }
    ];

    // Stats Cards Component
    const StatsCards = () => (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            marginBottom: '32px'
        }}>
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
                <div style={{ fontSize: '36px', fontWeight: '700', color: '#f59e0b' }}>{stats.pending}</div>
            </div>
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
                <div style={{ fontSize: '36px', fontWeight: '700', color: '#3b82f6' }}>{stats.underReview}</div>
            </div>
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
                <div style={{ fontSize: '36px', fontWeight: '700', color: '#10b981' }}>{stats.resolved}</div>
            </div>
        </div>
    );

    // Complaint Card Component
    const ComplaintCard = ({ complaint }) => {
        const statusColors = getStatusColor(complaint.status);
        const priorityColors = getPriorityColor(complaint.priority);

        return (
            <div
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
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
                            background: '#e0e7ff',
                            color: '#4f46e5'
                        }}>
                            {complaint.type}
                        </span>
                        <span style={{
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '13px',
                            fontWeight: '500',
                            background: priorityColors.bg,
                            color: priorityColors.text
                        }}>
                            {complaint.priority}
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
                                🔒 Access Required
                            </span>
                        )}
                    </div>
                    <div style={{ fontSize: '13px', color: '#9ca3af' }}>
                        Filed: {complaint.filedDate}
                    </div>
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0 0 12px 0' }}>
                    {complaint.title}
                </h3>

                <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: '0 0 16px 0' }}>
                    {complaint.description}
                </p>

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
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = '#06b6d4';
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
                                    onClick={() => setSelectedComplaint(complaint)}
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
    };

    // Complaint Detail View
    const ComplaintDetailView = () => {
        if (!selectedComplaint) return null;
        const statusColors = getStatusColor(selectedComplaint.status);
        const priorityColors = getPriorityColor(selectedComplaint.priority);

        return (
            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
                    <button
                        onClick={() => setSelectedComplaint(null)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#06b6d4',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: '500',
                            marginBottom: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}
                    >
                        ← Back to complaints
                    </button>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', margin: '0 0 12px 0' }}>
                                {selectedComplaint.title}
                            </h2>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <span style={{
                                    padding: '6px 14px',
                                    borderRadius: '20px',
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    background: statusColors.bg,
                                    color: statusColors.text,
                                    border: `1px solid ${statusColors.border}`
                                }}>
                                    {selectedComplaint.status}
                                </span>
                                <span style={{
                                    padding: '6px 14px',
                                    borderRadius: '20px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                    background: '#e0e7ff',
                                    color: '#4f46e5'
                                }}>
                                    {selectedComplaint.type}
                                </span>
                                <span style={{
                                    padding: '6px 14px',
                                    borderRadius: '20px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                    background: priorityColors.bg,
                                    color: priorityColors.text
                                }}>
                                    {selectedComplaint.priority} Priority
                                </span>
                            </div>
                        </div>
                        <select
                            value={selectedComplaint.status}
                            onChange={(e) => handleStatusChange(selectedComplaint.id, e.target.value)}
                            style={{
                                padding: '10px 16px',
                                border: '1px solid #e5e7eb',
                                borderRadius: '8px',
                                fontSize: '14px',
                                fontWeight: '500',
                                color: '#374151',
                                background: 'white',
                                cursor: 'pointer'
                            }}
                        >
                            <option>Pending</option>
                            <option>Under Review</option>
                            <option>Resolved</option>
                        </select>
                    </div>
                </div>

                {/* Content */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0' }}>
                    {/* Main Content */}
                    <div style={{ padding: '24px', borderRight: '1px solid #e5e7eb' }}>
                        {/* Description */}
                        <div style={{ marginBottom: '24px' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Description
                            </h3>
                            <p style={{ fontSize: '15px', color: '#374151', lineHeight: '1.7', margin: 0, background: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
                                {selectedComplaint.description}
                            </p>
                        </div>

                        {/* Evidence */}
                        <div style={{ marginBottom: '24px' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Evidence ({selectedComplaint.evidence.length})
                            </h3>
                            {selectedComplaint.evidence.length > 0 ? (
                                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                    {selectedComplaint.evidence.map((file, index) => (
                                        <div key={index} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '12px 16px',
                                            background: '#f9fafb',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: '8px',
                                            cursor: 'pointer'
                                        }}>
                                            <span>📎</span>
                                            <span style={{ fontSize: '14px', color: '#374151' }}>{file}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ fontSize: '14px', color: '#9ca3af', margin: 0 }}>No evidence files attached</p>
                            )}
                        </div>

                        {/* Case Notes */}
                        <div>
                            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Case Notes
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                                {selectedComplaint.notes.map((note, index) => (
                                    <div key={index} style={{
                                        padding: '16px',
                                        background: '#f9fafb',
                                        borderRadius: '8px',
                                        borderLeft: '3px solid #06b6d4'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{note.author}</span>
                                            <span style={{ fontSize: '12px', color: '#9ca3af' }}>{note.date}</span>
                                        </div>
                                        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>{note.text}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Add Note */}
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <input
                                    type="text"
                                    placeholder="Add a note..."
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                    style={{
                                        flex: 1,
                                        padding: '12px 16px',
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '8px',
                                        fontSize: '14px',
                                        outline: 'none'
                                    }}
                                    onKeyPress={(e) => e.key === 'Enter' && handleAddNote(selectedComplaint.id)}
                                />
                                <button
                                    onClick={() => handleAddNote(selectedComplaint.id)}
                                    style={{
                                        padding: '12px 24px',
                                        background: '#06b6d4',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Add Note
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div style={{ padding: '24px', background: '#f9fafb' }}>
                        <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Case Information
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Case ID</p>
                                <p style={{ fontSize: '14px', fontWeight: '600', color: '#374151', margin: 0 }}>#{selectedComplaint.id}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Filed Date</p>
                                <p style={{ fontSize: '14px', fontWeight: '500', color: '#374151', margin: 0 }}>{selectedComplaint.filedDate}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Reporter</p>
                                <p style={{ fontSize: '14px', fontWeight: '500', color: '#374151', margin: 0 }}>{selectedComplaint.reporter}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Transaction ID</p>
                                <p style={{ fontSize: '12px', fontFamily: 'monospace', color: '#374151', margin: 0, wordBreak: 'break-all' }}>{selectedComplaint.txId}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Documents</p>
                                <p style={{ fontSize: '14px', fontWeight: '500', color: '#374151', margin: 0 }}>{selectedComplaint.documents} file(s)</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #e5e7eb' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#6b7280', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Quick Actions
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <button style={{
                                    padding: '12px',
                                    background: 'white',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    color: '#374151',
                                    cursor: 'pointer',
                                    textAlign: 'left'
                                }}>
                                    📤 Export Case Report
                                </button>
                                <button style={{
                                    padding: '12px',
                                    background: 'white',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    color: '#374151',
                                    cursor: 'pointer',
                                    textAlign: 'left'
                                }}>
                                    📧 Contact Reporter
                                </button>
                                <button style={{
                                    padding: '12px',
                                    background: 'white',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    color: '#374151',
                                    cursor: 'pointer',
                                    textAlign: 'left'
                                }}>
                                    🔗 Link Related Case
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // Dashboard Overview Content
    const DashboardOverview = () => (
        <>
            <StatsCards />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                {/* Recent Activity */}
                <div style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '24px',
                    border: '1px solid #e5e7eb'
                }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {complaints.slice(0, 3).flatMap(c => c.notes.slice(-1)).map((note, index) => (
                            <div key={index} style={{
                                padding: '12px',
                                background: '#f9fafb',
                                borderRadius: '8px',
                                borderLeft: '3px solid #06b6d4'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>{note.author}</span>
                                    <span style={{ fontSize: '12px', color: '#9ca3af' }}>{note.date}</span>
                                </div>
                                <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>{note.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Stats */}
                <div style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '24px',
                    border: '1px solid #e5e7eb'
                }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>Case Distribution</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ flex: 1, background: '#e5e7eb', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                                <div style={{ width: `${(stats.pending / stats.total) * 100}%`, height: '100%', background: '#f59e0b' }} />
                            </div>
                            <span style={{ fontSize: '13px', color: '#6b7280', width: '100px' }}>Pending ({stats.pending})</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ flex: 1, background: '#e5e7eb', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                                <div style={{ width: `${(stats.underReview / stats.total) * 100}%`, height: '100%', background: '#3b82f6' }} />
                            </div>
                            <span style={{ fontSize: '13px', color: '#6b7280', width: '100px' }}>Review ({stats.underReview})</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ flex: 1, background: '#e5e7eb', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                                <div style={{ width: `${(stats.resolved / stats.total) * 100}%`, height: '100%', background: '#10b981' }} />
                            </div>
                            <span style={{ fontSize: '13px', color: '#6b7280', width: '100px' }}>Resolved ({stats.resolved})</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Complaints */}
            <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid #e5e7eb'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>Recent Complaints</h3>
                    <button
                        onClick={() => setActiveSidebarItem('complaints')}
                        style={{
                            padding: '8px 16px',
                            background: '#06b6d4',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '13px',
                            fontWeight: '500',
                            cursor: 'pointer'
                        }}
                    >
                        View All
                    </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {complaints.slice(0, 2).map((complaint) => (
                        <ComplaintCard key={complaint.id} complaint={complaint} />
                    ))}
                </div>
            </div>
        </>
    );

    // Complaints List Content
    const ComplaintsListContent = () => (
        <>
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
                            background: '#f9fafb'
                        }}
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{
                        padding: '12px 16px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '14px',
                        background: '#f9fafb',
                        cursor: 'pointer'
                    }}
                >
                    <option>All Status</option>
                    <option>Pending</option>
                    <option>Under Review</option>
                    <option>Resolved</option>
                </select>
            </div>

            {/* Complaints */}
            {selectedComplaint ? (
                <ComplaintDetailView />
            ) : (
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
                        filteredComplaints.map((complaint) => (
                            <ComplaintCard key={complaint.id} complaint={complaint} />
                        ))
                    )}
                </div>
            )}
        </>
    );

    // Access Requests Content
    const AccessRequestsContent = () => (
        <div>
            <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Access Requests</h2>
                <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Manage requests for accessing restricted complaint data</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {accessRequests.map((request) => {
                    const statusColors = getStatusColor(request.status);
                    return (
                        <div
                            key={request.id}
                            style={{
                                background: 'white',
                                borderRadius: '12px',
                                padding: '24px',
                                border: '1px solid #e5e7eb'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
                                            Complaint #{request.complaintId}
                                        </h3>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            background: statusColors.bg,
                                            color: statusColors.text
                                        }}>
                                            {request.status}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
                                        Requested by <strong>{request.requestedBy}</strong> on {request.requestDate}
                                    </p>
                                </div>
                            </div>

                            <div style={{ padding: '12px 16px', background: '#f9fafb', borderRadius: '8px', marginBottom: '16px' }}>
                                <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 4px 0' }}>Reason:</p>
                                <p style={{ fontSize: '14px', color: '#374151', margin: 0 }}>{request.reason}</p>
                            </div>

                            {request.status === 'Pending' && (
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button
                                        onClick={() => handleAccessRequestAction(request.id, 'Approved')}
                                        style={{
                                            padding: '10px 20px',
                                            background: '#10b981',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        ✓ Approve
                                    </button>
                                    <button
                                        onClick={() => handleAccessRequestAction(request.id, 'Denied')}
                                        style={{
                                            padding: '10px 20px',
                                            background: 'white',
                                            color: '#ef4444',
                                            border: '1px solid #ef4444',
                                            borderRadius: '8px',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        ✗ Deny
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );

    // Get page title
    const getPageTitle = () => {
        switch (activeSidebarItem) {
            case 'dashboard': return 'Police Dashboard';
            case 'complaints': return 'All Complaints';
            case 'access': return 'Access Requests';
            default: return 'Police Dashboard';
        }
    };

    // Render main content
    const renderMainContent = () => {
        switch (activeSidebarItem) {
            case 'dashboard':
                return <DashboardOverview />;
            case 'complaints':
                return <ComplaintsListContent />;
            case 'access':
                return <AccessRequestsContent />;
            default:
                return <DashboardOverview />;
        }
    };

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
                <div style={{ padding: '24px 20px', borderBottom: '1px solid #e5e7eb' }}>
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
                <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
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
                            onClick={() => {
                                setActiveSidebarItem(item.id);
                                setSelectedComplaint(null);
                            }}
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
                            {item.id === 'access' && accessRequests.filter(r => r.status === 'Pending').length > 0 && (
                                <span style={{
                                    marginLeft: 'auto',
                                    padding: '2px 8px',
                                    background: activeSidebarItem === item.id ? 'white' : '#ef4444',
                                    color: activeSidebarItem === item.id ? '#06b6d4' : 'white',
                                    borderRadius: '10px',
                                    fontSize: '12px',
                                    fontWeight: '600'
                                }}>
                                    {accessRequests.filter(r => r.status === 'Pending').length}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>

                {/* Logout */}
                <div style={{ padding: '20px', borderTop: '1px solid #e5e7eb' }}>
                    <button
                        onClick={() => {
                            localStorage.removeItem('policeLoggedIn');
                            navigate('/');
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
                        {getPageTitle()}
                    </h1>
                    <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
                        View and manage cyber crime complaints
                    </p>
                </div>

                {/* Content */}
                <div style={{ padding: '32px' }}>
                    {renderMainContent()}
                </div>
            </div>
        </div>
    );
};

export default PoliceDashboard;
