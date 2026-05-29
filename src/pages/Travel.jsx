import React, { useState } from 'react';

const localTransport = [
  {
    name: 'Electric Shuttle Bus',
    icon: '🚌',
    desc: 'Free shuttle service connecting Dasve, Mugaon, and the main gate every 20 minutes.',
    route: 'Dasve ↔ Mugaon ↔ Main Gate',
    timings: '7:00 AM – 10:00 PM',
    frequency: 'Every 20 minutes',
    cost: 'FREE',
    contact: '+91 98765 60001',
    operator: 'Lavasa City Transport',
  },
  {
    name: 'Auto Rickshaw',
    icon: '🛺',
    desc: 'Metered auto-rickshaws available throughout the city for quick point-to-point travel.',
    route: 'Within Lavasa',
    timings: '6:00 AM – 11:00 PM',
    frequency: 'On demand',
    cost: '₹20 base + ₹15/km',
    contact: '+91 98765 60010',
    operator: 'Lavasa Auto Union',
  },
  {
    name: 'E-Cycle Sharing',
    icon: '🚴',
    desc: 'Docked e-cycles available at 8 stations across Lavasa. Scan QR to unlock.',
    route: 'All Lavasa zones',
    timings: '6:00 AM – 9:00 PM',
    frequency: 'Self-service stations',
    cost: '₹10 / 30 min',
    contact: '+91 98765 43210',
    operator: 'Lavasa Eco Rides',
  },
];

const privateTransport = [
  {
    name: 'Taxi (Hatchback)',
    icon: '🚗',
    vehicles: ['Maruti Swift', 'Hyundai i20'],
    capacity: '4 passengers',
    priceLocal: '₹300 – ₹600',
    priceHalf: '₹1,200 – ₹1,800',
    priceDay: '₹2,500 – ₹3,500',
    contact: '+91 98765 70001',
    operator: 'Lavasa Cab Services',
    timings: '24 hours',
    bookingLead: '30 minutes',
  },
  {
    name: 'Taxi (SUV)',
    icon: '🚙',
    vehicles: ['Toyota Innova', 'Mahindra XUV'],
    capacity: '6–7 passengers',
    priceLocal: '₹500 – ₹900',
    priceHalf: '₹1,800 – ₹2,500',
    priceDay: '₹4,000 – ₹6,000',
    contact: '+91 98765 70001',
    operator: 'Lavasa Cab Services',
    timings: '24 hours',
    bookingLead: '1 hour',
  },
  {
    name: 'Luxury Car',
    icon: '🏎',
    vehicles: ['Toyota Camry', 'Mercedes E-Class'],
    capacity: '4 passengers',
    priceLocal: '₹1,200+',
    priceHalf: '₹3,500+',
    priceDay: '₹8,000+',
    contact: '+91 98765 70005',
    operator: 'Elite Lavasa Rides',
    timings: '8 AM – 11 PM',
    bookingLead: '3 hours',
  },
  {
    name: 'Mini Bus',
    icon: '🚌',
    vehicles: ['Tempo Traveller 12-seater', '17-seater'],
    capacity: '12–17 passengers',
    priceLocal: '₹900 – ₹1,500',
    priceHalf: '₹3,000 – ₹4,500',
    priceDay: '₹6,500 – ₹9,000',
    contact: '+91 98765 43215',
    operator: 'Lavasa Group Transport',
    timings: '24 hours',
    bookingLead: '4 hours',
  },
];

