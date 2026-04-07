import React, { useState } from 'react';
import doctorsData from "../doctorsData";

function FindDoctorsPage({ onNavigate }) {

const [doctors, setDoctors] = useState(doctorsData);
const [searchName, setSearchName] = useState('');
const [selectedSpecialty, setSelectedSpecialty] = useState('');
const [isUrgent, setIsUrgent] = useState(false);

// ✅ FIXED SEARCH FUNCTION
const handleSearch = (e) => {
  e.preventDefault();

  // safety check
  if (!Array.isArray(doctorsData)) {
    console.error("doctorsData is not an array");
    return;
  }

  let filtered = [...doctorsData];

  if (searchName && searchName.trim() !== "") {
    filtered = filtered.filter((doc) =>
      doc.name?.toLowerCase().includes(searchName.toLowerCase())
    );
  }

  if (selectedSpecialty && selectedSpecialty !== "") {
    filtered = filtered.filter((doc) =>
      doc.specialty === selectedSpecialty
    );
  }

  if (isUrgent) {
    filtered = filtered.filter((doc) =>
      doc.urgent === true
    );
  }

  setDoctors(filtered);
};

const handleReset = () => {
setSearchName('');
setSelectedSpecialty('');
setIsUrgent(false);
setDoctors(doctorsData);
};

return ( <div className="page"> <h1 className="page-title">Find Your Doctor</h1>

```
  {/* SEARCH SECTION */}
  <div className="search-container">
    <h2>Search and Filter Doctors</h2>

    <form onSubmit={handleSearch} className="search-form">
      <div className="search-row">

        <div className="form-group">
          <label>Doctor Name</label>
          <input
            type="text"
            placeholder="Enter doctor's name"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Specialty</label>
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
          >
            <option value="">-- Select Specialty --</option>
            {[...new Set(doctorsData.map((doc) => doc.specialty))].map((spec) => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

      </div>

      <div style={{ marginTop: "10px" }}>
        <label>
          <input
            type="checkbox"
            checked={isUrgent}
            onChange={(e) => setIsUrgent(e.target.checked)}
          />
          Urgent / Emergency
        </label>
      </div>

      <div className="search-buttons" style={{ marginTop: "15px" }}>
        <button type="submit" className="btn btn-primary">
          🔍 Search Doctors
        </button>
        <button type="button" onClick={handleReset} className="btn btn-secondary">
          Reset Filters
        </button>
      </div>
    </form>
  </div>

  {/* RESULTS */}
  {doctors.length === 0 ? (
    <div className="alert alert-info">
      No doctors found matching your criteria.
    </div>
  ) : (
    <>
      <p style={{ textAlign: "center", fontWeight: "600" }}>
        Found {doctors.length} doctors
      </p>

      <div className="grid grid-3">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="card doctor-card">

            <h3>{doctor.name}</h3>
            <p style={{ color: "#0066cc", fontWeight: "600" }}>
              {doctor.specialty}
            </p>

            <p>Experience: {doctor.experience} years</p>
            <p style={{ color: "#28a745" }}>₹{doctor.consultationFee}</p>

            <button
              className="btn btn-primary"
              onClick={() => onNavigate('doctor-details', doctor.id)}
            >
              View Details & Book
            </button>

          </div>
        ))}
      </div>
    </>
  )}
</div>
);
}

export default FindDoctorsPage;
