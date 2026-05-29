import React, { useState } from 'react';

const vehicles = [
  {
    id: 1,
    name: 'Electric Scooter',
    icon: '🛵',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    badge: 'Most Popular',
    badgeColor: 'green',
    desc: 'Eco-friendly way to zip around Lavasa\'s promenade and hill roads.',
    priceHour: 150,
    priceDay: 800,
    deposit: 1000,
    duration: ['1 hr', '4 hrs', '8 hrs', 'Full Day'],
    availability: 'Available Now',
    seats: 2,
    fuel: 'Electric',
    contact: '+91 98765 43210',
    vendor: 'Lavasa Eco Rides',
  },
  {
    id: 2,
    name: 'Mountain Bicycle',
    icon: '🚴',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600&q=80',
    badge: 'Eco Choice',
    badgeColor: 'teal',
    desc: 'Explore forest trails and scenic routes at your own pace.',
    priceHour: 80,
    priceDay: 400,
    deposit: 500,
    duration: ['1 hr', '4 hrs', '8 hrs', 'Full Day'],
    availability: 'Available Now',
    seats: 1,
    fuel: 'Manual',
    contact: '+91 98765 43211',
    vendor: 'Lavasa Eco Rides',
  },
  {
    id: 3,
    name: 'SUV (7-Seater)',
    icon: '🚙',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80',
    badge: 'Family Pick',
    badgeColor: 'gold',
    desc: 'Spacious and comfortable for family sightseeing across all of Lavasa.',
    priceHour: 500,
    priceDay: 3000,
    deposit: 5000,
    duration: ['4 hrs', '8 hrs', 'Full Day', 'Multi-Day'],
    availability: 'Book 2 hrs ahead',
    seats: 7,
    fuel: 'Diesel',
    contact: '+91 98765 43212',
    vendor: 'Hills Drive Rentals',
  },
  {
    id: 4,
    name: 'Hatchback (4-Seater)',
    icon: '🚗',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&q=80',
    badge: 'Budget',
    badgeColor: 'green',
    desc: 'Perfect for couples or small groups exploring the city.',
    priceHour: 300,
    priceDay: 1800,
    deposit: 3000,
    duration: ['4 hrs', '8 hrs', 'Full Day'],
    availability: 'Available Now',
    seats: 4,
    fuel: 'Petrol',
    contact: '+91 98765 43212',
    vendor: 'Hills Drive Rentals',
  },
  {
    id: 5,
    name: 'Mini Bus (12-Seater)',
    icon: '🚌',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80',
    badge: 'Group',
    badgeColor: 'teal',
    desc: 'Ideal for corporate groups and large family outings across Lavasa.',
    priceHour: 900,
    priceDay: 6000,
    deposit: 8000,
    duration: ['4 hrs', '8 hrs', 'Full Day', 'Multi-Day'],
    availability: 'Pre-booking required',
    seats: 12,
    fuel: 'Diesel',
    contact: '+91 98765 43215',
    vendor: 'Lavasa Group Transport',
  },
  {
    id: 6,
    name: 'Boat (4-Seater)',
    icon: '⛵',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80',
    badge: 'Unique',
    badgeColor: 'gold',
    desc: 'Paddle or motor across Warasgaon Lake for a breathtaking perspective.',
    priceHour: 400,
    priceDay: 2000,
    deposit: 2000,
    duration: ['30 min', '1 hr', '2 hrs'],
    availability: '9 AM – 5 PM',
    seats: 4,
    fuel: 'Manual / Motor',
    contact: '+91 98765 43220',
    vendor: 'Warasgaon Lake Adventures',
  },
];

const rentalContacts = [
  { name: 'Lavasa Eco Rides', phone: '+91 98765 43210', hours: '7 AM – 8 PM', icon: '🛵' },
  { name: 'Hills Drive Rentals', phone: '+91 98765 43212', hours: '8 AM – 9 PM', icon: '🚗' },
  { name: 'Lavasa Group Transport', phone: '+91 98765 43215', hours: '6 AM – 10 PM', icon: '🚌' },
  { name: 'Warasgaon Lake Adventures', phone: '+91 98765 43220', hours: '9 AM – 5 PM', icon: '⛵' },
];

