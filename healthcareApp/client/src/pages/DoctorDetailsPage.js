import React, { useState } from "react";
import doctorsData from "../doctorsData";

function DoctorDetailsPage({ doctorId, onNavigate }) {

const doctor = doctorsData.find(
(d) => d.id === Number(doctorId)
);

const [bookingForm, setBookingForm] = useState({
date: "",
time: ""
});

if (!doctor) {
return ( <div className="page"> <div className="alert alert-danger">Doctor not found</div> </div>
);
}

const handleBooking = (e) => {
e.preventDefault();

if (!bookingForm.date || !bookingForm.time) {
  alert("Please select date and time");
  return;
}

// ✅ SAVE BOOKING (SAFE)
let existing = [];

try {
  existing = JSON.parse(localStorage.getItem("consultations")) || [];
} catch {
  existing = [];
}

const newBooking = {
  id: Date.now(),
  doctorName: doctor.name,
  specialty: doctor.specialty,
  date: bookingForm.date,
  time: bookingForm.time
};

existing.push(newBooking);
localStorage.setItem("consultations", JSON.stringify(existing));

alert("Appointment Booked Successfully!");

// ✅ NO ERROR NAVIGATION
if (typeof onNavigate === "function") {
  onNavigate("dashboard");
} else {
  window.location.reload();
}


};

return ( <div className="page">

```
  {/* BACK BUTTON */}
  <button
    className="btn btn-secondary"
    style={{ marginBottom: "20px" }}
    onClick={() => onNavigate && onNavigate("find-doctors")}
  >
    ← Back to Doctors
  </button> 

  {/* SAME DESIGN CARD */}
  <div className="card" style={{ maxWidth: "500px", margin: "auto" }}>

    <h2>{doctor.name}</h2>
    <p style={{ color: "#0066cc", fontWeight: "600" }}>
      {doctor.specialty}
    </p>

    <p><strong>Experience:</strong> {doctor.experience} years</p>

    <p style={{ fontWeight: "600", color: "#28a745" }}>
      ₹{doctor.consultationFee}
    </p>

    {/* FORM */}
    <form onSubmit={handleBooking} style={{ marginTop: "20px" }}>

      <input
        type="date"
        value={bookingForm.date}
        onChange={(e) =>
          setBookingForm({ ...bookingForm, date: e.target.value })
        }
        style={{ marginRight: "10px", padding: "8px" }}
      />

      <select
        value={bookingForm.time}
        onChange={(e) =>
          setBookingForm({ ...bookingForm, time: e.target.value })
        }
        style={{ padding: "8px" }}
      >
        <option value="">Select Time</option>
        <option value="09:00">09:00 AM</option>
        <option value="10:00">10:00 AM</option>
        <option value="11:00">11:00 AM</option>
      </select>

      <button
  className="btn btn-primary"
  style={{ width: "100%", marginTop: "15px" }}
  onClick={() => {

    // ✅ 1. Save consultation
    const newBooking = {
      id: Date.now(),
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: "Today",
      time: "10:00 AM"
    };

    const existingBookings = JSON.parse(localStorage.getItem("consultations")) || [];
    existingBookings.push(newBooking);
    localStorage.setItem("consultations", JSON.stringify(existingBookings));


    // ✅ 2. ADD MEDICINE (Prescription simulation)
    const newMedicine = {
      id: Date.now(),
      name: "Paracetamol",
      dosage: "500mg",
      time: "Morning & Night",
      days: "5 days"
    };

    const existingMeds = JSON.parse(localStorage.getItem("medications")) || [];
    existingMeds.push(newMedicine);
    localStorage.setItem("medications", JSON.stringify(existingMeds));


    // ✅ 3. Success message
    alert("Appointment Booked & Prescription Added!");

    // ✅ 4. Go to Dashboard
    onNavigate("dashboard");
  }}
>
  Confirm Booking
</button>

    </form>

  </div>
</div>


);
}

export default DoctorDetailsPage;
