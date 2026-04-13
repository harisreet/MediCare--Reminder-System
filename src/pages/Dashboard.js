import React from "react";
import useMedicineReminders from "./useMedicineReminders";
import "./Dashboard.css"; 

export default function Dashboard({ visits, setVisits }) {
  useMedicineReminders(visits); 

  const todayStr = new Date().toISOString().split("T")[0];
  const todaysDoses = [];

  visits.forEach(v => {
    v.medicines.forEach(m => {
      m.schedule.forEach(s => {
        if (s.date === todayStr) {
          todaysDoses.push({
            visitId: v.visitId,
            medName: m.name,
            dateTimeISO: s.dateTimeISO,
            status: s.status,
          });
        }
      });
    });
  });

  const markDose = (visitId, medName, dateTimeISO, status) => {
    const newVisits = visits.map(v => {
      if (v.visitId !== visitId) return v;
      const newMeds = v.medicines.map(m => {
        if (m.name !== medName) return m;
        const newSchedule = m.schedule.map(s =>
          s.dateTimeISO === dateTimeISO ? { ...s, status } : s
        );
        return { ...m, schedule: newSchedule };
      });
      return { ...v, medicines: newMeds };
    });
    setVisits(newVisits);
  };

  if (todaysDoses.length === 0)
    return <div className="no-meds-card">
  <span className="checkmark">✅</span>
  <span>No medicines for today</span>
</div>
;

  return (
    <div className="dashboard">
      <h2>Today's Medicines</h2>
      <div className="med-list">
        {todaysDoses.map((d, i) => (
          <div
            key={i}
            className={`med-card ${d.status === "Pending" ? "pending" : d.status.toLowerCase()}`}
          >
            <div className="med-info">
              <span className="med-name">{d.medName}</span>
              <span className="med-time">{d.dateTimeISO.split("T")[1]}</span>
              <span className={`med-status ${d.status.toLowerCase()}`}>{d.status}</span>
            </div>
            {d.status === "Pending" && (
              <div className="med-actions">
                <button
                  className="btn-taken"
                  onClick={() =>
                    markDose(d.visitId, d.medName, d.dateTimeISO, "Taken")
                  }
                >
                  Taken
                </button>
                <button
                  className="btn-missed"
                  onClick={() =>
                    markDose(d.visitId, d.medName, d.dateTimeISO, "Missed")
                  }
                >
                  Missed
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
