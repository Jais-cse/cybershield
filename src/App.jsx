import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import CitizenPortal from './components/CitizenPortal';
import PolicePortal from './components/PolicePortal';
import OfficierPortal from './components/OfficierPortal';
import OfficialsDashboard from './components/OfficialsDashboard';
import PoliceDashboard from './components/policedashboard';

// Layout component for pages that need the header
const MainLayout = ({ children }) => (
  <div className="app-container">
    <Header />
    {children}
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout><LandingPage /></MainLayout>} />
      <Route path="/citizen" element={<MainLayout><CitizenPortal /></MainLayout>} />
      <Route path="/police" element={<MainLayout><PolicePortal /></MainLayout>} />
      <Route path="/police/dashboard" element={<MainLayout><PoliceDashboard /></MainLayout>} />
      <Route path="/officials" element={<MainLayout><OfficierPortal /></MainLayout>} />
      <Route path="/officials/dashboard" element={<MainLayout><OfficialsDashboard /></MainLayout>} />
    </Routes>
  );
}

export default App;
