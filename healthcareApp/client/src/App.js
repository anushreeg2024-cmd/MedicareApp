import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import FindDoctorsPage from './pages/FindDoctorsPage';
import ViewMedsPage from './pages/ViewMedsPage';
import ViewConsultationsPage from './pages/ViewConsultationsPage';
import PharmaciesPage from './pages/PharmaciesPage';
import CaregiversPage from './pages/CaregiversPage';
import DoctorDetailsPage from './pages/DoctorDetailsPage';
import AboutPage from './pages/AboutPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSeniorMode, setIsSeniorMode] = useState(false);

  const handleNavigate = (page, doctorId = null) => {
    setCurrentPage(page);
    if (doctorId) setSelectedDoctorId(doctorId);
  };

const renderPage = () => {
  switch(currentPage) {
    case 'home':
      return <HomePage onNavigate={handleNavigate} isSeniorMode={isSeniorMode} />;
    case 'find-doctors':
      return <FindDoctorsPage onNavigate={handleNavigate} />;
    case 'doctor-details':
      return <DoctorDetailsPage doctorId={selectedDoctorId} onNavigate={handleNavigate} />;
    case 'meds':
      return <ViewMedsPage onNavigate={handleNavigate} />;
    case 'consultations':
      return <ViewConsultationsPage onNavigate={handleNavigate} />;
    case 'pharmacies':
      return <PharmaciesPage onNavigate={handleNavigate} />;
    case 'caregivers':
      return <CaregiversPage onNavigate={handleNavigate} />;

    // ✅ ADD THIS
    case 'about':
      return <AboutPage />;

    default:
      return <HomePage onNavigate={handleNavigate} isSeniorMode={isSeniorMode} />;
  }
};

  return (
    <div className={`app ${isSeniorMode ? 'senior-theme' : ''}`}>
      <Header 
        onNavigate={handleNavigate} 
        currentPage={currentPage} 
        onLoginClick={() => setIsAuthModalOpen(true)} 
        isSeniorMode={isSeniorMode} 
        toggleSeniorMode={() => setIsSeniorMode(!isSeniorMode)} 
      />
      <main className="main-content">
        {renderPage()}
      </main>
      <footer className="footer-modern">
        <div className="footer-container">
          <div className="footer-col brand-col">
            <div className="logo-container" style={{ marginBottom: '16px' }}>
              <div className="logo-icon-shield" style={{ background: '#228be6', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg className="heart-shield-icon" style={{ width: '22px', height: '22px' }} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              </div>
              <span className="logo-text" style={{ color: '#0f172a' }}>Medi<span style={{ color: '#228be6' }}>Care</span></span>
            </div>
            <p>Your trusted partner for healthcare. Find doctors, pharmacies, and medicines — all in one place.</p>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#find">Find Doctors</a>
            <a href="#pharmacy">Find Pharmacy</a>
            <a href="#medicine">Medicine Prices</a>
            <a href="#dashboard">Patient Dashboard</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="#about">About Us</a>
            <a href="#senior">Senior Citizen Help</a>
            <a href="#contact">Contact Us</a>
            <a href="#faq">FAQs</a>
          </div>

          <div className="footer-col contact-col">
            <h4>Contact</h4>
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>+1 800-MEDICARE</span>
            </div>
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>help@medicare.com</span>
            </div>
            <div className="contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>Available Nationwide</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 MediCare. All rights reserved. Built with care for your health.</p>
        </div>
      </footer>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

export default App;
