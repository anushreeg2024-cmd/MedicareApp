import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CaregiversPage({ onNavigate }) {
  const [caregivers, setCaregivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('rating');

  useEffect(() => {
    fetchCaregivers();
  }, []);

  const fetchCaregivers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/caregivers');
      setCaregivers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching caregivers:', error);
      setLoading(false);
    }
  };

  const sortedCaregivers = [...caregivers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'distance') return a.distance - b.distance;
    if (sortBy === 'price') return a.hourlyRate - b.hourlyRate;
    return 0;
  });

  return (
    <div className="page">
      <h1 className="page-title">👩‍🦯 Find Caregivers Near You</h1>

      {/* SORT FILTER */}
      <div className="search-container">
        <h2 style={{ fontSize: '20px', marginBottom: '15px', color: '#0066cc', fontWeight: '700' }}>
          🔍 Filter Caregivers
        </h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            className={`btn ${sortBy === 'rating' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('rating')}
          >
            ⭐ Top Rated
          </button>
          <button 
            className={`btn ${sortBy === 'distance' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('distance')}
          >
            📍 Nearest First
          </button>
          <button 
            className={`btn ${sortBy === 'price' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSortBy('price')}
          >
            💰 Most Affordable
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          Loading caregivers...
        </div>
      ) : (
        <>
          <p style={{ textAlign: 'center', color: '#0066cc', fontSize: '16px', fontWeight: '600', marginBottom: '30px' }}>
            ✓ Found {caregivers.length} verified caregiver(s) near you
          </p>

          <div className="grid grid-2">
            {sortedCaregivers.map(caregiver => (
              <div key={caregiver.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                  <div>
                    <div style={{ fontSize: '40px', marginBottom: '10px' }}>👩‍⚕️</div>
                    <h3 className="card-title" style={{ margin: '0' }}>{caregiver.name}</h3>
                  </div>
                  <div style={{ background: '#d4edda', padding: '8px 12px', borderRadius: '6px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#155724' }}>
                    ✓ VERIFIED
                  </div>
                </div>

                <p className="card-text" style={{ color: '#0066cc', fontWeight: '600', marginBottom: '12px' }}>
                  {caregiver.specialty}
                </p>

                <div style={{ borderBottom: '2px solid #e6f0ff', paddingBottom: '15px', marginBottom: '15px' }}>
                  <p className="card-text" style={{ margin: '0', fontSize: '13px' }}>
                    <strong>👥 Experience:</strong> {caregiver.experience} years
                  </p>
                </div>

                <p className="card-text" style={{ fontSize: '13px' }}>
                  <span className="card-rating">⭐ {caregiver.rating}</span>
                </p>

                <p className="card-text" style={{ fontSize: '13px' }}>
                  <strong>📍 Distance:</strong> {caregiver.distance} km away
                </p>

                <p className="card-text" style={{ fontSize: '13px' }}>
                  <strong>⏰ Availability:</strong> {caregiver.availability}
                </p>

                <div style={{ background: '#e6f0ff', padding: '15px', borderRadius: '8px', marginBottom: '15px', textAlign: 'center' }}>
                  <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>Hourly Rate</p>
                  <p style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: '700', color: '#0066cc' }}>
                    ₹{caregiver.hourlyRate}/hr
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button className="btn btn-primary" style={{ fontSize: '13px' }}>
                    📞 Contact
                  </button>
                  <button className="btn btn-secondary" style={{ fontSize: '13px' }}>
                    📄 View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* TYPES OF CAREGIVERS */}
          <div style={{ marginTop: '40px', background: '#e6f0ff', padding: '25px', borderRadius: '10px', border: '2px solid #0066cc' }}>
            <h2 style={{ fontSize: '20px', color: '#0066cc', marginBottom: '15px', fontWeight: '700' }}>
              👩‍⚕️ Types of Care Available
            </h2>
            <div className="grid grid-2" style={{ fontSize: '14px' }}>
              <div>
                <p style={{ margin: '0', fontWeight: '600', color: '#0066cc' }}>🏥 Medical Care</p>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>Wound care, injections, vital monitoring</p>
              </div>
              <div>
                <p style={{ margin: '0', fontWeight: '600', color: '#0066cc' }}>👴 Elderly Care</p>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>Companionship, mobility assistance, daily activities</p>
              </div>
              <div>
                <p style={{ margin: '0', fontWeight: '600', color: '#0066cc' }}>🏥 Post-operative Care</p>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>Recovery support after surgery</p>
              </div>
              <div>
                <p style={{ margin: '0', fontWeight: '600', color: '#0066cc' }}>🩺 Chronic Care</p>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>Long-term disease management</p>
              </div>
            </div>

            <h3 style={{ fontSize: '16px', color: '#0066cc', marginTop: '20px', marginBottom: '10px', fontWeight: '700' }}>
              ℹ️ What to Expect
            </h3>
            <ul style={{ margin: '0', paddingLeft: '20px', lineHeight: '1.8', fontSize: '14px' }}>
              <li>All caregivers are trained and background-verified</li>
              <li>You can choose flexible working hours</li>
              <li>Daily care activities and hygiene assistance</li>
              <li>Meal preparation and nutrition guidance</li>
              <li>Medicine reminders and documentation</li>
              <li>Regular updates to your registered doctor or family</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default CaregiversPage;
