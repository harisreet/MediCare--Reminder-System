import React from "react";
import "./History.css";

export default function History({ visits }) {
  const downloadLogs = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(visits, null, 2));
    const dlAnchor = document.createElement("a");
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", "medicine_logs.json");
    dlAnchor.click();
  };

  if (visits.length === 0) return <p className="no-visits">No visits logged yet.</p>;

  return (
    <div className="history-page">
      <h2>Visit History</h2>
      {visits.map(v => (
        <div key={v.visitId} className="visit-card">
          <div className="visit-header">
            <b>{v.purpose}</b> <span className="visit-date">({v.visitDate})</span>
          </div>
          <div className="medicines-list">
            {v.medicines.map(m => (
              <div key={m.medId} className="med-card">
                <span className="med-name">{m.name} - {m.days} days</span>
                <ul className="schedule-list">
                  {m.schedule.map(s => (
                    <li key={s.dateTimeISO}>
                      {s.date} {s.time} - {s.status}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
      <button className="btn-download" onClick={downloadLogs}>Download Logs</button>
    </div>
  );
}
