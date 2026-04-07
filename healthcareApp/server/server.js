const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ==================== SAMPLE DATA ====================

const doctors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiology",
    experience: 15,
    qualification: "MD, DM Cardiology",
    rating: 4.8,
    reviews: 156,
    consultationFee: 500,
    verified: true,
    availableTimes: ["09:00", "10:00", "14:00", "15:00", "16:00"],
    image: "👨‍⚕️"
  },
  {
    id: 2,
    name: "Dr. Priya Singh",
    specialty: "General Medicine",
    experience: 10,
    qualification: "MBBS, MD General Medicine",
    rating: 4.7,
    reviews: 234,
    consultationFee: 300,
    verified: true,
    availableTimes: ["08:00", "09:00", "10:00", "15:00", "17:00"],
    image: "👩‍⚕️"
  },
  {
    id: 3,
    name: "Dr. Amit Patel",
    specialty: "Neurology",
    experience: 12,
    qualification: "MD, DM Neurology",
    rating: 4.9,
    reviews: 189,
    consultationFee: 600,
    verified: true,
    availableTimes: ["10:00", "11:00", "14:00", "16:00"],
    image: "👨‍⚕️"
  },
  {
    id: 4,
    name: "Dr. Neha Gupta",
    specialty: "Pediatrics",
    experience: 8,
    qualification: "MBBS, MD Pediatrics",
    rating: 4.6,
    reviews: 178,
    consultationFee: 350,
    verified: true,
    availableTimes: ["09:00", "11:00", "13:00", "15:00"],
    image: "👩‍⚕️"
  },
  {
    id: 5,
    name: "Dr. Vikram Sharma",
    specialty: "Orthopedics",
    experience: 14,
    qualification: "MBBS, MS Orthopedics",
    rating: 4.7,
    reviews: 201,
    consultationFee: 450,
    verified: true,
    availableTimes: ["09:00", "10:00", "14:00", "15:00", "16:00"],
    image: "👨‍⚕️"
  },
  {
    id: 6,
    name: "Dr. Anjali Verma",
    specialty: "Dermatology",
    experience: 9,
    qualification: "MBBS, MD Dermatology",
    rating: 4.5,
    reviews: 142,
    consultationFee: 400,
    verified: true,
    availableTimes: ["10:00", "11:00", "15:00", "16:00"],
    image: "👩‍⚕️"
  },
  {
    id: 7,
    name: "Dr. Suresh Reddy",
    specialty: "Diabetes & Endocrinology",
    experience: 16,
    qualification: "MD, DM Endocrinology",
    rating: 4.8,
    reviews: 267,
    consultationFee: 550,
    verified: true,
    availableTimes: ["08:00", "09:00", "14:00", "15:00"],
    image: "👨‍⚕️"
  },
  {
    id: 8,
    name: "Dr. Meera Nair",
    specialty: "ENT (Ear, Nose & Throat)",
    experience: 11,
    qualification: "MBBS, MS ENT",
    rating: 4.6,
    reviews: 165,
    consultationFee: 380,
    verified: true,
    availableTimes: ["09:00", "10:00", "16:00", "17:00"],
    image: "👩‍⚕️"
  }
];

const pharmacies = [
  {
    id: 1,
    name: "Health Plus Pharmacy",
    distance: 0.8,
    address: "123 Main Street",
    rating: 4.5,
    commonMeds: [
      { name: "Aspirin 500mg", price: 45 },
      { name: "paracetamol 650mg", price: 35 },
      { name: "Amoxicillin 500mg", price: 120 }
    ]
  },
  {
    id: 2,
    name: "Wellness Drugs",
    distance: 1.2,
    address: "456 Oak Avenue",
    rating: 4.7,
    commonMeds: [
      { name: "Aspirin 500mg", price: 42 },
      { name: "Paracetamol 650mg", price: 33 },
      { name: "Cough Syrup", price: 85 }
    ]
  },
  {
    id: 3,
    name: "MediCare Chemist",
    distance: 2.1,
    address: "789 Pine Road",
    rating: 4.3,
    commonMeds: [
      { name: "Aspirin 500mg", price: 48 },
      { name: "Ointment", price: 150 },
      { name: "Vitamin D Tablets", price: 200 }
    ]
  }
];

const caregivers = [
  {
    id: 1,
    name: "Mrs. Lakshmi",
    specialty: "Elderly Care",
    experience: 8,
    rating: 4.8,
    hourlyRate: 200,
    availability: "Full-time",
    distance: 1.5,
    verified: true
  },
  {
    id: 2,
    name: "Mr. Gopal",
    specialty: "Post-operative Care",
    experience: 6,
    rating: 4.6,
    hourlyRate: 250,
    availability: "Part-time",
    distance: 2.3,
    verified: true
  },
  {
    id: 3,
    name: "Mrs. Sunita",
    specialty: "Chronic Disease Management",
    experience: 10,
    rating: 4.9,
    hourlyRate: 300,
    availability: "Full-time",
    distance: 0.9,
    verified: true
  }
];

