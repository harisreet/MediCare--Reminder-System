import React from "react";
import "./Checkup.css";

export default function Checkup({ visits }) {
  if (visits.length === 0) return <p className="no-visits">No hospital visits yet.</p>;

  return (
    <div className="checkup-page">
      <h2>Upcoming Checkups</h2>
      {visits.map(v => (
        <div key={v.visitId} className="visit-card">
          <h3 className="visit-purpose">{v.purpose}</h3>
          <div className="medicines-list">
            {v.medicines.map(m => (
              <div key={m.medId} className="med-card">
                <span className="med-name">{m.name}</span>
                <span className="checkup-date">
                  Checkup: {new Date(m.checkupDate).toDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
