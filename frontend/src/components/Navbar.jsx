import React from 'react';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h1>📊 Sales Analytics Dashboard</h1>
      </div>
      <div className="navbar-right">
        <button className="user-icon">👤</button>
      </div>
    </div>
  );
}

export default Navbar;