const intercityRoutes = [
  {
    destination: 'Pune',
    icon: '🏙',
    distance: '60 km',
    drivingTime: '1.5 – 2 hrs',
    taxiCost: '₹1,800 – ₹2,500',
    busCost: '₹120 – ₹200',
    busTiming: '7:00 AM, 9:00 AM, 5:00 PM',
    busOperator: 'MSRTC / Private',
    contact: '+91 98765 70001',
  },
  {
    destination: 'Mumbai',
    icon: '🌆',
    distance: '180 km',
    drivingTime: '3.5 – 4.5 hrs',
    taxiCost: '₹5,000 – ₹7,000',
    busCost: '₹350 – ₹600',
    busTiming: '6:00 AM, 8:00 PM (overnight)',
    busOperator: 'MSRTC / Private',
    contact: '+91 98765 70001',
  },
  {
    destination: 'Mahabaleshwar',
    icon: '🏔',
    distance: '90 km',
    drivingTime: '2 – 2.5 hrs',
    taxiCost: '₹2,500 – ₹3,500',
    busCost: '₹180 – ₹280',
    busTiming: '8:00 AM',
    busOperator: 'Private buses',
    contact: '+91 98765 70001',
  },
  {
    destination: 'Lonavala',
    icon: '🌿',
    distance: '55 km',
    drivingTime: '1.5 hrs',
    taxiCost: '₹1,600 – ₹2,200',
    busCost: '₹100 – ₹160',
    busTiming: '9:00 AM',
    busOperator: 'Shared taxi / Private',
    contact: '+91 98765 70001',
  },
  {
    destination: 'Shirdi',
    icon: '🛕',
    distance: '210 km',
    drivingTime: '4 – 5 hrs',
    taxiCost: '₹6,000 – ₹8,000',
    busCost: '₹400 – ₹700',
    busTiming: 'Pre-book only',
    busOperator: 'Private operators',
    contact: '+91 98765 70010',
  },
];

const helplineCards = [
  { name: 'Tourist Helpline', phone: '1800-123-456', hours: '24/7', icon: '🎯' },
  { name: 'Lavasa Cab Services', phone: '+91 98765 70001', hours: '24/7', icon: '🚗' },
  { name: 'MSRTC Bus Enquiry', phone: '020-26058080', hours: '6 AM – 10 PM', icon: '🚌' },
  { name: 'Lavasa City Transport', phone: '+91 98765 60001', hours: '7 AM – 10 PM', icon: '🚌' },
];