const userConsultations = [
  {
    id: 1,
    doctorName: "Dr. Rajesh Kumar",
    specialty: "Cardiology",
    date: "2026-04-05",
    time: "14:00",
    mode: "video",
    status: "upcoming"
  },
  {
    id: 2,
    doctorName: "Dr. Priya Singh",
    specialty: "General Medicine",
    date: "2026-04-10",
    time: "09:00",
    mode: "chat",
    status: "upcoming"
  }
];

const userMeds = [
  {
    id: 1,
    name: "Aspirin 500mg",
    dosage: "1 tablet daily",
    startDate: "2026-01-15",
    endDate: "2026-06-15",
    prescribedBy: "Dr. Rajesh Kumar"
  },
  {
    id: 2,
    name: "Lisinopril 10mg",
    dosage: "1 tablet every morning",
    startDate: "2025-12-20",
    endDate: null,
    prescribedBy: "Dr. Rajesh Kumar"
  },
  {
    id: 3,
    name: "Metformin 500mg",
    dosage: "2 tablets with meals",
    startDate: "2026-02-01",
    endDate: null,
    prescribedBy: "Dr. Suresh Reddy"
  }
];

// ==================== ROUTES ====================

// 1. GET ALL DOCTORS (with optional filters)
app.get('/api/doctors', (req, res) => {
  const { specialty, search } = req.query;
  
  let filteredDoctors = doctors;
  
  if (specialty) {
    filteredDoctors = filteredDoctors.filter(doc => 
      doc.specialty.toLowerCase() === specialty.toLowerCase()
    );
  }
  
  if (search) {
    filteredDoctors = filteredDoctors.filter(doc =>
      doc.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  res.json(filteredDoctors);
});

// 2. GET SINGLE DOCTOR DETAILS
app.get('/api/doctors/:id', (req, res) => {
  const doctor = doctors.find(d => d.id === parseInt(req.params.id));
  if (!doctor) {
    return res.status(404).json({ error: 'Doctor not found' });
  }
  res.json(doctor);
});

// 3. GET FREQUENTLY CONSULTED DOCTORS (Top rated)
app.get('/api/doctors-popular', (req, res) => {
  const popular = doctors
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 4);
  res.json(popular);
});

// 4. GET DOCTOR SPECIALTIES (for dropdown)
app.get('/api/specialties', (req, res) => {
  const specialties = [...new Set(doctors.map(d => d.specialty))];
  res.json(specialties);
});

// 5. GET USER CONSULTATIONS
app.get('/api/user/consultations', (req, res) => {
  res.json(userConsultations);
});

// 6. BOOK CONSULTATION
app.post('/api/consultations/book', (req, res) => {
  const { doctorId, date, time, mode } = req.body;
  const doctor = doctors.find(d => d.id === doctorId);
  
  if (!doctor) {
    return res.status(404).json({ error: 'Doctor not found' });
  }
  
  const newConsultation = {
    id: userConsultations.length + 1,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    date,
    time,
    mode,
    status: 'upcoming'
  };
  
  userConsultations.push(newConsultation);
  res.json({ success: true, consultation: newConsultation });
});

// 7. GET USER MEDICATIONS
app.get('/api/user/medications', (req, res) => {
  res.json(userMeds);
});

// 8. GET NEARBY PHARMACIES
app.get('/api/pharmacies', (req, res) => {
  res.json(pharmacies);
});

// 9. GET NEARBY CAREGIVERS
app.get('/api/caregivers', (req, res) => {
  res.json(caregivers);
});

// 10. SEARCH DOCTORS (Combined search)
app.get('/api/search', (req, res) => {
  const { q, specialty, date, urgency } = req.query;
  
  let results = doctors;
  
  if (q) {
    results = results.filter(d =>
      d.name.toLowerCase().includes(q.toLowerCase())
    );
  }
  
  if (specialty) {
    results = results.filter(d =>
      d.specialty.toLowerCase() === specialty.toLowerCase()
    );
  }
  
  if (urgency === 'urgent' || urgency === 'emergency') {
    results = results.filter(d => d.rating >= 4.6);
  }
  
  res.json(results);
});

// 11. GET CONSULTATION MODES
app.get('/api/consultation-modes', (req, res) => {
  res.json(['video', 'voice', 'chat']);
});

// 12. EMERGENCY ENDPOINT
app.post('/api/emergency', (req, res) => {
  const { description } = req.body;
  res.json({
    success: true,
    message: 'Emergency request registered. Help is on the way!',
    emergencyId: 'EMG-' + Date.now()
  });
});

// 13. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({ status: 'Healthcare server is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Healthcare Backend Server running on http://localhost:${PORT}`);
  console.log(`📍 Test the API: http://localhost:${PORT}/api/doctors\n`);
});
