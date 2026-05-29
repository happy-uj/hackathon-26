import React, { useState } from 'react';

const hotels = [
  {
    id: 1,
    name: 'The Waterfront Suites',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    ],
    badge: '5 Star',
    badgeColor: 'gold',
    rating: 4.9,
    reviews: 412,
    location: 'Dasve, Lavasa',
    desc: 'Premium lakeside suites with panoramic views of Warasgaon Lake, an infinity pool, and world-class dining.',
    priceDeluxe: 8500,
    priceSuite: 15000,
    checkIn: '2:00 PM',
    checkOut: '11:00 AM',
    contact: '+91 20 6600 1000',
    amenities: ['🏊 Infinity Pool', '🍽 3 Restaurants', '💆 Spa', '🏋 Gym', '🅿 Free Parking', '🛜 Free Wi-Fi'],
    phone: '+91 20 6600 1000',
    website: '#',
    peakSeason: 'Oct – Feb',
  },
  {
    id: 2,
    name: 'Lavasa Hill Retreat',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
    ],
    badge: '4 Star',
    badgeColor: 'green',
    rating: 4.6,
    reviews: 287,
    location: 'Mugaon, Lavasa',
    desc: 'Nestled in the hills, this retreat offers cozy rooms, a valley-view restaurant, and easy trail access.',
    priceDeluxe: 4500,
    priceSuite: 7500,
    checkIn: '1:00 PM',
    checkOut: '11:00 AM',
    contact: '+91 20 6600 2000',
    amenities: ['🌿 Nature Trails', '🍽 Restaurant', '🅿 Free Parking', '🛜 Free Wi-Fi', '☕ Café'],
    phone: '+91 20 6600 2000',
    website: '#',
    peakSeason: 'Oct – Feb',
  },
  {
    id: 3,
    name: 'Ekaant The Retreat',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    badge: 'Wellness',
    badgeColor: 'teal',
    rating: 4.8,
    reviews: 198,
    location: 'Dasve, Lavasa',
    desc: 'A dedicated wellness resort with Ayurvedic spa, yoga pavilions, and organic farm-to-table cuisine.',
    priceDeluxe: 6000,
    priceSuite: 12000,
    checkIn: '12:00 PM',
    checkOut: '10:00 AM',
    contact: '+91 20 6600 3000',
    amenities: ['🧘 Yoga Center', '💆 Ayurvedic Spa', '🌿 Organic Dining', '🏊 Pool', '🛜 Free Wi-Fi'],
    phone: '+91 20 6600 3000',
    website: '#',
    peakSeason: 'Year-round',
  },
  {
    id: 4,
    name: 'Lavasa Lake View Villas',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    ],
    badge: 'Luxury Villa',
    badgeColor: 'gold',
    rating: 4.7,
    reviews: 156,
    location: 'Dasve, Lavasa',
    desc: 'Private villas with personal pools, full kitchens, and butler service. Perfect for families and groups.',
    priceDeluxe: 18000,
    priceSuite: 28000,
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    contact: '+91 20 6600 4000',
    amenities: ['🏊 Private Pool', '🍳 Full Kitchen', '🧹 Butler Service', '🅿 Garage', '🛜 Free Wi-Fi'],
    phone: '+91 20 6600 4000',
    website: '#',
    peakSeason: 'Oct – Feb',
  },
  {
    id: 5,
    name: 'Promenade Inn',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    ],
    badge: '3 Star',
    badgeColor: 'green',
    rating: 4.2,
    reviews: 340,
    location: 'Dasve Promenade, Lavasa',
    desc: 'Comfortable, budget-friendly hotel right on the promenade. Great for short stays and solo travellers.',
    priceDeluxe: 2800,
    priceSuite: 4500,
    checkIn: '2:00 PM',
    checkOut: '12:00 PM',
    contact: '+91 20 6600 5000',
    amenities: ['🍽 Restaurant', '☕ Café', '🛜 Free Wi-Fi', '🅿 Parking', '📍 Promenade Access'],
    phone: '+91 20 6600 5000',
    website: '#',
    peakSeason: 'Oct – Feb',
  },
  {
    id: 6,
    name: 'The Tent City Camp',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80',
    ],
    badge: 'Glamping',
    badgeColor: 'teal',
    rating: 4.5,
    reviews: 221,
    location: 'Mugaon Hilltop, Lavasa',
    desc: 'Luxury glamping tents with beds, attached bathrooms, and breathtaking open-air valley views.',
    priceDeluxe: 3500,
    priceSuite: 5500,
    checkIn: '4:00 PM',
    checkOut: '10:00 AM',
    contact: '+91 98765 50001',
    amenities: ['⛺ Luxury Tents', '🌟 Stargazing', '🔥 Bonfire', '🍽 Meals Included', '🥾 Trek Access'],
    phone: '+91 98765 50001',
    website: '#',
    peakSeason: 'Oct – May',
  },
];

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ color: s <= Math.round(rating) ? '#c8922a' : '#e2e8f0', fontSize: '0.9rem' }}>★</span>
      ))}
      <span style={{ fontSize: '0.82rem', color: 'var(--text-mid)', marginLeft: '4px' }}>{rating} ({hotels.find ? '' : ''})</span>
    </div>
  );
}

