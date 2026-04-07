# 🏥 HealthCare Plus - Healthcare Website

A user-friendly, accessible healthcare platform designed for people of various ages, including senior citizens. Built with **React** (frontend) and **Node.js/Express** (backend).

## ✨ Features

### 🏠 Homepage
- Quick access navigation to all features
- Frequently consulted doctors list
- Health tips and reminders
- Emergency assistance button

### 👨‍⚕️ Find Doctors
- **Search by name** - Find specific doctors easily
- **Filter by specialty** - Browse doctors by medical field
- **Filter by date & time** - Choose your preferred consultation slot
- **Urgent/Emergency button** - Get high-priority doctors
- Complete doctor profiles with:
  - Experience and qualifications
  - Verified reviews and ratings
  - Consultation fees (in Indian Rupees)

### 👨‍💼 Doctor Details & Booking
- Full doctor information
- Multiple consultation modes:
  - 🎥 **Video Conference** - Face-to-face consultations
  - ☎️ **Voice Call** - Phone consultations
  - 💬 **Text Chat** - Text-based consultations
- Easy appointment booking

### 📅 View Upcoming Consultations
- Track all scheduled consultations
- See appointment details
- Join consultation directly
- Consultation mode information

### 💊 View Medications
- Active medication tracking
- Dosage information
- Duration tracking
- Reminder system
- Buy medicines directly

### 🏪 Find Nearby Pharmacies
- Locate nearest pharmacies
- Common medicine prices
- Compare prices across pharmacies
- Filter by:
  - Distance
  - Rating
  - Price

### 👩‍⚕️ Find Caregivers
- Browse available caregivers
- Specialty filtering (elderly care, post-operative, etc.)
- Hourly rates and availability
- Verified and background-checked caregivers

## 🎨 Design Features

### Accessibility & Senior Citizens
- **Large, readable fonts** - Easy for elderly users
- **High contrast colors** - Blue & White scheme for clarity
- **Spacious buttons** - Easy clicking for those with tremors
- **Simple navigation** - Intuitive menu structure
- **Clear icons** - Visual cues with emojis
- **Responsive design** - Works on all screen sizes

