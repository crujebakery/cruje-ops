import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/logo.png" alt="Cruje Bakery Logo" className="logo-img" />
      </div>
      <div className="navbar-title">
        <span className="brand-name">Cruje Bakery</span>
      </div>
      <div className="navbar-links">
        <a href="/dashboard">Dashboard</a>
        <a href="/orders">Orders</a>
        <a href="/inventory">Inventory</a>
        <a href="/staff">Staff</a>
      </div>
    </nav>
  );
}

export default Navbar;