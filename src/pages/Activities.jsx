import React, { useState } from 'react';

const activities = [
  {
    id: 1,
    name: 'Zip Lining',
    icon: '🧗',
    image: 'https://images.unsplash.com/photo-1527856263669-12c3a0af2aa6?w=600&q=80',
    category: 'Adventure',
    desc: 'Soar above the valley on Lavasa\'s thrilling zip line course — 3 lines totalling 800m of pure adrenaline.',
    price: 799,
    groupPrice: 599,
    duration: '45 minutes',
    timings: '8:00 AM – 5:00 PM',
    minAge: 10,
    maxWeight: '100 kg',
    contact: '+91 98765 44001',
    operator: 'Lavasa Adventures',
    bookingUrl: '#',
    highlights: ['Safety harness provided', 'Certified instructors', 'Photos included'],
  },
  {
    id: 2,
    name: 'Kayaking & Boating',
    icon: '🚣',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
    category: 'Water',
    desc: 'Paddle across the serene Warasgaon Lake and take in the stunning hill backdrop.',
    price: 400,
    groupPrice: 320,
    duration: '1 hour',
    timings: '9:00 AM – 4:30 PM',
    minAge: 7,
    maxWeight: '—',
    contact: '+91 98765 44020',
    operator: 'Warasgaon Lake Adventures',
    bookingUrl: '#',
    highlights: ['Life jackets provided', 'Group kayaks available', 'Lakeside views'],
  },
  {
    id: 3,
    name: 'Rock Climbing',
    icon: '🧱',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80',
    category: 'Adventure',
    desc: 'Scale natural rock faces with professional guidance. Beginner and advanced routes available.',
    price: 600,
    groupPrice: 480,
    duration: '2 hours',
    timings: '7:30 AM – 4:00 PM',
    minAge: 12,
    maxWeight: '100 kg',
    contact: '+91 98765 44001',
    operator: 'Lavasa Adventures',
    bookingUrl: '#',
    highlights: ['All gear provided', '3 difficulty levels', 'Certified trainers'],
  },
  {
    id: 4,
    name: 'Nature Trek (Mugaon Trail)',
    icon: '🥾',
    image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80',
    category: 'Nature',
    desc: 'Guided trek through the Mugaon forest trails — spot rare birds, Karvi flowers and waterfall viewpoints.',
    price: 350,
    groupPrice: 280,
    duration: '3 hours',
    timings: '6:00 AM – 11:00 AM',
    minAge: 6,
    maxWeight: '—',
    contact: '+91 98765 44030',
    operator: 'Lavasa Eco Trails',
    bookingUrl: '#',
    highlights: ['Expert naturalist guide', 'Binoculars provided', 'Morning slot only'],
  },
  {
    id: 5,
    name: 'Yoga & Wellness Retreat',
    icon: '🧘',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    category: 'Wellness',
    desc: 'Start your day with sunrise yoga overlooking the valley, followed by a guided meditation session.',
    price: 500,
    groupPrice: 400,
    duration: '90 minutes',
    timings: '6:30 AM – 8:00 AM, 5:30 PM – 7:00 PM',
    minAge: 5,
    maxWeight: '—',
    contact: '+91 98765 44040',
    operator: 'Ekaant Wellness',
    bookingUrl: '#',
    highlights: ['Mats & props provided', 'Lakeside setting', 'All skill levels'],
  },
  {
    id: 6,
    name: 'Rappelling',
    icon: '🏔',
    image: 'https://images.unsplash.com/photo-1529271230144-e8c648ef570d?w=600&q=80',
    category: 'Adventure',
    desc: 'Descend dramatic cliff faces with expert instructors. A must-try for thrill-seekers.',
    price: 650,
    groupPrice: 520,
    duration: '1.5 hours',
    timings: '8:00 AM – 3:00 PM',
    minAge: 14,
    maxWeight: '95 kg',
    contact: '+91 98765 44001',
    operator: 'Lavasa Adventures',
    bookingUrl: '#',
    highlights: ['All equipment provided', 'Two cliff heights', 'Group bookings welcome'],
  },
  {
    id: 7,
    name: 'Cycling Tour',
    icon: '🚴',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600&q=80',
    category: 'Nature',
    desc: 'Guided cycling tour around Lavasa\'s five towns with stops at key landmarks and viewpoints.',
    price: 450,
    groupPrice: 360,
    duration: '2.5 hours',
    timings: '7:00 AM – 10:00 AM, 3:00 PM – 5:30 PM',
    minAge: 10,
    maxWeight: '—',
    contact: '+91 98765 43210',
    operator: 'Lavasa Eco Rides',
    bookingUrl: '#',
    highlights: ['Bicycle & helmet provided', 'Guided route', 'Photography stops'],
  },
  {
    id: 8,
    name: 'Stargazing Night Camp',
    icon: '🌟',
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&q=80',
    category: 'Nature',
    desc: 'Spend an evening under Lavasa\'s clear skies with telescopes, expert astronomers, and a bonfire.',
    price: 900,
    groupPrice: 750,
    duration: '3 hours',
    timings: '7:30 PM – 10:30 PM',
    minAge: 5,
    maxWeight: '—',
    contact: '+91 98765 44030',
    operator: 'Lavasa Eco Trails',
    bookingUrl: '#',
    highlights: ['Telescopes & guides', 'Bonfire & snacks', 'Clear night guarantee or reschedule'],
  },
];

