import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAuthenticated, clearSession } from "../utils/auth";

export default function Header() {
  const auth = isAuthenticated();
  const navigate = useNavigate();

 function handleLogout() {
  clearSession();
  window.__showToast?.("Logged out — session cleared", "success");
  // Redirect to landing (root). If you prefer login page, replace "/" with "/auth/login"
  navigate("/");
}

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <Link to="/" className="brand-link">TicketApp</Link>
        </div>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          {auth ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/tickets" className="nav-link">Tickets</Link>
              <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="nav-link">Login</Link>
              <Link to="/auth/signup" className="nav-link cta">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