### Color Scheme
- **Blue (#0066cc)** - Represents reliability and trust
- **White** - Represents peace and cleanliness
- High-contrast combinations for accessibility

## 🗂️ Project Structure

```
healthcareApp/
├── server/
│   ├── package.json
│   ├── server.js           # Express backend with all APIs
│   └── [Sample doctor data included in server.js]
│
└── client/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        ├── App.css         # Global styling (CSS)
        ├── components/
        │   └── Header.js   # Navigation header
        └── pages/
            ├── HomePage.js
            ├── FindDoctorsPage.js
            ├── DoctorDetailsPage.js
            ├── ViewConsultationsPage.js
            ├── ViewMedsPage.js
            ├── PharmaciesPage.js
            └── CaregiversPage.js
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Step 1: Setup Backend Server

```bash
# Navigate to server directory
cd healthcareApp/server

# Install dependencies
npm install

# Start the backend server
npm start
```

The backend will start on **http://localhost:5000**

Expected output:
```
✅ Healthcare Backend Server running on http://localhost:5000
📍 Test the API: http://localhost:5000/api/doctors
```

### Step 2: Setup Frontend (React)

```bash
# In a new terminal, navigate to client directory
cd healthcareApp/client

# Install dependencies (this may take a few minutes)
npm install

# Start the React development server
npm start
```

The frontend will open automatically on **http://localhost:3000**

## 📋 Sample Data Included

### Doctors (8 registered)
- Dr. Rajesh Kumar - Cardiology (₹500)
- Dr. Priya Singh - General Medicine (₹300)
- Dr. Amit Patel - Neurology (₹600)
- Dr. Neha Gupta - Pediatrics (₹350)
- Dr. Vikram Sharma - Orthopedics (₹450)
- Dr. Anjali Verma - Dermatology (₹400)
- Dr. Suresh Reddy - Diabetes & Endocrinology (₹550)
- Dr. Meera Nair - ENT (₹380)

### Medications (3 sample)
- Aspirin 500mg
- Lisinopril 10mg
- Metformin 500mg

### Pharmacies (3 nearby)
- Health Plus Pharmacy (0.8 km)
- Wellness Drugs (1.2 km)
- MediCare Chemist (2.1 km)

### Caregivers (3 available)
- Mrs. Lakshmi - Elderly Care
- Mr. Gopal - Post-operative Care
- Mrs. Sunita - Chronic Disease Management

## 🔌 Backend API Endpoints

```
GET  /api/doctors                  - Get all doctors
GET  /api/doctors/:id              - Get specific doctor details
GET  /api/doctors-popular          - Get most consulted doctors
GET  /api/specialties              - Get all specialties (for dropdown)
GET  /api/search                   - Search doctors with filters
POST /api/consultations/book       - Book a consultation
GET  /api/user/consultations       - Get user's consultations
GET  /api/user/medications         - Get user's medications
GET  /api/pharmacies               - Get nearby pharmacies
GET  /api/caregivers               - Get nearby caregivers
GET  /api/consultation-modes       - Get available consultation modes
POST /api/emergency                - Call emergency assistance
GET  /api/health                   - Health check
```

## 💡 Key Features Explained

### 1. **Consultation Modes**
Users can choose their preferred way to consult:
- Video Conference with screen sharing
- Voice calls for privacy
- Text chat for written advice

### 2. **Price Transparency**
All consultation fees are displayed upfront in Indian Rupees (₹)

### 3. **Doctor Verification**
All doctors are marked as verified with:
- Actual qualification details
- Years of experience
- Real patient reviews and ratings
- All information verified

### 4. **Pharmacy Integration**
Find the cheapest medicines nearby by checking multiple pharmacies

### 5. **Caregiver Services**
Professional caregivers for various needs:
- Elderly care and companionship
- Post-operative recovery assistance
- Chronic disease management
- Daily living support

## 🎯 User Experience Highlights

### For Senior Citizens
- Large tap targets (min 44x44 pixels)
- Simple single-page interactions
- No complex navigation
- Clear visual feedback
- Voice/text options available
- Emergency assistance prominent

### For Young Users
- Modern, clean interface
- Fast appointment booking
- Real-time availability
- Multiple consultation options
- Price comparison tools

## 🔐 Security Notes

**Current Implementation**: Demo mode with mock data

**Production Recommendations**:
- Add user authentication (JWT/OAuth)
- Encrypt sensitive health data
- Implement secure payment gateway
- Add SSL/HTTPS for all communications
- Regular security audits
- HIPAA compliance for health data

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🐛 Troubleshooting

### Backend won't start
```bash
# Make sure port 5000 is free
# Kill any process using port 5000
# Try again: npm start
```

### React app won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### CORS errors
- Ensure backend is running on http://localhost:5000
- Check CORS middleware in server.js

## 📞 Features for Accessibility

✅ Large fonts (16px minimum)
✅ High contrast colors
✅ Large buttons (50px minimum height)
✅ Clear iconography
✅ Simple language
✅ No complex interactions
✅ Multiple input methods (dropdown, radio buttons)
✅ Responsive design
✅ Mobile-friendly
✅ Semantic HTML

## 🎓 Learning Resources

To extend this project:
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [REST API Best Practices](https://restfulapi.net)
- [Web Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref)

## 📝 Future Enhancements

- [ ] User authentication and profiles
- [ ] Payment gateway integration
- [ ] Real video/voice/chat implementation
- [ ] Prescription digital storage
- [ ] Medicine delivery tracking
- [ ] Health records management
- [ ] Insurance integration
- [ ] AI-based doctor recommendations
- [ ] Multi-language support
- [ ] Mobile app (React Native)

## 📄 License

This project is open-source and available for educational purposes.

## 👥 Support

For issues or suggestions, please refer to the code comments and documentation included in each file.

---

**Made with ❤️ for accessibility and healthcare**

Last Updated: April 2, 2026
