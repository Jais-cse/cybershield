import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OfficialsDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');

  // Mock data for the dashboard
  const statsData = {
    totalCases: 3,
    totalCasesChange: '+12% from last month',
    critical: 1,
    criticalChange: '-5% from last month',
    resolutionRate: '67%',
    resolutionChange: '+8% from last month',
    avgResponse: '2.3d',
    avgResponseChange: '-15% from last month'
  };

  const casesByStatus = [
    { label: 'Pending', value: 1, color: '#4ade80' },
    { label: 'Under Review', value: 1, color: '#38bdf8' },
    { label: 'Resolved', value: 1, color: '#fbbf24' }
  ];

  const casesByCategory = [
    { label: 'Phishing', value: 1 },
    { label: 'Identity', value: 1 },
    { label: 'Online', value: 1 }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'complaints', label: 'All Complaints', icon: '📋' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'officers', label: 'Officers', icon: '👥' }
  ];

  // Simple donut chart using SVG
  const DonutChart = ({ data }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;

    const createArcPath = (startAngle, endAngle, outerRadius, innerRadius) => {
      const startOuter = {
        x: 100 + outerRadius * Math.cos((startAngle - 90) * Math.PI / 180),
        y: 100 + outerRadius * Math.sin((startAngle - 90) * Math.PI / 180)
      };
      const endOuter = {
        x: 100 + outerRadius * Math.cos((endAngle - 90) * Math.PI / 180),
        y: 100 + outerRadius * Math.sin((endAngle - 90) * Math.PI / 180)
      };
      const startInner = {
        x: 100 + innerRadius * Math.cos((endAngle - 90) * Math.PI / 180),
        y: 100 + innerRadius * Math.sin((endAngle - 90) * Math.PI / 180)
      };
      const endInner = {
        x: 100 + innerRadius * Math.cos((startAngle - 90) * Math.PI / 180),
        y: 100 + innerRadius * Math.sin((startAngle - 90) * Math.PI / 180)
      };

      const largeArc = endAngle - startAngle > 180 ? 1 : 0;

      return `M ${startOuter.x} ${startOuter.y}
              A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${endOuter.x} ${endOuter.y}
              L ${startInner.x} ${startInner.y}
              A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${endInner.x} ${endInner.y}
              Z`;
    };

    return (
      <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto' }}>
        <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
          {data.map((item, index) => {
            const angle = (item.value / total) * 360;
            const path = createArcPath(currentAngle, currentAngle + angle - 1, 80, 50);
            currentAngle += angle;
            return <path key={index} d={path} fill={item.color} />;
          })}
        </svg>
        {/* Labels */}
        <div style={{ position: 'absolute', top: '5px', right: '-80px', fontSize: '12px', color: '#4ade80' }}>
          Pending: {data[0].value}
        </div>
        <div style={{ position: 'absolute', top: '50%', left: '-90px', transform: 'translateY(-50%)', fontSize: '12px', color: '#38bdf8' }}>
          Under Review: {data[1].value}
        </div>
        <div style={{ position: 'absolute', bottom: '5px', right: '-80px', fontSize: '12px', color: '#fbbf24' }}>
          Resolved: {data[2].value}
        </div>
      </div>
    );
  };

  // Simple bar chart
  const BarChart = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    return (
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '180px', paddingTop: '20px' }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ fontSize: '12px', color: '#666' }}>{item.value}</div>
            <div
              style={{
                width: '60px',
                height: `${(item.value / maxValue) * 140}px`,
                background: '#14b8a6',
                borderRadius: '4px 4px 0 0',
                minHeight: '20px'
              }}
            />
            <div style={{ fontSize: '12px', color: '#666' }}>{item.label}</div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f5f5' }}>
      {/* Sidebar */}
      <div style={{
        width: '250px',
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
          padding: '20px',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '20px'
            }}>
              🛡️
            </div>
            <span style={{ fontSize: '20px', fontWeight: '700', color: '#14b8a6' }}>CyberShield</span>
          </div>
        </div>

        {/* User Info */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#14b8a6',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '16px'
            }}>
              D
            </div>
            <div>
              <div style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>Deputy Commissio...</div>
              <div style={{ fontSize: '12px', color: '#888' }}>Official</div>
            </div>
          </div>
          <div style={{ fontSize: '12px', color: '#888' }}>Wallet</div>
          <div style={{
            fontSize: '11px',
            color: '#666',
            background: '#f5f5f5',
            padding: '6px 10px',
            borderRadius: '4px',
            marginTop: '4px',
            fontFamily: 'monospace',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            0x567890abcdef1234567890abcdef...
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '10px' }}>
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSidebarItem(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                border: 'none',
                borderRadius: '10px',
                background: activeSidebarItem === item.id ? '#14b8a6' : 'transparent',
                color: activeSidebarItem === item.id ? 'white' : '#666',
                fontSize: '14px',
                fontWeight: activeSidebarItem === item.id ? '600' : '400',
                cursor: 'pointer',
                marginBottom: '4px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (activeSidebarItem !== item.id) {
                  e.target.style.background = '#f0fdf4';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSidebarItem !== item.id) {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: '20px', borderTop: '1px solid #e5e7eb' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              border: 'none',
              borderRadius: '10px',
              background: 'transparent',
              color: '#666',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#fef2f2';
              e.target.style.color = '#ef4444';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = '#666';
            }}
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '250px', padding: '0' }}>
        {/* Top Header */}
        <div style={{
          background: 'white',
          padding: '16px 30px',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            <span>🌐</span>
            <span style={{ fontSize: '14px', color: '#333' }}>English</span>
            <span style={{ fontSize: '12px', color: '#888' }}>(English)</span>
            <span style={{ fontSize: '12px', color: '#888' }}>▼</span>
          </div>
        </div>

        {/* Page Header */}
        <div style={{ padding: '30px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '24px'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <span style={{
                  background: '#fef3c7',
                  padding: '8px',
                  borderRadius: '8px',
                  fontSize: '24px'
                }}>🛡️</span>
                <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: 0 }}>
                  Officials Dashboard
                </h1>
              </div>
              <p style={{ color: '#666', fontSize: '14px', marginLeft: '48px' }}>
                Full administrative access to all complaints and analytics
              </p>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              border: '2px solid #14b8a6',
              borderRadius: '25px',
              color: '#14b8a6',
              fontWeight: '600',
              fontSize: '14px'
            }}>
              <span>👑</span>
              Administrator Access
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
            {['overview', 'complaints', 'analytics'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '10px 24px',
                  border: 'none',
                  borderRadius: '8px',
                  background: activeTab === tab ? '#14b8a6' : '#e5e7eb',
                  color: activeTab === tab ? 'white' : '#666',
                  fontWeight: '500',
                  fontSize: '14px',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'all 0.2s ease'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Stats Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
            marginBottom: '30px'
          }}>
            {/* Total Cases */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Total Cases</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.totalCases}</div>
                  <div style={{ fontSize: '12px', color: '#10b981', marginTop: '8px' }}>{statsData.totalCasesChange}</div>
                </div>
                <div style={{ fontSize: '24px', color: '#14b8a6' }}>📁</div>
              </div>
            </div>

            {/* Critical */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Critical</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.critical}</div>
                  <div style={{ fontSize: '12px', color: '#ef4444', marginTop: '8px' }}>{statsData.criticalChange}</div>
                </div>
                <div style={{ fontSize: '24px', color: '#ef4444' }}>⚠️</div>
              </div>
            </div>

            {/* Resolution Rate */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Resolution Rate</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.resolutionRate}</div>
                  <div style={{ fontSize: '12px', color: '#10b981', marginTop: '8px' }}>{statsData.resolutionChange}</div>
                </div>
                <div style={{ fontSize: '24px', color: '#10b981' }}>📈</div>
              </div>
            </div>

            {/* Avg Response */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Avg. Response</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.avgResponse}</div>
                  <div style={{ fontSize: '12px', color: '#10b981', marginTop: '8px' }}>{statsData.avgResponseChange}</div>
                </div>
                <div style={{ fontSize: '24px', color: '#14b8a6' }}>⏱️</div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px'
          }}>
            {/* Cases by Status */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
                Cases by Status
              </h3>
              <DonutChart data={casesByStatus} />
            </div>

            {/* Cases by Category */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
                Cases by Category
              </h3>
              <BarChart data={casesByCategory} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficialsDashboard;
