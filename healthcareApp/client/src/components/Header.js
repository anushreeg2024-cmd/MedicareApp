import React from 'react';

function Header({ onNavigate, currentPage, onLoginClick, isSeniorMode, toggleSeniorMode }) {
  return (
    <header className="site-header">
      <div className="header-content">
        <div className="logo-container" onClick={() => onNavigate('home')}>
          <div className="logo-icon-shield" style={{ background: '#228be6', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="heart-shield-icon" style={{ width: '22px', height: '22px' }}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          <span className="logo-text" style={{ color: '#0f172a' }}>Medi<span style={{ color: '#228be6' }}>Care</span></span>
        </div>
        
        <nav className="main-nav">
          <button 
            className={`nav-link ${currentPage === 'home' || !currentPage ? 'active' : ''}`} 
            onClick={() => onNavigate('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${currentPage === 'find-doctors' ? 'active' : ''}`} 
            onClick={() => onNavigate('find-doctors')}
          >
            Doctors
          </button>
          <button 
            className={`nav-link ${currentPage === 'pharmacies' ? 'active' : ''}`} 
            onClick={() => onNavigate('pharmacies')}
          >
            Find Pharmacy
          </button>
          <button 
            className={`nav-link ${currentPage === 'meds' ? 'active' : ''}`} 
            onClick={() => onNavigate('meds')}
          >
            Medicines
          </button>
          <button 
            className={`nav-link ${currentPage === 'consultations' ? 'active' : ''}`} 
            onClick={() => onNavigate('consultations')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`} 
            onClick={() => onNavigate('about')}
          >
            About
          </button>
        </nav>

        <div className="header-actions">
          <button className={`btn-action-outline ${isSeniorMode ? 'active-senior-btn' : ''}`} onClick={toggleSeniorMode}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            {isSeniorMode ? "Exit Senior Mode" : "Senior Mode"}
          </button>
          <button className="btn-action-red" onClick={() => alert("Emergency line called!")}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            Emergency
          </button>
          <button className="btn-action-outline-simple" onClick={onLoginClick}>
            Login
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
