import React from 'react';
import EmergencyCard from '../components/EmergencyCard';

const contacts = [
  { icon: '👮', label: 'Police', number: '100', type: 'police' },
  { icon: '🚑', label: 'Ambulance', number: '108', type: 'ambulance' },
  { icon: '🔥', label: 'Fire Brigade', number: '101', type: 'fire' },
  { icon: '🗺', label: 'Tourist Helpline', number: '1800-123-456', type: 'tourism', href: 'tel:1800123456' },
];

const localContacts = [
  { label: 'Lavasa Security Control', number: '+91 20 6780 2345', icon: '🏢' },
  { label: 'Welcome Centre Desk', number: '+91 20 6780 2100', icon: '🏨' },
  { label: 'Medical Clinic (Dasve)', number: '+91 20 6780 2200', icon: '🏥' },
  { label: 'Road Assistance', number: '+91 20 6780 2300', icon: '🚗' },
];

export default function Emergency() {
  return (
    <>
      <div className="page-hero bg-danger">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#fca5a5' }}>Always Ready</div>
          <h1 className="page-hero-title">Emergency Contacts</h1>
          <p className="page-hero-sub">Available 24/7 — tap to call instantly. Your safety is our top priority.</p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">National Helplines</div>
            <h2 className="section-title">Emergency Numbers</h2>
            <p className="section-sub">Tap any card to call immediately.</p>
          </div>
          <div className="emergency-grid">
            {contacts.map((c) => (
              <EmergencyCard key={c.label} {...c} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">On-Site Assistance</div>
            <h2 className="section-title">Local Lavasa Contacts</h2>
          </div>
          <div className="local-contacts-grid">
            {localContacts.map((lc) => (
              <a key={lc.label} className="local-contact-card" href={`tel:${lc.number.replace(/\s/g, '')}`}>
                <span className="local-icon">{lc.icon}</span>
                <div>
                  <h4>{lc.label}</h4>
                  <span>{lc.number}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-green">
        <div className="container">
          <div className="safety-banner">
            <div className="safety-icon">🛡️</div>
            <div>
              <h3>Safety First at Lavasa</h3>
              <p>Security personnel are stationed throughout the city 24/7. If you feel unsafe or witness any incident, contact the nearest security post or call 1800-123-456 immediately.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
