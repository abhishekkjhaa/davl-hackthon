import React from 'react';
import '../styles/Sidebar.css';

function Sidebar({ currentPage, onNavigate }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Analytics</h2>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          <span className="icon">📊</span>
          <span>Dashboard</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'upload' ? 'active' : ''}`}
          onClick={() => onNavigate('upload')}
        >
          <span className="icon">📁</span>
          <span>Upload Data</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'insights' ? 'active' : ''}`}
          onClick={() => onNavigate('insights')}
        >
          <span className="icon">💡</span>
          <span>Insights</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <p>Analytics Pro v1.0</p>
      </div>
    </div>
  );
}

export default Sidebar;
