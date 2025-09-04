import React from "react";
import "./App.css";

const patients = [
  { id: 1, name: "John Doe", condition: "Flu" },
  { id: 2, name: "Sarah Smith", condition: "Diabetes" },
  { id: 3, name: "Michael Lee", condition: "High Blood Pressure" },
  { id: 4, name: "Emily Davis", condition: "Asthma" },
];

function App() {
  return (
    <div className="app">
      <h1 className="title">🏥 Hospital Management</h1>
      <div className="patient-list">
        {patients.map((patient) => (
          <div key={patient.id} className="patient-card">
            <h2>{patient.name}</h2>
            <p>
              Condition: <span>{patient.condition}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
