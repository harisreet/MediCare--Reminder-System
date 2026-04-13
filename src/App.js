import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import AddVisit from "./pages/AddVisit";
import Checkup from "./pages/Checkup";
import History from "./pages/History";
import "./App.css"; // import the CSS

function App() {
  const [page, setPage] = useState("dashboard");
  const [visits, setVisits] = useState([]);

  return (
    <div className="app">
      <nav className="navbar">
        <button
          className={page === "dashboard" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={page === "add" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("add")}
        >
          Add Visit
        </button>
        <button
          className={page === "checkup" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("checkup")}
        >
          Checkups
        </button>
        <button
          className={page === "history" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("history")}
        >
          History
        </button>
      </nav>

      <div className="page-content">
        {page === "dashboard" && <Dashboard visits={visits} setVisits={setVisits} />}
        {page === "add" && <AddVisit visits={visits} setVisits={setVisits} />}
        {page === "checkup" && <Checkup visits={visits} />}
        {page === "history" && <History visits={visits} />}
      </div>
    </div>
  );
}

export default App;