export default function Travel() {
  const [activeTab, setActiveTab] = useState('local');

  return (
    <>
      <div className="page-hero bg-green">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>Getting Around</div>
          <h1 className="page-hero-title">Travel Services</h1>
          <p className="page-hero-sub">Local shuttles, private cabs, and intercity routes — all your transport options in one place.</p>
        </div>
      </div>

      {/* Helplines */}
      <section className="section bg-cream" style={{ paddingBottom: '1.5rem' }}>
        <div className="container">
          <div className="section-eyebrow">Quick Contacts</div>
          <div className="rental-contacts-grid">
            {helplineCards.map(c => (
              <div key={c.name} className="rental-contact-card">
                <div className="rental-contact-icon">{c.icon}</div>
                <div className="rental-contact-info">
                  <div className="rental-contact-name">{c.name}</div>
                  <a href={`tel:${c.phone}`} className="rental-contact-phone">{c.phone}</a>
                  <div className="rental-contact-hours">⏰ {c.hours}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="section bg-white">
        <div className="container">
          <div className="travel-tabs">
            <button className={`travel-tab${activeTab === 'local' ? ' active' : ''}`} onClick={() => setActiveTab('local')}>
              🚌 Local Transport
            </button>
            <button className={`travel-tab${activeTab === 'private' ? ' active' : ''}`} onClick={() => setActiveTab('private')}>
              🚗 Private Transport
            </button>
            <button className={`travel-tab${activeTab === 'intercity' ? ' active' : ''}`} onClick={() => setActiveTab('intercity')}>
              🛣 Intercity Routes
            </button>
          </div>

          {/* LOCAL TRANSPORT */}
          {activeTab === 'local' && (
            <div>
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                <h2 className="section-title" style={{ fontSize: '1.5rem' }}>Local Transport Within Lavasa</h2>
                <p className="section-sub">Move freely around Lavasa with these intra-city options.</p>
              </div>
              <div className="travel-cards-grid">
                {localTransport.map((t) => (
                  <div key={t.name} className="travel-service-card">
                    <div className="travel-card-icon">{t.icon}</div>
                    <div className="travel-card-content">
                      <h3>{t.name}</h3>
                      <p style={{ color: 'var(--text-mid)', fontSize: '0.88rem', margin: '0.4rem 0 0.75rem' }}>{t.desc}</p>
                      <div className="travel-info-rows">
                        <div className="travel-info-row"><span>🗺 Route</span><strong>{t.route}</strong></div>
                        <div className="travel-info-row"><span>🕐 Timings</span><strong>{t.timings}</strong></div>
                        <div className="travel-info-row"><span>🔄 Frequency</span><strong>{t.frequency}</strong></div>
                        <div className="travel-info-row">
                          <span>💰 Cost</span>
                          <strong className={t.cost === 'FREE' ? 'cost-free' : ''}>{t.cost}</strong>
                        </div>
                      </div>
                      <div className="travel-card-footer">
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>{t.operator}</div>
                        <a href={`tel:${t.contact}`} className="btn-book" style={{ textDecoration: 'none' }}>📞 {t.contact}</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRIVATE TRANSPORT */}
          {activeTab === 'private' && (
            <div>
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                <h2 className="section-title" style={{ fontSize: '1.5rem' }}>Private Hire & Taxis</h2>
                <p className="section-sub">On-demand cabs for sightseeing, airport transfers, and custom tours.</p>
              </div>
              <div className="private-transport-grid">
                {privateTransport.map((p) => (
                  <div key={p.name} className="private-transport-card">
                    <div className="ptc-header">
                      <span className="ptc-icon">{p.icon}</span>
                      <div>
                        <h3>{p.name}</h3>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                          {p.vehicles.join(' / ')} · {p.capacity}
                        </div>
                      </div>
                    </div>
                    <div className="ptc-pricing">
                      <div className="ptc-price-col">
                        <div className="ptc-price-amt">{p.priceLocal}</div>
                        <div className="ptc-price-label">Local Trip</div>
                      </div>
                      <div className="ptc-price-col">
                        <div className="ptc-price-amt">{p.priceHalf}</div>
                        <div className="ptc-price-label">Half Day</div>
                      </div>
                      <div className="ptc-price-col">
                        <div className="ptc-price-amt">{p.priceDay}</div>
                        <div className="ptc-price-label">Full Day</div>
                      </div>
                    </div>
                    <div className="travel-info-rows" style={{ marginTop: '0.75rem' }}>
                      <div className="travel-info-row"><span>🕐 Available</span><strong>{p.timings}</strong></div>
                      <div className="travel-info-row"><span>⏱ Book</span><strong>{p.bookingLead} ahead</strong></div>
                    </div>
                    <div className="travel-card-footer">
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>{p.operator}</div>
                      <a href={`tel:${p.contact}`} className="btn-book" style={{ textDecoration: 'none' }}>📞 Call</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INTERCITY */}
          {activeTab === 'intercity' && (
            <div>
              <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                <h2 className="section-title" style={{ fontSize: '1.5rem' }}>Intercity Transport</h2>
                <p className="section-sub">Travel to and from major destinations near Lavasa.</p>
              </div>
              <div className="intercity-grid">
                {intercityRoutes.map((r) => (
                  <div key={r.destination} className="intercity-card">
                    <div className="intercity-header">
                      <span className="intercity-icon">{r.icon}</span>
                      <div>
                        <h3>{r.destination}</h3>
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>
                          {r.distance} · {r.drivingTime}
                        </div>
                      </div>
                    </div>
                    <div className="intercity-options">
                      <div className="intercity-option">
                        <div className="intercity-option-label">🚗 Private Cab</div>
                        <div className="intercity-option-price">{r.taxiCost}</div>
                      </div>
                      <div className="intercity-option">
                        <div className="intercity-option-label">🚌 Bus / Shared</div>
                        <div className="intercity-option-price">{r.busCost}</div>
                      </div>
                    </div>
                    <div className="travel-info-rows">
                      <div className="travel-info-row"><span>🕐 Bus Timings</span><strong>{r.busTiming}</strong></div>
                      <div className="travel-info-row"><span>🏢 Operator</span><strong>{r.busOperator}</strong></div>
                    </div>
                    <a href={`tel:${r.contact}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', textDecoration: 'none', fontSize: '0.88rem', padding: '0.625rem' }}>
                      📞 Book Cab
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
