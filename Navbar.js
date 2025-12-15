import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-circle"></div>
        </div>
        
        {/* Navigation Links */}
        <div className="navbar-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#docs" className="nav-link">Docs</a>
          <a href="#projects" className="nav-link">Projects</a>
        </div>
        
        {/* Get Started Button */}
        <button className="get-started-btn">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
