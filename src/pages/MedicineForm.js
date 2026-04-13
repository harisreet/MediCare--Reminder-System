import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./MedicineForm.css";

function buildSchedule(startDateStr, days, timings) {
  const schedule = [];
  const start = new Date(startDateStr + "T00:00:00");
  for (let d = 0; d < days; d++) {
    const day = new Date(start);
    day.setDate(start.getDate() + d);
    const yyyy = day.getFullYear();
    const mm = String(day.getMonth() + 1).padStart(2, "0");
    const dd = String(day.getDate()).padStart(2, "0");
    const dateStr = `${yyyy}-${mm}-${dd}`;
    timings.forEach((t) => {
      schedule.push({ date: dateStr, time: t, dateTimeISO: `${dateStr}T${t}`, status: "Pending" });
    });
  }
  return schedule;
}

export default function MedicineForm({ medicines, setMedicines }) {
  const [name, setName] = useState("");
  const [days, setDays] = useState(3);
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [timings, setTimings] = useState(["09:00", "21:00"]);
  const [newTime, setNewTime] = useState("");

  const addTime = () => {
    if (!newTime) return;
    if (!timings.includes(newTime)) setTimings([...timings, newTime].sort());
    setNewTime("");
  };

  const removeTime = (t) => setTimings(timings.filter(x => x !== t));

  const addMedicine = () => {
    if (!name.trim()) return alert("Enter medicine name");
    if (timings.length === 0) return alert("Add at least one timing");
    const medId = uuidv4();
    const schedule = buildSchedule(startDate, Number(days), timings);
    const checkupDate = new Date(new Date(startDate).setDate(new Date(startDate).getDate() + Number(days)));
    setMedicines([...medicines, { medId, name: name.trim(), days: Number(days), timings, startDate, schedule, checkupDate }]);
    setName(""); setDays(3); setStartDate(new Date().toISOString().split("T")[0]); setTimings(["09:00","21:00"]);
  };

  return (
    <div className="medicine-form">
      <h3>Add Medicines</h3>

      {/* Existing Medicines */}
      <div className="med-list">
        {medicines.map((m) => (
          <div key={m.medId} className="med-card">
            <div className="med-name">{m.name}</div>
            <div className="med-details">{m.days} days | Times: {m.timings.join(", ")}</div>
          </div>
        ))}
      </div>

      {/* Input Form */}
      <div className="med-inputs">
        <input type="text" placeholder="Medicine Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="number" min="1" value={days} onChange={e => setDays(e.target.value)} />
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
      </div>

      {/* Timings */}
      <div className="timings">
        {timings.map(t => (
          <span key={t} className="time-chip">
            {t} <button className="remove-btn" onClick={() => removeTime(t)}>x</button>
          </span>
        ))}
      </div>

      <div className="add-time">
        <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} />
        <button className="btn-add-time" onClick={addTime}>Add Time</button>
      </div>

      <button className="btn-add-medicine" onClick={addMedicine}>Add Medicine</button>
    </div>
  );
}
