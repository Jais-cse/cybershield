import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OfficialsDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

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

  // Mock complaints data
  const complaintsData = [
    {
      id: 'CYB-001',
      title: 'Phishing Email Attack',
      category: 'Phishing',
      status: 'Pending',
      priority: 'High',
      date: '2026-01-20',
      reporter: 'Anonymous',
      description: 'Received suspicious email claiming to be from bank requesting login credentials.',
      assignedTo: 'Officer Kumar'
    },
    {
      id: 'CYB-002',
      title: 'Identity Theft Report',
      category: 'Identity',
      status: 'Under Review',
      priority: 'Critical',
      date: '2026-01-18',
      reporter: 'John D.',
      description: 'Someone opened credit cards using my personal information.',
      assignedTo: 'Officer Singh'
    },
    {
      id: 'CYB-003',
      title: 'Online Harassment',
      category: 'Online',
      status: 'Resolved',
      priority: 'Medium',
      date: '2026-01-15',
      reporter: 'Anonymous',
      description: 'Persistent harassment on social media platforms.',
      assignedTo: 'Officer Patel'
    }
  ];

  // Mock officers data
  const officersData = [
    { id: 1, name: 'Officer Kumar', badge: 'KUM-4521', department: 'Cyber Fraud', cases: 12, status: 'Active' },
    { id: 2, name: 'Officer Singh', badge: 'SIN-3892', department: 'Identity Theft', cases: 8, status: 'Active' },
    { id: 3, name: 'Officer Patel', badge: 'PAT-2156', department: 'Online Crimes', cases: 15, status: 'Active' },
    { id: 4, name: 'Officer Sharma', badge: 'SHA-7834', department: 'Cyber Fraud', cases: 6, status: 'On Leave' }
  ];

  // Analytics data
  const monthlyData = [
    { month: 'Aug', cases: 15 },
    { month: 'Sep', cases: 22 },
    { month: 'Oct', cases: 18 },
    { month: 'Nov', cases: 25 },
    { month: 'Dec', cases: 20 },
    { month: 'Jan', cases: 3 }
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
  const BarChart = ({ data, color = '#14b8a6' }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    return (
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '180px', paddingTop: '20px' }}>
        {data.map((item, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ fontSize: '12px', color: '#666' }}>{item.value}</div>
            <div
              style={{
                width: '40px',
                height: `${(item.value / maxValue) * 140}px`,
                background: color,
                borderRadius: '4px 4px 0 0',
                minHeight: '20px'
              }}
            />
            <div style={{ fontSize: '11px', color: '#666' }}>{item.label || item.month}</div>
          </div>
        ))}
      </div>
    );
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const colors = {
      'Pending': { bg: '#fef3c7', text: '#d97706' },
      'Under Review': { bg: '#dbeafe', text: '#2563eb' },
      'Resolved': { bg: '#d1fae5', text: '#059669' },
      'Active': { bg: '#d1fae5', text: '#059669' },
      'On Leave': { bg: '#fee2e2', text: '#dc2626' }
    };
    const color = colors[status] || { bg: '#f3f4f6', text: '#6b7280' };
    return (
      <span style={{
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '500',
        background: color.bg,
        color: color.text
      }}>
        {status}
      </span>
    );
  };

  // Priority badge component
  const PriorityBadge = ({ priority }) => {
    const colors = {
      'Critical': { bg: '#fee2e2', text: '#dc2626' },
      'High': { bg: '#ffedd5', text: '#ea580c' },
      'Medium': { bg: '#fef3c7', text: '#d97706' },
      'Low': { bg: '#d1fae5', text: '#059669' }
    };
    const color = colors[priority] || { bg: '#f3f4f6', text: '#6b7280' };
    return (
      <span style={{
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '500',
        background: color.bg,
        color: color.text
      }}>
        {priority}
      </span>
    );
  };

  // Stats Cards Component
  const StatsCards = () => (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '30px'
    }}>
      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Total Cases</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.totalCases}</div>
            <div style={{ fontSize: '12px', color: '#10b981', marginTop: '8px' }}>{statsData.totalCasesChange}</div>
          </div>
          <div style={{ fontSize: '24px', color: '#14b8a6' }}>📁</div>
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Critical</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.critical}</div>
            <div style={{ fontSize: '12px', color: '#ef4444', marginTop: '8px' }}>{statsData.criticalChange}</div>
          </div>
          <div style={{ fontSize: '24px', color: '#ef4444' }}>⚠️</div>
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#888', marginBottom: '8px' }}>Resolution Rate</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#333' }}>{statsData.resolutionRate}</div>
            <div style={{ fontSize: '12px', color: '#10b981', marginTop: '8px' }}>{statsData.resolutionChange}</div>
          </div>
          <div style={{ fontSize: '24px', color: '#10b981' }}>📈</div>
        </div>
      </div>
      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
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
  );

  // Dashboard Overview Content
  const DashboardOverview = () => (
    <>
      <StatsCards />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Cases by Status</h3>
          <DonutChart data={casesByStatus} />
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Cases by Category</h3>
          <BarChart data={casesByCategory} />
        </div>
      </div>
    </>
  );

  // Dashboard Complaints Tab Content (Recent complaints summary)
  const DashboardComplaints = () => (
    <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>Recent Complaints</h3>
        <button
          onClick={() => setActiveSidebarItem('complaints')}
          style={{
            padding: '8px 16px',
            background: '#14b8a6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          View All
        </button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
            <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#666' }}>ID</th>
            <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#666' }}>Title</th>
            <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#666' }}>Status</th>
            <th style={{ textAlign: 'left', padding: '12px 8px', fontSize: '13px', color: '#666' }}>Priority</th>
          </tr>
        </thead>
        <tbody>
          {complaintsData.slice(0, 3).map((complaint) => (
            <tr key={complaint.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '12px 8px', fontSize: '13px', color: '#14b8a6', fontWeight: '600' }}>{complaint.id}</td>
              <td style={{ padding: '12px 8px', fontSize: '13px', color: '#333' }}>{complaint.title}</td>
              <td style={{ padding: '12px 8px' }}><StatusBadge status={complaint.status} /></td>
              <td style={{ padding: '12px 8px' }}><PriorityBadge priority={complaint.priority} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // Dashboard Analytics Tab Content (Summary analytics)
  const DashboardAnalytics = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Monthly Trend</h3>
        <BarChart data={monthlyData} color="#3b82f6" />
      </div>
      <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Performance Metrics</h3>
        <div style={{ display: 'grid', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f0fdf4', borderRadius: '8px' }}>
            <span style={{ color: '#666' }}>Cases Resolved This Month</span>
            <span style={{ fontWeight: '600', color: '#059669' }}>1</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#eff6ff', borderRadius: '8px' }}>
            <span style={{ color: '#666' }}>Average Resolution Time</span>
            <span style={{ fontWeight: '600', color: '#2563eb' }}>2.3 days</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#fef3c7', borderRadius: '8px' }}>
            <span style={{ color: '#666' }}>Pending Cases</span>
            <span style={{ fontWeight: '600', color: '#d97706' }}>1</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#fee2e2', borderRadius: '8px' }}>
            <span style={{ color: '#666' }}>Critical Cases</span>
            <span style={{ fontWeight: '600', color: '#dc2626' }}>1</span>
          </div>
        </div>
      </div>
    </div>
  );

  // All Complaints Page Content
  const AllComplaintsContent = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#333' }}>All Complaints</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            type="text"
            placeholder="Search complaints..."
            style={{
              padding: '10px 16px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              width: '250px'
            }}
          />
          <select style={{
            padding: '10px 16px',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            background: 'white'
          }}>
            <option>All Status</option>
            <option>Pending</option>
            <option>Under Review</option>
            <option>Resolved</option>
          </select>
        </div>
      </div>

      {selectedComplaint ? (
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <button
            onClick={() => setSelectedComplaint(null)}
            style={{
              background: 'none',
              border: 'none',
              color: '#14b8a6',
              cursor: 'pointer',
              fontSize: '14px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ← Back to list
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                {selectedComplaint.title}
              </h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Case ID: {selectedComplaint.id}</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <StatusBadge status={selectedComplaint.status} />
              <PriorityBadge priority={selectedComplaint.priority} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <div>
              <p style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Category</p>
              <p style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{selectedComplaint.category}</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Date Reported</p>
              <p style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{selectedComplaint.date}</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Reporter</p>
              <p style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{selectedComplaint.reporter}</p>
            </div>
            <div>
              <p style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>Assigned To</p>
              <p style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{selectedComplaint.assignedTo}</p>
            </div>
          </div>
          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '13px', color: '#888', marginBottom: '8px' }}>Description</p>
            <p style={{ fontSize: '14px', color: '#333', lineHeight: '1.6', background: '#f9fafb', padding: '16px', borderRadius: '8px' }}>
              {selectedComplaint.description}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{
              padding: '10px 20px',
              background: '#14b8a6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Update Status
            </button>
            <button style={{
              padding: '10px 20px',
              background: 'white',
              color: '#333',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Reassign Officer
            </button>
            <button style={{
              padding: '10px 20px',
              background: 'white',
              color: '#333',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            }}>
              Add Note
            </button>
          </div>
        </div>
      ) : (
        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Case ID</th>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Title</th>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Category</th>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Priority</th>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Date</th>
                <th style={{ textAlign: 'left', padding: '16px', fontSize: '13px', color: '#666', fontWeight: '600' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaintsData.map((complaint) => (
                <tr key={complaint.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#14b8a6', fontWeight: '600' }}>{complaint.id}</td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#333' }}>{complaint.title}</td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>{complaint.category}</td>
                  <td style={{ padding: '16px' }}><StatusBadge status={complaint.status} /></td>
                  <td style={{ padding: '16px' }}><PriorityBadge priority={complaint.priority} /></td>
                  <td style={{ padding: '16px', fontSize: '14px', color: '#666' }}>{complaint.date}</td>
                  <td style={{ padding: '16px' }}>
                    <button
                      onClick={() => setSelectedComplaint(complaint)}
                      style={{
                        padding: '6px 12px',
                        background: '#14b8a6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  // Analytics Page Content
  const AnalyticsContent = () => (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#333', marginBottom: '24px' }}>Analytics & Reports</h2>
      <StatsCards />
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Cases Over Time</h3>
          <BarChart data={monthlyData} color="#3b82f6" />
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Case Distribution</h3>
          <DonutChart data={casesByStatus} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Top Categories</h3>
          <BarChart data={casesByCategory} />
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>Quick Stats</h3>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: '#f0fdf4', borderRadius: '8px' }}>
              <span style={{ color: '#666' }}>Total Cases This Year</span>
              <span style={{ fontWeight: '700', color: '#059669', fontSize: '18px' }}>103</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: '#eff6ff', borderRadius: '8px' }}>
              <span style={{ color: '#666' }}>Resolution Rate</span>
              <span style={{ fontWeight: '700', color: '#2563eb', fontSize: '18px' }}>67%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: '#fef3c7', borderRadius: '8px' }}>
              <span style={{ color: '#666' }}>Avg. Response Time</span>
              <span style={{ fontWeight: '700', color: '#d97706', fontSize: '18px' }}>2.3d</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Officers Page Content
  const OfficersContent = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#333' }}>Officers Management</h2>
        <button style={{
          padding: '10px 20px',
          background: '#14b8a6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '14px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          + Add Officer
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
        {officersData.map((officer) => (
          <div key={officer.id} style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: '#14b8a6',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '18px'
                }}>
                  {officer.name.split(' ')[1][0]}
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '4px' }}>{officer.name}</h4>
                  <p style={{ fontSize: '13px', color: '#888' }}>Badge: {officer.badge}</p>
                </div>
              </div>
              <StatusBadge status={officer.status} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
              <div>
                <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Department</p>
                <p style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{officer.department}</p>
              </div>
              <div>
                <p style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>Active Cases</p>
                <p style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>{officer.cases}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{
                flex: 1,
                padding: '8px',
                background: '#f0fdf4',
                color: '#059669',
                border: 'none',
                borderRadius: '6px',
                fontSize: '13px',
                cursor: 'pointer'
              }}>
                View Profile
              </button>
              <button style={{
                flex: 1,
                padding: '8px',
                background: '#eff6ff',
                color: '#2563eb',
                border: 'none',
                borderRadius: '6px',
                fontSize: '13px',
                cursor: 'pointer'
              }}>
                Assign Case
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Get page title based on sidebar item
  const getPageTitle = () => {
    switch (activeSidebarItem) {
      case 'dashboard': return 'Officials Dashboard';
      case 'complaints': return 'All Complaints';
      case 'analytics': return 'Analytics & Reports';
      case 'officers': return 'Officers Management';
      default: return 'Officials Dashboard';
    }
  };

  // Render main content based on sidebar selection
  const renderMainContent = () => {
    switch (activeSidebarItem) {
      case 'dashboard':
        return (
          <>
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
            {activeTab === 'overview' && <DashboardOverview />}
            {activeTab === 'complaints' && <DashboardComplaints />}
            {activeTab === 'analytics' && <DashboardAnalytics />}
          </>
        );
      case 'complaints':
        return <AllComplaintsContent />;
      case 'analytics':
        return <AnalyticsContent />;
      case 'officers':
        return <OfficersContent />;
      default:
        return <DashboardOverview />;
    }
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
        <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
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
        <div style={{ padding: '20px', borderBottom: '1px solid #e5e7eb' }}>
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
              onClick={() => {
                setActiveSidebarItem(item.id);
                setSelectedComplaint(null);
                if (item.id === 'dashboard') setActiveTab('overview');
              }}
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
                  e.currentTarget.style.background = '#f0fdf4';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSidebarItem !== item.id) {
                  e.currentTarget.style.background = 'transparent';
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
              e.currentTarget.style.background = '#fef2f2';
              e.currentTarget.style.color = '#ef4444';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#666';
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
                  {getPageTitle()}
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

          {renderMainContent()}
        </div>
      </div>
    </div>
  );
};

export default OfficialsDashboard;
