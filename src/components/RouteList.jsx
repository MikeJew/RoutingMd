import React from 'react';
import RouteCard from './RouteCard';
import { mockRoutes } from '../data/mockRoutes';
import './RouteList.css';

export default function RouteList() {
  return (
    <section className="route-list-section container">
      <div className="route-list-header">
        <h2>Популярные направления</h2>
        <div style={{ color: 'var(--text-secondary)' }}>
          Найдено маршрутов: {mockRoutes.length}
        </div>
      </div>
      
      <div className="routes-grid">
        {mockRoutes.map((route, index) => (
          <div 
            key={route.id} 
            className="animate-fade-in" 
            style={{ animationDelay: `${0.1 * (index + 1)}s` }}
          >
            <RouteCard route={route} />
          </div>
        ))}
      </div>
    </section>
  );
}
