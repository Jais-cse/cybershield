import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import CitizenPortal from './components/CitizenPortal';
import PolicePortal from './components/PolicePortal';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleBack = () => {
    setCurrentPage('home');
  };

  return (
    <div className="app-container">
      <Header />
      {currentPage === 'home' && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === 'citizen' && <CitizenPortal onBack={handleBack} />}
      {currentPage === 'police' && (
        <div style={{ textAlign: 'center', marginTop: '100px', color: '#666' }}>
          <h2>Police Portal - Coming Soon</h2>
          <button onClick={handleBack} style={{
            marginTop: '20px',
            padding: '12px 24px',
            background: '#00bcd4',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            Back to Home
          </button>
        </div>
      )}
      {currentPage === 'officials' && (
        <div style={{ textAlign: 'center', marginTop: '100px', color: '#666' }}>
          <h2>Officials Portal - Coming Soon</h2>
          <button onClick={handleBack} style={{
            marginTop: '20px',
            padding: '12px 24px',
            background: '#00bcd4',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            Back to Home
          </button>
        </div>
      )}
    </div>
  );
}

export default App;