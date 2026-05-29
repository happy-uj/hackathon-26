import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.toLowerCase();
    if (q.includes('attract') || q.includes('place') || q.includes('waterfront') || q.includes('trail')) {
      navigate('/attractions');
    } else if (q.includes('emergency') || q.includes('police') || q.includes('ambulance') || q.includes('fire')) {
      navigate('/emergency');
    } else if (q.includes('report') || q.includes('issue') || q.includes('problem')) {
      navigate('/report');
    } else if (q.includes('contact') || q.includes('help')) {
      navigate('/contact');
    } else {
      navigate('/attractions');
    }
  };

  const quickLinks = [
    { icon: '🗺', label: 'Explore Places', to: '/attractions' },
    { icon: '🚑', label: 'Emergency', to: '/emergency' },
    { icon: '📋', label: 'Report Issue', to: '/report' },
    { icon: '📞', label: 'Contact Us', to: '/contact' },
  ];

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-shapes" />

      <div className="hero-content container">
        <div className="hero-badge">🌿 India's First Smart Hill City</div>
        <h1>
          Welcome to<br /><em>Lavasa</em>
        </h1>
        <p>
          Your complete tourism assistance companion — discover attractions, report issues,
          access emergency services, and explore the magic of Maharashtra's premier hill city.
        </p>

        <form className="hero-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search places, services, activities…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search →</button>
        </form>

        <div className="hero-quick">
          {quickLinks.map((l) => (
            <a key={l.to} href={l.to} onClick={(e) => { e.preventDefault(); navigate(l.to); }}>
              <span className="icon">{l.icon}</span> {l.label}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-stats">
        {[
          { num: '12,500', label: 'Acres of Hill City' },
          { num: '5', label: 'Distinct Towns' },
          { num: '28°C', label: "Today's High" },
          { num: '24/7', label: 'Tourist Support' },
        ].map((s) => (
          <div key={s.label} className="hero-stat">
            <div className="hero-stat-num">{s.num}</div>
            <div className="hero-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
