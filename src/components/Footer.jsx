import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} TicketApp — Built for HNGi13 Stage 2</p>
        <p className="muted">Accessible · Responsive · Demo data saved to localStorage</p>
      </div>
    </footer>
  );
}
