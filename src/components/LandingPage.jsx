import React, { useState } from 'react';

const PortalCard = ({ emoji, bgGradient, title, subtitle, features, onNavigate }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '40px 30px',
        boxShadow: isHovered ? '0 8px 30px rgba(0, 0, 0, 0.12)' : '0 4px 20px rgba(0, 0, 0, 0.08)',
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onNavigate}
    >
      <div style={{
        width: '64px',
        height: '64px',
        background: bgGradient,
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 24px',
        fontSize: '32px'
      }}>
        {emoji}
      </div>
      
      <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '12px' }}>
        {title}
      </h3>
      <p style={{ fontSize: '14px', color: '#888', marginBottom: '24px' }}>
        {subtitle}
      </p>
      
      <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: '30px', padding: 0 }}>
        {features.map((feature, index) => (
          <li key={index} style={{
            fontSize: '14px',
            color: '#555',
            marginBottom: '12px',
            paddingLeft: '24px',
            position: 'relative'
          }}>
            <span style={{
              position: 'absolute',
              left: '8px',
              color: '#00bcd4',
              fontWeight: 'bold'
            }}>•</span>
            {feature}
          </li>
        ))}
      </ul>
      
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isHovered ? '12px' : '8px',
        color: '#00bcd4',
        fontWeight: '600',
        fontSize: '16px',
        transition: 'gap 0.3s ease'
      }}>
        Continue ›
      </div>
    </div>
  );
};

const LandingPage = ({ onNavigate }) => {
  return (
    <main style={{ textAlign: 'center', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(255, 255, 255, 0.7)',
        border: '1px solid #00bcd4',
        padding: '8px 20px',
        borderRadius: '25px',
        color: '#00bcd4',
        fontSize: '14px',
        fontWeight: '500',
        marginBottom: '30px'
      }}>
        🔒 Blockchain Protected
      </div>

      <div style={{ marginBottom: '60px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #00bcd4, #0097a7)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 40px rgba(0, 188, 212, 0.3)'
          }}>
            <div style={{
              width: '48px',
              height: '56px',
              border: '5px solid white',
              borderRadius: '24px 24px 8px 8px',
              borderBottomWidth: '6px'
            }}></div>
          </div>
          <h1 style={{
            fontSize: '72px',
            fontWeight: '700',
            color: '#00bcd4',
            textShadow: '0 2px 10px rgba(0, 188, 212, 0.2)'
          }}>
            CyberShield
          </h1>
        </div>
        <h2 style={{ fontSize: '32px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
          Secure Anonymous Complaint Portal
        </h2>
        <p style={{ fontSize: '16px', color: '#666', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          Report cyber crimes securely using blockchain technology. Your identity remains protected.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '30px',
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        <PortalCard
          emoji="👤"
          bgGradient="linear-gradient(135deg, #00bfa5, #00897b)"
          title="Citizen Portal"
          subtitle="File complaints securely and anonymously"
          features={['Anonymous reporting', 'Document upload', 'Track status']}
          onNavigate={() => onNavigate('citizen')}
        />
        
        <PortalCard
          emoji="📋"
          bgGradient="linear-gradient(135deg, #5c6bc0, #3949ab)"
          title="Police Portal"
          subtitle="Access and investigate complaints"
          features={['View complaints', 'Request access', 'Update status']}
          onNavigate={() => onNavigate('police')}
        />
        
        <PortalCard
          emoji="⭐"
          bgGradient="linear-gradient(135deg, #ff9800, #f57c00)"
          title="Officials Portal"
          subtitle="Full administrative access"
          features={['All complaints', 'Analytics', 'Manage officers']}
          onNavigate={() => onNavigate('officials')}
        />
      </div>
    </main>
  );
};

export default LandingPage;