import React, { useState } from "react";

function PharmaciesPage() {

// ✅ HARD-CODED DATA (guaranteed array, no error)
const initialData = [
{ id: 1, name: "Apollo Pharmacy", distance: 1.2, rating: 4.5, price: "Medium" },
{ id: 2, name: "MedPlus Pharmacy", distance: 0.8, rating: 4.2, price: "Low" },
{ id: 3, name: "Netmeds Store", distance: 2.0, rating: 4.8, price: "High" }
];

const [pharmacies, setPharmacies] = useState(initialData);

// ✅ SORT FUNCTIONS
const sortNearest = () => {
const sorted = [...initialData].sort((a, b) => a.distance - b.distance);
setPharmacies(sorted);
};

const sortTopRated = () => {
const sorted = [...initialData].sort((a, b) => b.rating - a.rating);
setPharmacies(sorted);
};

const sortAffordable = () => {
const order = { Low: 1, Medium: 2, High: 3 };
const sorted = [...initialData].sort((a, b) => order[a.price] - order[b.price]);
setPharmacies(sorted);
};

return ( <div className="page">

```
  <h1 className="page-title">Pharmacies Near You</h1>

  {/* FILTER BUTTONS */}
  <div className="search-container">
    <h2>Filter Pharmacies</h2>

    <button className="btn btn-primary" onClick={sortNearest}>
      📍 Nearest First
    </button>

    <button className="btn btn-secondary" onClick={sortTopRated}>
      ⭐ Top Rated
    </button>

    <button className="btn btn-secondary" onClick={sortAffordable}>
      💰 Most Affordable
    </button>
  </div>

  {/* RESULT COUNT */}
  <p style={{ textAlign: "center", marginTop: "20px" }}>
    Found {pharmacies.length} pharmacies near you
  </p>

  {/* PHARMACY LIST */}
  <div className="grid grid-3">
    {pharmacies.map((pharmacy) => (
      <div key={pharmacy.id} className="card">
        <h3>{pharmacy.name}</h3>
        <p>📍 {pharmacy.distance} km away</p>
        <p>⭐ {pharmacy.rating}</p>
        <p>💰 {pharmacy.price}</p>
      </div>
    ))}
  </div>

  {/* INFO BOX */}
  <div className="card" style={{ marginTop: "30px" }}>
    <h2>Pharmacy Information</h2>
    <ul>
      <li>All listed pharmacies are verified</li>
      <li>Prices may vary slightly</li>
      <li>Call to confirm availability</li>
      <li>Most offer home delivery</li>
    </ul>
  </div>

</div>


);
}

export default PharmaciesPage;
