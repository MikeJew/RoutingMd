import React from 'react';
import { MapPin, Navigation, Calendar, Search } from 'lucide-react';
import './SearchHero.css';

export default function SearchHero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="container hero-content">
        <h1 className="animate-fade-in">
          Путешествуй по <span className="gradient-text">Молдове</span> с комфортом
        </h1>
        <p className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Найдите билеты на автобусы и поезда по лучшим ценам. Удобное расписание и быстрый поиск.
        </p>

        <div className="glass-panel search-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="input-group">
            <label>Откуда</label>
            <div className="input-wrapper">
              <MapPin className="input-icon" size={20} />
              <input type="text" className="search-input" placeholder="Кишинев" />
            </div>
          </div>
          
          <div className="input-group">
            <label>Куда</label>
            <div className="input-wrapper">
              <Navigation className="input-icon" size={20} />
              <input type="text" className="search-input" placeholder="Бельцы" />
            </div>
          </div>
          
          <div className="input-group">
            <label>Дата</label>
            <div className="input-wrapper">
              <Calendar className="input-icon" size={20} />
              <input type="date" className="search-input" />
            </div>
          </div>

          <button className="btn-primary search-btn">
            <Search size={20} />
            Найти
          </button>
        </div>
      </div>
    </section>
  );
}