const categoryColors = {
  Adventure: 'red',
  Water: 'teal',
  Nature: 'green',
  Wellness: 'gold',
};

export default function Activities() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Adventure', 'Water', 'Nature', 'Wellness'];
  const filtered = filter === 'All' ? activities : activities.filter(a => a.category === filter);

  return (
    <>
      <div className="page-hero bg-green">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>Experiences in Lavasa</div>
          <h1 className="page-hero-title">Activities & Adventures</h1>
          <p className="page-hero-sub">From adrenaline-packed adventures to peaceful nature walks — Lavasa has it all.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          <div className="filter-tabs" style={{ marginBottom: '2rem' }}>
            {categories.map(c => (
              <button key={c} className={`filter-tab${filter === c ? ' active' : ''}`} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="activities-grid">
            {filtered.map((act) => (
              <div key={act.id} className="activity-card" onClick={() => setSelected(act)}>
                <div className="activity-img-wrap">
                  <img src={act.image} alt={act.name} />
                  <span className={`activity-badge badge-${categoryColors[act.category]}`}>{act.category}</span>
                </div>
                <div className="activity-body">
                  <div className="activity-header">
                    <span className="activity-icon">{act.icon}</span>
                    <h3>{act.name}</h3>
                  </div>
                  <p className="activity-desc">{act.desc}</p>
                  <div className="activity-meta">
                    <div className="meta-item">⏱ {act.duration}</div>
                    <div className="meta-item">🕐 {act.timings.split(',')[0]}</div>
                  </div>
                  <div className="activity-footer">
                    <div className="activity-price">
                      <span className="price-from">from</span>
                      <span className="price-main">₹{act.groupPrice}</span>
                      <span className="price-pp">/ person</span>
                    </div>
                    <button className="btn-book" onClick={e => { e.stopPropagation(); setSelected(act); }}>
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="activity-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <img src={selected.image} alt={selected.name} className="modal-activity-img" />
            <div className="modal-activity-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '2rem' }}>{selected.icon}</span>
                <div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem' }}>{selected.name}</h2>
                  <span className={`activity-badge badge-${categoryColors[selected.category]}`}>{selected.category}</span>
                </div>
              </div>
              <p style={{ color: 'var(--text-mid)', margin: '1rem 0' }}>{selected.desc}</p>

              <div className="modal-sections">
                <div className="modal-section">
                  <h4>💰 Pricing</h4>
                  <div className="modal-price-row"><span>Individual</span><strong>₹{selected.price}</strong></div>
                  <div className="modal-price-row"><span>Group Rate</span><strong>₹{selected.groupPrice} / person</strong></div>
                </div>
                <div className="modal-section">
                  <h4>🕐 Timings</h4>
                  <div style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }}>{selected.timings}</div>
                  <div className="modal-price-row" style={{ marginTop: '0.5rem' }}><span>Duration</span><strong>{selected.duration}</strong></div>
                </div>
                <div className="modal-section">
                  <h4>📋 Requirements</h4>
                  <div className="modal-price-row"><span>Min Age</span><strong>{selected.minAge} yrs</strong></div>
                  <div className="modal-price-row"><span>Max Weight</span><strong>{selected.maxWeight}</strong></div>
                </div>
                <div className="modal-section">
                  <h4>✅ Highlights</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {selected.highlights.map(h => (
                      <li key={h} style={{ padding: '4px 0', color: 'var(--text-mid)', fontSize: '0.9rem' }}>✓ {h}</li>
                    ))}
                  </ul>
                </div>
                <div className="modal-section">
                  <h4>📞 Book With</h4>
                  <div className="modal-vendor">
                    <div className="vendor-name">{selected.operator}</div>
                    <a href={`tel:${selected.contact}`} className="vendor-phone">{selected.contact}</a>
                  </div>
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