export default function Hotels() {
  const [selected, setSelected] = useState(null);
  const [imgIdx, setImgIdx] = useState(0);

  const openModal = (hotel) => { setSelected(hotel); setImgIdx(0); };

  return (
    <>
      <div className="page-hero bg-green">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>Rest & Relax</div>
          <h1 className="page-hero-title">Hotels & Stays</h1>
          <p className="page-hero-sub">From luxury lakeside suites to cosy glamping tents — find your perfect Lavasa stay.</p>
        </div>
      </div>

      {/* Booking tips banner */}
      <section style={{ background: 'var(--gold-light)', borderBottom: '1px solid rgba(200,146,42,0.2)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#7a5500' }}>
            📅 <strong>Book early during Oct–Feb peak season</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#7a5500' }}>
            💸 <strong>Weekday rates 20–30% lower</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: '#7a5500' }}>
            📞 <strong>Call directly for best rates</strong>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="container">
          <div className="hotels-grid">
            {hotels.map((hotel) => (
              <div key={hotel.id} className="hotel-card" onClick={() => openModal(hotel)}>
                <div className="hotel-img-wrap">
                  <img src={hotel.image} alt={hotel.name} />
                  <span className={`vehicle-badge badge-${hotel.badgeColor}`} style={{ top: '1rem', left: '1rem', right: 'auto', bottom: 'auto' }}>{hotel.badge}</span>
                  <div className="hotel-rating-pill">
                    ★ {hotel.rating} <span style={{ opacity: 0.7, fontSize: '0.75rem' }}>({hotel.reviews})</span>
                  </div>
                </div>
                <div className="hotel-body">
                  <div className="hotel-location">📍 {hotel.location}</div>
                  <h3 className="hotel-name">{hotel.name}</h3>
                  <p className="hotel-desc">{hotel.desc}</p>
                  <div className="hotel-amenities">
                    {hotel.amenities.slice(0, 3).map(a => <span key={a} className="amenity-tag">{a}</span>)}
                    {hotel.amenities.length > 3 && <span className="amenity-tag">+{hotel.amenities.length - 3} more</span>}
                  </div>
                  <div className="hotel-footer">
                    <div>
                      <div className="hotel-price-label">Deluxe from</div>
                      <div className="hotel-price">₹{hotel.priceDeluxe.toLocaleString()}<span>/night</span></div>
                    </div>
                    <button className="btn-book" onClick={e => { e.stopPropagation(); openModal(hotel); }}>
                      View & Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="hotel-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>

            {/* Image Gallery */}
            <div className="hotel-modal-gallery">
              <img src={selected.images[imgIdx]} alt={selected.name} className="hotel-modal-img" />
              {selected.images.length > 1 && (
                <div className="gallery-dots">
                  {selected.images.map((_, i) => (
                    <button key={i} className={`gallery-dot${i === imgIdx ? ' active' : ''}`} onClick={() => setImgIdx(i)} />
                  ))}
                </div>
              )}
            </div>

            <div className="modal-hotel-body">
              <div className="hotel-modal-header">
                <div>
                  <div className="hotel-location">📍 {selected.location}</div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', margin: '0.25rem 0' }}>{selected.name}</h2>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className={`vehicle-badge badge-${selected.badgeColor}`}>{selected.badge}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--gold)' }}>★ {selected.rating} ({selected.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              <p style={{ color: 'var(--text-mid)', margin: '1rem 0' }}>{selected.desc}</p>

              <div className="modal-sections">
                <div className="modal-section">
                  <h4>💰 Room Rates</h4>
                  <div className="modal-price-row"><span>Deluxe Room</span><strong>₹{selected.priceDeluxe.toLocaleString()}/night</strong></div>
                  <div className="modal-price-row"><span>Suite</span><strong>₹{selected.priceSuite.toLocaleString()}/night</strong></div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>* Rates exclusive of GST and taxes</div>
                </div>
                <div className="modal-section">
                  <h4>🕐 Check-in / Check-out</h4>
                  <div className="modal-price-row"><span>Check-in</span><strong>{selected.checkIn}</strong></div>
                  <div className="modal-price-row"><span>Check-out</span><strong>{selected.checkOut}</strong></div>
                  <div className="modal-price-row"><span>Peak Season</span><strong>{selected.peakSeason}</strong></div>
                </div>
                <div className="modal-section">
                  <h4>🏨 Amenities</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {selected.amenities.map(a => <span key={a} className="amenity-tag">{a}</span>)}
                  </div>
                </div>
                <div className="modal-section">
                  <h4>📞 Reservations</h4>
                  <div className="modal-vendor">
                    <div className="vendor-name">{selected.name}</div>
                    <a href={`tel:${selected.phone}`} className="vendor-phone">{selected.phone}</a>
                  </div>
                </div>
              </div>

              <a href={`tel:${selected.phone}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '1.5rem', textDecoration: 'none' }}>
                📞 Call to Reserve
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
