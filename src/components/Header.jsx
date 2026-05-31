import React from 'react';
import { MapPin, User, Menu } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        <a href="/" className="logo">
          <MapPin className="logo-icon" size={32} />
          <span>MD<span className="gradient-text">Routes</span></span>
        </a>
        
        <nav className="nav-links">
          <a href="#" className="nav-link">Расписание</a>
          <a href="#" className="nav-link">Станции</a>
          <a href="#" className="nav-link">Перевозчики</a>
        </nav>
        
        <div className="header-actions">
          <button className="icon-btn">
            <User size={24} />
          </button>
          <button className="icon-btn menu-btn">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
