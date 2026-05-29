import React from 'react';

export default function AttractionCard({ attraction }) {
  const { title, description, image, rating, badge } = attraction;

  return (
    <div className="place-card">
      <div className="place-card-img">
        <img
          src={image}
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80';
          }}
        />
        {badge && <div className="place-card-badge">{badge}</div>}
      </div>
      <div className="place-card-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="place-card-footer">
        <div className="rating">⭐ {Number(rating).toFixed(1)}</div>
        <a href="#" className="place-link" onClick={(e) => e.preventDefault()}>
          Directions →
        </a>
      </div>
    </div>
  );
}
