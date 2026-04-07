import React, { useState, useEffect } from 'react';
import axios from 'axios';

function HomePage({ onNavigate, isSeniorMode }) {
  const [popularDoctors, setPopularDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'General Physician',
      rating: 4.9,
      reviews: 284,
      experience: 15,
      consultationFee: 30
    },
    {
      id: 2,
      name: 'Dr. Raj Patel',
      specialty: 'Cardiologist',
      rating: 4.8,
      reviews: 192,
      experience: 20,
      consultationFee: 50
    },
    {
      id: 3,
      name: 'Dr. Emily Chen',
      specialty: 'Dermatologist',
      rating: 4.9,
      reviews: 341,
      experience: 12,
      consultationFee: 40
    }
  ];

  useEffect(() => {
    fetchPopularDoctors();
  }, []);

  const fetchPopularDoctors = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/doctors-popular');
      if (response.data && response.data.length >= 3) {
        setPopularDoctors(response.data);
      } else {
        setPopularDoctors(fallbackDoctors);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setPopularDoctors(fallbackDoctors); // Fallback to mock data if API fails to render view
      setLoading(false);
    }
  };

  if (isSeniorMode) {
    return (
      <div className="senior-dashboard">
        <h1 className="senior-greeting">Welcome to MediCare</h1>
        <p className="senior-instructions">Please select what you need help with below:</p>
        
        <div className="senior-grid-layout">
          <button className="senior-block bg-blue" onClick={() => onNavigate('find-doctors')}>
            <svg className="senior-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span>Find a Doctor</span>
          </button>
          
          <button className="senior-block bg-green" onClick={() => onNavigate('pharmacies')}>
            <svg className="senior-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Order Medicine</span>
          </button>

          <button className="senior-block bg-slate" onClick={() => onNavigate('consultations')}>
            <svg className="senior-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            <span>My Records</span>
          </button>

          <button className="senior-block bg-red" onClick={() => alert("SOS Triggered! Calling emergency transport automatically.")}>
            <svg className="senior-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>Emergency Help</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="badge-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </span> Trusted Healthcare Platform
          </div>
          <h1 className="hero-headline">
            Your Health, <span className="text-gradient">Our<br/>Priority</span>
          </h1>
          <p className="hero-subtitle">
            Find doctors, compare medicine prices, locate pharmacies, and manage your health records — all in one place.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary-pill" onClick={() => onNavigate('find-doctors')}>
              <span className="btn-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </span> Find a Doctor
            </button>
            <button className="btn btn-secondary-pill" onClick={() => onNavigate('pharmacies')}>
              <span className="btn-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </span> Nearest Pharmacy
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="help-card">
            <div className="help-card-item emergency-item">
              <div className="help-icon emergency-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div className="help-text-block">
                <h4>Emergency Help</h4>
                <p>24/7 Available</p>
              </div>
            </div>
            
            <div className="help-card-item doctor-item">
              <div className="help-icon doctor-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div className="help-text-block">
                <h4>Dr. Sarah Johnson</h4>
                <p>General Physician</p>
              </div>
              <div className="status-badge available">Available</div>
            </div>

            <div className="help-card-item doctor-item">
              <div className="help-icon doctor-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div className="help-text-block">
                <h4>Dr. Raj Patel</h4>
                <p>Cardiologist</p>
              </div>
              <div className="status-badge available">Available</div>
            </div>

            <div className="help-card-item doctor-item">
              <div className="help-icon doctor-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div className="help-text-block">
                <h4>Dr. Emily Chen</h4>
                <p>Pediatrician</p>
              </div>
              <div className="status-badge busy">Busy</div>
            </div>
          </div>
        </div>
      </div>

      {/* STATS STRIP */}
      <div className="stats-strip">
        <div className="stat-item">
          <h2>500+</h2>
          <p>Verified Doctors</p>
        </div>
        <div className="stat-item">
          <h2>1,200+</h2>
          <p>Pharmacies</p>
        </div>
        <div className="stat-item">
          <h2>50K+</h2>
          <p>Happy Patients</p>
        </div>
        <div className="stat-item">
          <h2>
            4.8<svg style={{display: 'inline', marginLeft: '4px', verticalAlign: 'middle', paddingBottom: '4px'}} width="24" height="24" viewBox="0 0 24 24" fill="#0ea5e9" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          </h2>
          <p>Average Rating</p>
        </div>
      </div>

      {/* EVERYTHING YOU NEED SECTION */}
      <div className="everything-section">
        <div className="everything-header">
          <h2>Everything You Need</h2>
          <p>Access comprehensive healthcare services from the comfort of your home.</p>
        </div>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon icon-blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
            </div>
            <h3>Doctor Consultation</h3>
            <p>Find and consult with qualified doctors based on your schedule.</p>
            <button className="explore-link" onClick={() => onNavigate('find-doctors')}>Explore <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></button>
          </div>

          <div className="service-card">
            <div className="service-icon icon-green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </div>
            <h3>Find Nearest Pharmacy</h3>
            <p>Locate pharmacies near you with real-time availability.</p>
            <button className="explore-link" onClick={() => onNavigate('pharmacies')}>Explore <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></button>
          </div>

          <div className="service-card">
            <div className="service-icon icon-gray">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            </div>
            <h3>Medicine Price Compare</h3>
            <p>Compare prices across pharmacies and find the best deals.</p>
            <button className="explore-link" onClick={() => onNavigate('meds')}>Explore <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></button>
          </div>

          <div className="service-card">
            <div className="service-icon icon-gray">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <h3>Patient Records</h3>
            <p>Securely store prescriptions, reports, and consultation history.</p>
            <button className="explore-link" onClick={() => onNavigate('consultations')}>Explore <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></button>
          </div>
        </div>
      </div>

      {/* SENIOR MODE BANNER */}
      <div className="senior-mode-banner">
        <div className="heart-box">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </div>
        <h2>Designed for Everyone</h2>
        <p>Our Senior Citizen Mode makes healthcare access easier with larger text,<br/>simpler navigation, and high-contrast design.</p>
        <button className="btn-outline-white" onClick={() => alert("Senior Mode Info")}>
          Learn about Senior Mode <span>→</span>
        </button>
      </div>

      {/* TOP RATED DOCTORS */}
      <div className="top-doctors-section">
        <div className="section-header">
          <h2>Top Rated Doctors</h2>
          <a href="#view-all" className="view-all-link">View All →</a>
        </div>
        
        {loading ? (
          <div className="loading">Loading doctors...</div>
        ) : (
          <div className="doctors-row">
            {popularDoctors.slice(0, 3).map(doctor => (
              <div 
                key={doctor.id} 
                className="doctor-card-detailed"
                onClick={() => onNavigate('doctor-details', doctor.id)}
              >
                <div className="doc-card-top">
                  <div className="doctor-icon-box">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path>
                      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path>
                      <circle cx="20" cy="10" r="2"></circle>
                    </svg>
                  </div>
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p>{doctor.specialty || 'General Physician'}</p>
                  </div>
                </div>
                
                <div className="doc-card-stats">
                  <span className="stat-rating">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#0f172a" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    {doctor.rating || '4.9'}
                  </span>
                  <span className="stat-reviews">({doctor.reviews || '284'} reviews)</span>
                  <span className="stat-exp">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    {doctor.experience || 15} years
                  </span>
                </div>
                
                <div className="doc-card-bottom">
                  <div className="doc-price">${doctor.consultationFee || 30}</div>
                  <button className="btn-book" onClick={(e) => { e.stopPropagation(); onNavigate('doctor-details', doctor.id); }}>Book Now</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
