import React, { useEffect, useState } from 'react';
import AttractionCard from '../components/AttractionCard';
import { getAttractions } from '../services/api';

export default function Attractions() {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAttractions = async () => {
      try {
        setLoading(true);
        const res = await getAttractions();
        setAttractions(res.data.data);
      } catch (err) {
        setError('Failed to load attractions. Please check the server is running.');
        // Fallback data for demo
        setAttractions([
          { id: 1, title: 'Dasve Waterfront', description: 'Stroll along the vibrant promenade with lakeside dining, café-lined streets, and breathtaking views.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80', rating: 4.7, badge: 'Landmark' },
          { id: 2, title: 'Temghar Viewpoint', description: 'Marvel at panoramic valley views from this dramatic vantage point above Warasgaon Lake.', image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80', rating: 4.5, badge: 'Nature' },
          { id: 3, title: 'Mugaon Forest Trails', description: 'Trek through verdant forest paths and discover the rare Karvi flower on these scenic trails.', image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80', rating: 4.6, badge: 'Adventure' },
          { id: 4, title: 'Ekaant Wellness Retreat', description: 'Rejuvenate at Lavasa\'s dedicated wellness zone nestled among the hills with spa and yoga facilities.', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', rating: 4.8, badge: 'Wellness' },
          { id: 5, title: 'Warasgaon Lake', description: 'Enjoy boating, kayaking, and serene lakeside picnics at this stunning reservoir.', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80', rating: 4.6, badge: 'Nature' },
          { id: 6, title: 'Lavasa Market Street', description: 'Browse artisan shops, local handicrafts, and indulge in Maharashtra street food.', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80', rating: 4.3, badge: 'Culture' },
          { id: 7, title: 'Adventure Sports Hub', description: 'Get your adrenaline fix with zip-lining, rappelling, and rock climbing.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80', rating: 4.5, badge: 'Adventure' },
          { id: 8, title: 'Lavasa Amphitheatre', description: 'Catch live performances and cultural festivals at this open-air venue by the lake.', image: 'https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=600&q=80', rating: 4.4, badge: 'Culture' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchAttractions();
  }, []);

  return (
    <>
      <div className="page-hero bg-green">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>Discover Lavasa</div>
          <h1 className="page-hero-title">Top Tourist Attractions</h1>
          <p className="page-hero-sub">From scenic waterfronts to adventure sports, explore what makes Lavasa unforgettable.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          {error && (
            <div className="alert alert-warning">
              ⚠️ {error} — Showing sample data below.
            </div>
          )}
          {loading ? (
            <div className="loading-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton-img" />
                  <div className="skeleton-body">
                    <div className="skeleton-line w-70" />
                    <div className="skeleton-line w-100" />
                    <div className="skeleton-line w-50" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="places-grid">
              {attractions.map((a) => (
                <AttractionCard key={a.id} attraction={a} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
