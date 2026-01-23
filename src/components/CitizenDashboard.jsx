import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CitizenDashboard = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('home');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Mock complaints data
  const [complaints, setComplaints] = useState([
    {
      id: 1,
      title: 'Phishing Email from Fake Bank',
      description: 'Received a fraudulent email claiming to be from my bank asking for account credentials. The email contained a link to a fake website.',
      type: 'Phishing Attack',
      status: 'Under Review',
      filedDate: 'Jan 21, 2024',
      documents: 1,
      blockchain: '0x8f7d9c2b1a8e3f4d5c...86e7f6d9'
    },
    {
      id: 2,
      title: 'Online Shopping Fraud',
      description: 'Paid for a product on an e-commerce website but never received it. Seller has disappeared and website is no longer accessible.',
      type: 'Online Fraud',
      status: 'Pending',
      filedDate: 'Jan 19, 2024',
      documents: 2,
      blockchain: '0x1a2b3c4d5e6f7a8b9c...9e8f1a2b'
    }
  ]);

  // Access requests data
  const [accessRequests, setAccessRequests] = useState([
    {
      id: 1,
      officer: 'Officer Sharma',
      message: 'Requesting access to view your complaint'
    }
  ]);

  // Stats calculation
  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    underReview: complaints.filter(c => c.status === 'Under Review').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length
  };

  // Handle access requests
  const handleGrantAccess = (requestId) => {
    setAccessRequests(accessRequests.filter(req => req.id !== requestId));
    alert('Access granted to Officer Sharma');
  };

  const handleDenyAccess = (requestId) => {
    setAccessRequests(accessRequests.filter(req => req.id !== requestId));
    alert('Access denied');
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
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'complaints', label: 'My Complaints', icon: '📋' },
    { id: 'help', label: 'Help Assistant', icon: '💬' }
  ];

  // Complaint Card Component
  const ComplaintCard = ({ complaint }) => {
    const statusColors = getStatusColor(complaint.status);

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
          </div>
          <div style={{ fontSize: '13px', color: '#9ca3af' }}>
            Filed on {complaint.filedDate}
          </div>
        </div>

        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0 0 12px 0' }}>
          {complaint.title}
        </h3>

        <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: '0 0 16px 0' }}>
          {complaint.description}
        </p>

        <div style={{ background: '#f9fafb', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
          <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Blockchain Transaction</div>
          <div style={{ fontSize: '12px', color: '#374151', fontFamily: 'monospace' }}>{complaint.blockchain}</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#6b7280' }}>
            <span>📄</span>
            <span>{complaint.documents} Document{complaint.documents !== 1 ? 's' : ''}</span>
          </div>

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
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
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
            <span style={{ fontSize: '16px' }}>↗</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', display: 'flex' }}>
      {/* Complaint Detail Modal */}
      {selectedComplaint && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}
          onClick={() => setSelectedComplaint(null)}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            maxWidth: '900px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}
            onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div style={{
              padding: '24px',
              borderBottom: '1px solid #e5e7eb',
              position: 'sticky',
              top: 0,
              background: 'white',
              zIndex: 10
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', margin: '0 0 12px 0' }}>
                    {selectedComplaint.title}
                  </h2>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <span style={{
                      padding: '6px 14px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      fontWeight: '600',
                      background: getStatusColor(selectedComplaint.status).bg,
                      color: getStatusColor(selectedComplaint.status).text,
                      border: `1px solid ${getStatusColor(selectedComplaint.status).border}`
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
                  </div>
                </div>
                <button
                  onClick={() => setSelectedComplaint(null)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    background: 'white',
                    cursor: 'pointer',
                    fontSize: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#fee2e2'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div style={{ padding: '24px' }}>
              {/* Case Information */}
              <div style={{
                background: '#f9fafb',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '20px'
              }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Filed Date</div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: '#374151' }}>{selectedComplaint.filedDate}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Documents</div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: '#374151' }}>{selectedComplaint.documents} file(s)</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>Case ID</div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: '#374151' }}>#{selectedComplaint.id}</div>
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Description
                </h3>
                <p style={{
                  fontSize: '15px',
                  color: '#374151',
                  lineHeight: '1.7',
                  background: '#f9fafb',
                  padding: '16px',
                  borderRadius: '8px',
                  margin: 0
                }}>
                  {selectedComplaint.description}
                </p>
              </div>

              {/* Blockchain Transaction */}
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Blockchain Transaction
                </h3>
                <div style={{
                  background: '#f9fafb',
                  padding: '16px',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '13px', fontFamily: 'monospace', color: '#374151', wordBreak: 'break-all' }}>
                    {selectedComplaint.blockchain}
                  </div>
                </div>
              </div>

              {/* Evidence Section */}
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
                  Evidence & Documents
                </h3>
                <div style={{
                  background: '#f9fafb',
                  padding: '16px',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    {selectedComplaint.documents} document(s) attached to this complaint
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                if (item.id === 'help') {
                  navigate('/assistant');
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
                Welcome back, John
              </h1>
              <p style={{ fontSize: '15px', color: '#6b7280', margin: 0 }}>
                Manage your cyber crime complaints securely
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
              <button onClick={() => navigate("/file-complaint")}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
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
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(6, 182, 212, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#06b6d4';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                <span style={{ fontSize: '18px' }}>➕</span>
                <span>File New Complaint</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        {activeView === 'home' && (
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
                <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Total Complaints</div>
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
        )}

        {/* Data Protection Notice */}
        {activeView === 'home' && (
          <div style={{
            background: 'linear-gradient(135deg, #ecfeff, #cffafe)',
            border: '1px solid #a5f3fc',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              flexShrink: 0
            }}>
              🔒
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0e7490', margin: '0 0 4px 0' }}>
                Your Data is Protected
              </h3>
              <p style={{ fontSize: '14px', color: '#155e75', margin: 0 }}>
                All your complaints and documents are encrypted and stored on the blockchain. Only authorized personnel with your explicit permission can access your information.
              </p>
            </div>
          </div>
        )}

        {/* My Complaints Section */}
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#111827', marginBottom: '20px' }}>
            My Complaints
          </h2>

          {/* Pending Access Requests */}
          {accessRequests.length > 0 && (
            <div style={{
              background: 'linear-gradient(135deg, #fff7ed, #ffedd5)',
              border: '1px solid #fed7aa',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <span style={{ fontSize: '20px' }}>🔒</span>
                <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#9a3412', margin: 0 }}>
                  Pending Access Requests
                </h3>
              </div>

              {accessRequests.map(request => (
                <div key={request.id} style={{
                  background: 'white',
                  borderRadius: '8px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>
                      {request.officer}
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280' }}>
                      {request.message}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => handleDenyAccess(request.id)}
                      style={{
                        padding: '10px 20px',
                        background: 'white',
                        color: '#6b7280',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#f3f4f6';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'white';
                      }}
                    >
                      Deny
                    </button>
                    <button
                      onClick={() => handleGrantAccess(request.id)}
                      style={{
                        padding: '10px 20px',
                        background: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#059669';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#10b981';
                      }}
                    >
                      Grant Access
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Complaints List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {complaints.map(complaint => (
              <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;