export default function Rentals() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Electric Scooter', 'Bicycle', 'Car', 'Bus', 'Boat'];
  const filtered = filter === 'All' ? vehicles : vehicles.filter(v =>
    v.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      <div className="page-hero bg-green">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>Get Around Lavasa</div>
          <h1 className="page-hero-title">Rental Services</h1>
          <p className="page-hero-sub">Bikes, cars, boats and more — explore Lavasa on your own terms.</p>
        </div>
      </div>

      {/* Contact Strip */}
      <section className="section bg-cream" style={{ paddingBottom: '1.5rem' }}>
        <div className="container">
          <div className="section-eyebrow">Rental Vendors</div>
          <div className="rental-contacts-grid">
            {rentalContacts.map((c) => (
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

      {/* Vehicle Cards */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Available Vehicles</h2>
          </div>
          <div className="filter-tabs" style={{ marginBottom: '2rem' }}>
            {['All', 'Scooter', 'Bicycle', 'SUV', 'Hatchback', 'Bus', 'Boat'].map(f => (
              <button
                key={f}
                className={`filter-tab${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f === 'All' ? 'All' : f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="vehicles-grid">
            {vehicles.filter(v => filter === 'All' || v.name.toLowerCase().includes(filter.toLowerCase())).map((v) => (
              <div key={v.id} className="vehicle-card" onClick={() => setSelected(v)}>
                <div className="vehicle-img-wrap">
                  <img src={v.image} alt={v.name} />
                  <span className={`vehicle-badge badge-${v.badgeColor}`}>{v.badge}</span>
                  <span className={`avail-pill ${v.availability === 'Available Now' ? 'avail-green' : 'avail-amber'}`}>
                    {v.availability === 'Available Now' ? '🟢' : '🟡'} {v.availability}
                  </span>
                </div>
                <div className="vehicle-body">
                  <div className="vehicle-header">
                    <span className="vehicle-icon">{v.icon}</span>
                    <h3>{v.name}</h3>
                  </div>
                  <p className="vehicle-desc">{v.desc}</p>
                  <div className="vehicle-specs">
                    <div className="spec-item"><span>👥</span>{v.seats} seats</div>
                    <div className="spec-item"><span>⛽</span>{v.fuel}</div>
                  </div>
                  <div className="vehicle-pricing">
                    <div className="price-block">
                      <div className="price-num">₹{v.priceHour}</div>
                      <div className="price-label">/ hour</div>
                    </div>
                    <div className="price-divider"></div>
                    <div className="price-block">
                      <div className="price-num">₹{v.priceDay}</div>
                      <div className="price-label">/ day</div>
                    </div>
                  </div>
                  <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}
                    onClick={(e) => { e.stopPropagation(); setSelected(v); }}>
                    View Details & Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="vehicle-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <img src={selected.image} alt={selected.name} className="modal-vehicle-img" />
            <div className="modal-vehicle-body">
              <div className="modal-vehicle-header">
                <span style={{ fontSize: '2rem' }}>{selected.icon}</span>
                <div>
                  <h2>{selected.name}</h2>
                  <span className={`vehicle-badge badge-${selected.badgeColor}`}>{selected.badge}</span>
                </div>
              </div>
              <p style={{ color: 'var(--text-mid)', marginBottom: '1.5rem' }}>{selected.desc}</p>

              <div className="modal-sections">
                <div className="modal-section">
                  <h4>💰 Pricing</h4>
                  <div className="modal-pricing-grid">
                    <div className="modal-price-row"><span>Per Hour</span><strong>₹{selected.priceHour}</strong></div>
                    <div className="modal-price-row"><span>Full Day</span><strong>₹{selected.priceDay}</strong></div>
                    <div className="modal-price-row"><span>Deposit</span><strong>₹{selected.deposit}</strong></div>
                  </div>
                </div>
                <div className="modal-section">
                  <h4>⏱ Duration Options</h4>
                  <div className="duration-pills">
                    {selected.duration.map(d => <span key={d} className="duration-pill">{d}</span>)}
                  </div>
                </div>
                <div className="modal-section">
                  <h4>📞 Contact Vendor</h4>
                  <div className="modal-vendor">
                    <div className="vendor-name">{selected.vendor}</div>
                    <a href={`tel:${selected.contact}`} className="vendor-phone">{selected.contact}</a>
                  </div>
                </div>
                <div className="modal-section">
                  <h4>ℹ️ Details</h4>
                  <div className="modal-price-row"><span>Seats</span><strong>{selected.seats}</strong></div>
                  <div className="modal-price-row"><span>Fuel Type</span><strong>{selected.fuel}</strong></div>
                  <div className="modal-price-row"><span>Availability</span><strong>{selected.availability}</strong></div>
                </div>
              </div>

              <a href={`tel:${selected.contact}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1.5rem', textDecoration: 'none' }}>
                📞 Call to Book
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
