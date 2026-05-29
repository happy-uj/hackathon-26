import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/attractions', label: 'Attractions' },
    { to: '/activities', label: 'Activities' },
    { to: '/hotels', label: 'Hotels' },
    { to: '/rentals', label: 'Rentals' },
    { to: '/travel', label: 'Travel' },
    { to: '/emergency', label: 'Emergency' },
    { to: '/report', label: 'Report Issue' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <Link to="/" className="nav-logo">
        <span>🏔</span> Lavasa
      </Link>

      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) => isActive ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <a href="tel:1800123456" className="nav-emergency" onClick={() => setMenuOpen(false)}>
          🚨 SOS
        </a>
      </div>

      <button
        className="nav-hamburger"
        onClick={() => setMenuOpen((p) => !p)}
        aria-label="Toggle menu"
      >
        <span className={menuOpen ? 'x' : ''}></span>
        <span className={menuOpen ? 'x' : ''}></span>
        <span className={menuOpen ? 'x' : ''}></span>
      </button>
    </nav>
  );
}
