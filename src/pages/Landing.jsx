import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="hero">
      <div className="hero-inner container">
        <div className="hero-content">
          <h1>TicketApp — Simple, Powerful Ticket Management</h1>
          <p className="lead">
            Create, track and manage tickets with a consistent, responsive UI across frameworks.
          </p>
          <div className="hero-ctas">
            <Link to="/auth/login" className="btn">Login</Link>
            <Link to="/auth/signup" className="btn btn-outline">Get Started</Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden>
          <svg className="hero-wave" viewBox="0 0 1200 200" preserveAspectRatio="none">
            <path d="M0,100 C300,200 900,0 1200,100 L1200,00 L0,0 Z"></path>
          </svg>
          <div className="decor circle-1" />
          <div className="decor circle-2" />
        </div>
      </div>

      <section className="features container">
        <div className="card">
          <h3>Fast Setup</h3>
          <p>Start immediately with no backend required — mock auth via localStorage.</p>
        </div>
        <div className="card">
          <h3>Accessible</h3>
          <p>Semantic HTML, visible focus states, and high contrast colors for statuses.</p>
        </div>
        <div className="card">
          <h3>Responsive</h3>
          <p>Max width 1440px, mobile-first stack and tablet/desktop grid layouts.</p>
        </div>
      </section>
    </section>
  );
}
