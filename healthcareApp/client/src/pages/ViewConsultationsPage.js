import React, { useEffect, useState } from "react";

function ViewConsultationsPage({ onNavigate }) {

const [consultations, setConsultations] = useState([]);

useEffect(() => {
try {
const data = JSON.parse(localStorage.getItem("consultations")) || [];
setConsultations(data);
} catch {
setConsultations([]);
}
}, []);

return ( <div className="page">

```
  <h1 className="page-title">My Upcoming Consultations</h1>

  {consultations.length === 0 ? (
    <div className="card" style={{ textAlign: "center" }}>
      <p>You don't have any upcoming consultations yet.</p>

      <button
        className="btn btn-primary"
        onClick={() => onNavigate("find-doctors")}
      >
        Find a Doctor & Book Now
      </button>
    </div>
  ) : (
    <div className="grid grid-2">
      {consultations.map((c) => (
        <div key={c.id} className="card">
          <h3>{c.doctorName}</h3>
          <p>{c.specialty}</p>
          <p>📅 {c.date}</p>
          <p>⏰ {c.time}</p>
        </div>
      ))}
    </div>
  )}

</div>

);
}

export default ViewConsultationsPage;
