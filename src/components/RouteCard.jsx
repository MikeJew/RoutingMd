import React from 'react';
import { Bus, Train, Star, Users } from 'lucide-react';
import './RouteCard.css';

export default function RouteCard({ route }) {
  const Icon = route.type === 'train' ? Train : Bus;
  
  return (
    <div className="glass-panel route-card">
      <div className="route-header">
        <div className="route-type">
          <Icon size={18} />
          <span>{route.type === 'train' ? 'Поезд' : route.type === 'bus' ? 'Автобус' : 'Маршрутка'}</span>
        </div>
        <div className="route-company">{route.company}</div>
      </div>

      <div className="route-body">
        <div className="time-box">
          <span className="time">{route.departure.time}</span>
          <span className="city">{route.departure.city}</span>
          <span className="station">{route.departure.station}</span>
        </div>

        <div className="route-duration">
          <span>{route.duration}</span>
          <div className="duration-line"></div>
          <span style={{ fontSize: '0.75rem' }}>Прямой</span>
        </div>

        <div className="time-box" style={{ textAlign: 'right' }}>
          <span className="time">{route.arrival.time}</span>
          <span className="city">{route.arrival.city}</span>
          <span className="station">{route.arrival.station}</span>
        </div>
      </div>

      <div className="route-footer">
        <div className="route-price">{route.price}</div>
        
        <div className="route-meta">
          <div className="meta-item">
            <Star size={16} color="#fbbf24" fill="#fbbf24" />
            <span>{route.rating}</span>
          </div>
          <div className="meta-item">
            <Users size={16} />
            <span>Осталось {route.seatsAvailable}</span>
          </div>
          <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            Купить
          </button>
        </div>
      </div>
    </div>
  );
}
