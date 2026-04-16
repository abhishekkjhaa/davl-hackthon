import React from 'react';
import '../styles/StatCard.css';

function StatCard({ title, value, description, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-icon">{icon}</span>
        <h3>{title}</h3>
      </div>
      <div className="stat-card-value">{value}</div>
      <p className="stat-card-description">{description}</p>
    </div>
  );
}

export default StatCard;
