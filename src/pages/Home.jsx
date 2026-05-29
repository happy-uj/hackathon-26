import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import { useWeather } from '../hooks/useWeather';

const quickCards = [
  { icon: '🗺', title: 'Explore Attractions', desc: 'Discover scenic spots, trails, and landmarks across Lavasa.', to: '/attractions', color: 'green' },
  { icon: '🚨', title: 'Emergency Services', desc: 'Quick access to police, ambulance, fire & tourist helpline.', to: '/emergency', color: 'red' },
  { icon: '📋', title: 'Report an Issue', desc: 'Help us keep Lavasa safe by reporting problems you encounter.', to: '/report', color: 'gold' },
  { icon: '📞', title: 'Contact Us', desc: 'Reach our 24/7 tourist assistance team for support.', to: '/contact', color: 'teal' },
];

const tips = [
  { icon: '🌧', title: 'Monsoon Ready', desc: 'Jun–Sep brings heavy rainfall. Pack waterproofs and sturdy footwear.' },
  { icon: '🚌', title: 'Getting Around', desc: 'Electric shuttles run between Dasve and Mugaon. Taxis at the main gate.' },
  { icon: '🍽', title: 'Local Cuisine', desc: 'Try waterfront cafés for Maharashtrian thalis and wood-fired pizzas.' },
  { icon: '📵', title: 'Stay Connected', desc: 'Lavasa is fully Wi-Fi enabled. SIM cards at the Tourist Welcome Centre.' },
  { icon: '🌿', title: 'Eco Guidelines', desc: 'No plastic bags. Carry reusable bottles — fresh water stations everywhere.' },
  { icon: '🏨', title: 'Where to Stay', desc: 'Book early during Oct–Feb peak season. Options from villas to resorts.' },
];

export default function Home() {
  const navigate = useNavigate();
  const { weather, loading, error } = useWeather();

  return (
    <>
      <Hero />

      {/* Quick Nav Cards */}
      <section className="section bg-cream">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Everything You Need</div>
            <h2 className="section-title">Your Tourism Companion</h2>
            <p className="section-sub">All services, contacts, and information in one place for a seamless Lavasa experience.</p>
          </div>
          <div className="quick-cards-grid">
            {quickCards.map((card) => (
              <div
                key={card.to}
                className={`quick-card quick-card-${card.color}`}
                onClick={() => navigate(card.to)}
              >
                <div className="quick-card-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <span className="quick-card-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {[
              { num: '12,500+', label: 'Acres of Hill City' },
              { num: '5', label: 'Distinct Towns' },
              { num: '50+', label: 'Tourist Attractions' },
              { num: '24/7', label: 'Tourist Support' },
              { num: '1M+', label: 'Annual Visitors' },
            ].map((s) => (
              <div key={s.label} className="stats-item">
                <div className="stats-num">{s.num}</div>
                <div className="stats-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Plan Your Visit</div>
            <h2 className="section-title">Weather & Travel Tips</h2>
          </div>
          <div className="info-grid">
            <div className="weather-card">
              <h3>Lavasa Today</h3>
              {loading && <p>Loading weather...</p>}
              {error && <p>Could not load weather.</p>}
              {weather && (
                <>
                  <div className="weather-main">
                    <div className="temp">{weather.temp}°</div>
                    <div>
                      <div style={{ fontSize: '1.5rem' }}>{weather.icon}</div>
                      <div className="condition">{weather.condition}</div>
                    </div>
                  </div>
                  <div className="weather-row">
                    <div className="weather-detail">
                      <div className="val">{weather.low}°</div>
                      <div className="key">Low</div>
                    </div>
                    <div className="weather-divider"></div>
                    <div className="weather-detail">
                      <div className="val">{weather.humidity}%</div>
                      <div className="key">Humidity</div>
                    </div>
                    <div className="weather-divider"></div>
                    <div className="weather-detail">
                      <div className="val">{weather.wind} km/h</div>
                      <div className="key">Wind</div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="tips-grid">
              {tips.map((tip) => (
                <div key={tip.title} className="tip-card">
                  <div className="tip-icon">{tip.icon}</div>
                  <h4>{tip.title}</h4>
                  <p>{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <h2>Ready to Explore Lavasa?</h2>
            <p>Browse top attractions or report any issue you encounter during your visit.</p>
            <div className="cta-buttons">
              <button className="btn-primary" onClick={() => navigate('/attractions')}>
                Explore Attractions →
              </button>
              <button className="btn-outline" onClick={() => navigate('/report')}>
                Report an Issue
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
