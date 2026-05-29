import React from 'react';

export default function EmergencyCard({ icon, label, number, type, href }) {
  return (
    <a className="emergency-card" href={href || `tel:${number}`}>
      <div className={`emergency-icon ${type}`}>{icon}</div>
      <div className="emergency-info">
        <h4>{label}</h4>
        <span>{number}</span>
      </div>
    </a>
  );
}
