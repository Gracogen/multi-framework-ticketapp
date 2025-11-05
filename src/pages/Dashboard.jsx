import React from "react";
import { useTickets } from "../context/TicketContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { clearSession } from "../utils/auth";

export default function Dashboard() {
  const { stats } = useTickets();
  const navigate = useNavigate();

function handleLogoutFromDashboard() {
  clearSession();
  window.__showToast?.("Logged out — please log in again to continue.", "success");
  navigate("/auth/login");
}

  return (
    <section className="dashboard">
      <h2>Dashboard</h2>
      <div className="grid stats-grid">
        <div className="card stat">
          <h3>Total tickets</h3>
          <p className="stat-num">{stats.total}</p>
        </div>
        <div className="card stat">
          <h3>Open</h3>
          <p className="stat-num status-open">{stats.open}</p>
        </div>
        <div className="card stat">
          <h3>In Progress</h3>
          <p className="stat-num status-progress">{stats.in_progress}</p>
        </div>
        <div className="card stat">
          <h3>Resolved</h3>
          <p className="stat-num status-closed">{stats.closed}</p>
        </div>
      </div>

      <div className="card actions">
        <h3>Manage Tickets</h3>
        <p>Quick link to ticket management</p>
        <Link to="/tickets" className="btn">Open Tickets</Link>
      </div>
      <div style={{ marginTop: 16 }}>
  <button onClick={handleLogoutFromDashboard} className="btn btn-danger">Logout</button>
</div>
    </section>
  );
}
