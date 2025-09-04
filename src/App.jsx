import React, { useState } from "react";
import "./App.css";

const initialPatients = [
  { id: 1, name: "John Doe", condition: "Flu", treated: false },
  { id: 2, name: "Sarah Smith", condition: "Diabetes", treated: false },
  { id: 3, name: "Michael Lee", condition: "High Blood Pressure", treated: false },
  { id: 4, name: "Emily Davis", condition: "Asthma", treated: false },
];

function App() {
  const [patients, setPatients] = useState(initialPatients);

  // mark patient as treated
  const treatPatient = (id) => {
    setPatients((prevPatients) =>
      prevPatients.map((patient) =>
        patient.id === id ? { ...patient, treated: true } : patient
      )
    );
  };

  // filter treated patients
  const treatedPatients = patients.filter((p) => p.treated);

  return (
    <div className="app">
      <h1 className="title">🏥 Hospital Management</h1>

      {/* All Patients */}
      <div className="patient-list">
        {patients.map((patient) => (
          <div key={patient.id} className="patient-card">
            <h2>{patient.name}</h2>
            <p>
              Condition: <span>{patient.condition}</span>
            </p>
            {!patient.treated && (
              <button
                className="treat-btn"
                onClick={() => treatPatient(patient.id)}
              >
                Treat
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Treated Patients */}
      {treatedPatients.length > 0 && (
        <div className="treated-section">
          <h2>✅ Treated Patients</h2>
          <div className="treated-list">
            {treatedPatients.map((patient) => (
              <div key={patient.id} className="treated-card">
                <strong>{patient.name}</strong> – {patient.condition}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
