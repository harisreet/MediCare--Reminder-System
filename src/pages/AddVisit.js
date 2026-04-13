import React, { useState } from "react";
import MedicineForm from "./MedicineForm";
import { v4 as uuidv4 } from "uuid";
import "./AddVisit.css"; 

export default function AddVisit({ visits, setVisits }) {
  const [purpose, setPurpose] = useState("");
  const [visitDate, setVisitDate] = useState(() =>
    new Date().toISOString().split("T")[0]
  );
  const [medicines, setMedicines] = useState([]);

  const addVisit = () => {
    if (!purpose.trim()) return alert("Enter visit purpose");
    if (medicines.length === 0) return alert("Add at least one medicine");

    const visitId = uuidv4();
    const newVisit = { visitId, purpose, visitDate, medicines };
    setVisits([...visits, newVisit]);
    setPurpose("");
    setVisitDate(new Date().toISOString().split("T")[0]);
    setMedicines([]);
    alert("Visit added successfully!");
  };

  return (
    <div className="add-visit">
      <h2>Add Hospital Visit</h2>

      <div className="form-group">
        <label>Purpose:</label>
        <input
          className="form-input"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="Enter visit purpose"
        />
      </div>

      <div className="form-group">
        <label>Date:</label>
        <input
          className="form-input"
          type="date"
          value={visitDate}
          onChange={(e) => setVisitDate(e.target.value)}
        />
      </div>

      <MedicineForm medicines={medicines} setMedicines={setMedicines} />

      <button className="btn-save" onClick={addVisit}>
        Save Visit
      </button>
    </div>
  );
}
