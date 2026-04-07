import React, { useEffect, useState } from "react";

function ViewMedsPage({ onNavigate }) {
  const [meds, setMeds] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("medications")) || [];
    setMeds(stored);
  }, []);

  return (
    <div className="page">
      <h1 className="page-title">💊 My Medications</h1>

      {meds.length === 0 ? (
        <div className="card" style={{ textAlign: "center" }}>
          <p>📭 No active medications. Stay healthy!</p>

          <button
            className="btn btn-primary"
            onClick={() => onNavigate("find-doctors")}
          >
            Consult a Doctor
          </button>
        </div>
      ) : (
        <>
          <p style={{ textAlign: "center", marginBottom: "20px" }}>
            You have {meds.length} medications
          </p>

          <div className="grid grid-3">
            {meds.map((med) => (
              <div key={med.id} className="card">
                <h3>{med.name}</h3>
                <p><strong>Dosage:</strong> {med.dosage}</p>
                <p><strong>Timing:</strong> {med.time}</p>
                <p><strong>Days:</strong> {med.days}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ViewMedsPage;