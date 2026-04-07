import React from "react";

function AboutPage() {
  return (
    <div className="page">

      {/* TITLE */}
      <h1 className="page-title">ℹ️ About MediCare</h1>

      {/* INTRO */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
          MediCare is your trusted digital healthcare platform designed to make
          medical services simple, fast, and accessible for everyone.
        </p>
      </div>

      {/* FEATURES */}
      <div className="grid grid-3">

        <div className="card">
          <h3>👨‍⚕️ Find Doctors</h3>
          <p>
            Search and connect with experienced doctors across multiple
            specialties.
          </p>
        </div>

        <div className="card">
          <h3>💊 Medicines</h3>
          <p>
            Track your prescriptions and manage medications easily in one place.
          </p>
        </div>

        <div className="card">
          <h3>🏥 Pharmacies</h3>
          <p>
            Discover nearby pharmacies with affordable prices and quick access.
          </p>
        </div>

      </div>

      {/* MISSION */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h2 style={{ color: "#0066cc" }}>🎯 Our Mission</h2>
        <p>
          To provide seamless healthcare access by connecting patients with
          doctors, pharmacies, and medicines — all in one platform.
        </p>
      </div>

      {/* CONTACT */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h2 style={{ color: "#0066cc" }}>📞 Contact Us</h2>
        <p>📧 Email: help@medicare.com</p>
        <p>📱 Phone: +91 800-MEDICARE</p>
        <p>📍 Available Nationwide</p>
      </div>

    </div>
  );
}

export default AboutPage;