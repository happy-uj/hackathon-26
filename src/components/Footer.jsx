import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <span className="footer-logo">🏔 Lavasa</span>
          <p>India's First Smart Hill City</p>
        </div>
        <div className="footer-links">
          <Link to="/attractions">Attractions</Link>
          <Link to="/emergency">Emergency</Link>
          <Link to="/report">Report Issue</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </div>
      <div className="footer-copy">
        © 2026 Lavasa Corporation Ltd · All rights reserved · Built for Tourist Assistance Programme · Pune, Maharashtra
      </div>
    </footer>
  );
}
