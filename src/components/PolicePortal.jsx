import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PolicePortal = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password.length >= 6) {
      // Store login state (optional - for future authentication)
      localStorage.setItem('policeLoggedIn', 'true');

      // ✅ REDIRECT TO POLICE DASHBOARD
      navigate('/police/dashboard');
    } else {
      alert('Please enter a valid email and password (6+ characters)');
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <button
        onClick={() => navigate('/')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#666',
          background: 'none',
          border: 'none',
          fontSize: '16px',
          marginLeft: '40px',
          marginBottom: '40px',
          cursor: 'pointer',
          transition: 'color 0.3s ease'
        }}
        onMouseEnter={(e) => e.target.style.color = '#00bcd4'}
        onMouseLeave={(e) => e.target.style.color = '#666'}
      >
        ← Back to Home
      </button>

      <div style={{
        maxWidth: '480px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '50px 40px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #00bfa5, #00897b)',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 30px',
          color: 'white',
          fontSize: '40px'
        }}>
          📋
        </div>

        <h1 style={{
          textAlign: 'center',
          fontSize: '28px',
          fontWeight: '600',
          color: '#333',
          marginBottom: '10px'
        }}>
          Police Portal
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#888',
          fontSize: '14px',
          marginBottom: '40px'
        }}>
          Access and investigate complaints
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#333',
              marginBottom: '8px'
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: '14px',
                background: '#f5f7fa',
                transition: 'border-color 0.3s ease, background 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#00bcd4';
                e.target.style.background = 'white';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e0e0e0';
                e.target.style.background = '#f5f7fa';
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#333',
              marginBottom: '8px'
            }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  paddingRight: '50px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  background: '#f5f7fa',
                  transition: 'border-color 0.3s ease, background 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#00bcd4';
                  e.target.style.background = 'white';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e0e0e0';
                  e.target.style.background = '#f5f7fa';
                }}
              />
              <button
                type="button"
                onClick={togglePassword}
                style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#999',
                  padding: '4px'
                }}
                onMouseEnter={(e) => e.target.style.color = '#666'}
                onMouseLeave={(e) => e.target.style.color = '#999'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #00bcd4, #0097a7)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              marginTop: '30px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(0, 188, 212, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            🔒 Secure Login
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          marginTop: '30px',
          paddingTop: '30px',
          borderTop: '1px solid #e0e0e0'
        }}>
          <p style={{ fontSize: '13px', color: '#999', marginBottom: '10px' }}>
            Demo Credentials
          </p>
          <p style={{
            fontFamily: "'Courier New', monospace",
            fontSize: '14px',
            color: '#333',
            fontWeight: '600',
            marginBottom: '5px'
          }}>
            officer@example.com
          </p>
          <p style={{ fontSize: '13px', color: '#666' }}>
            Password: any 6+ characters
          </p>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        color: '#999',
        fontSize: '13px'
      }}>
        🔒 Secured with blockchain technology
      </div>
    </div>
  );
};

export default PolicePortal;
