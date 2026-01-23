import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import CitizenPortal from './components/CitizenPortal';
import PolicePortal from './components/PolicePortal';
import OfficierPortal from './components/OfficierPortal';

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
      {currentPage === 'police' && <PolicePortal onBack={handleBack} />}
      {currentPage === 'officials' && <OfficierPortal onBack={handleBack} />}
    </div>
  );
}

export default App;