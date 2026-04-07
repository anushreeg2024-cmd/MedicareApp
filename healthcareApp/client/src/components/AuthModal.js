import React, { useState } from 'react';

function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [role, setRole] = useState('user'); // 'user' or 'doctor'

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Successfully processed ${mode} payload for role: ${role}`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="auth-card" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close" onClick={onClose}>&times;</button>
        
        <div className="auth-header">
          <h2>{mode === 'login' ? 'Welcome Back' : 'Create an Account'}</h2>
          <p>
            {mode === 'login' 
              ? 'Enter your credentials to access your account' 
              : 'Join MediCare to manage your healthcare journey'}
          </p>
        </div>

        <div className="auth-tabs">
          <button 
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button 
            className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
        </div>

        {mode === 'signup' && (
          <div className="role-toggles">
            <button 
              className={`role-toggle ${role === 'user' ? 'active' : ''}`}
              onClick={() => setRole('user')}
            >
              As a User
            </button>
            <button 
              className={`role-toggle ${role === 'doctor' ? 'active' : ''}`}
              onClick={() => setRole('doctor')}
            >
              As a Doctor
            </button>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
          )}
          
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@example.com" required />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>

          {mode === 'signup' && role === 'doctor' && (
            <div className="doctor-extra-fields">
              <div className="form-row">
                <div className="form-group half">
                  <label>Medical License Number</label>
                  <input type="text" placeholder="e.g. MD-123456" required />
                </div>
                <div className="form-group half">
                  <label>Specialty</label>
                  <input type="text" placeholder="e.g. Cardiologist" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>Years of Experience</label>
                  <input type="number" placeholder="e.g. 10" required />
                </div>
                <div className="form-group half">
                  <label>Current Hospital / Clinic</label>
                  <input type="text" placeholder="City General Hospital" required />
                </div>
              </div>

              <div className="form-group">
                <label>Educational Details</label>
                <textarea rows="2" placeholder="e.g. MBBS, MD - Harvard Medical School" required></textarea>
              </div>

              <div className="form-group">
                <label>Certifications (Optional)</label>
                <textarea rows="2" placeholder="List any relevant certifications..." ></textarea>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-full">
            {mode === 'login' ? 'Login' : `Sign Up as ${role === 'user' ? 'User' : 'Doctor'}`}
          </button>
        </form>

        {mode === 'login' && (
          <div className="auth-footer">
            <a href="#forgot" className="forgot-link">Forgot Password?</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default AuthModal;
