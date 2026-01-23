import React from 'react';

const Header = () => {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 40px',
      marginBottom: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(135deg, #00bcd4, #0097a7)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '24px',
            height: '28px',
            border: '3px solid white',
            borderRadius: '12px 12px 4px 4px',
            borderBottomWidth: '4px'
          }}></div>
        </div>
        <span style={{ fontSize: '24px', fontWeight: '600', color: '#00bcd4' }}>
          CyberShield
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
        <span>🌐</span>
        <span>English</span>
        <span style={{ color: '#999' }}>(English)</span>
        <span style={{ color: '#999' }}>▼</span>
      </div>
    </header>
  );
};

export default Header;