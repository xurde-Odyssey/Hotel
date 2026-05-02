// src/components/Navbar.jsx
import React, { useState } from 'react';
import { FiHome, FiBookOpen, FiInfo, FiPhone, FiMenu, FiX } from 'react-icons/fi';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src="/mainlogo.png" alt="Adhikari Hotel" className="navbar-logo" />
        <div>
          <p className="navbar-eyebrow">Nepali Kitchen</p>
          <h2>Adhikari Hotel</h2>
        </div>
      </div>

      <button
        className="navbar-menu-toggle"
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {isMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
        <button onClick={() => scrollToSection('hero')}><FiHome /> Home</button>
        <button onClick={() => scrollToSection('menu')}><FiBookOpen /> Menu</button>
        <button onClick={() => scrollToSection('about')}><FiInfo /> About</button>
        <button onClick={() => scrollToSection('contact')}><FiPhone /> Contact</button>
        <a className="navbar-call-btn" href="tel:+9779761050420">
          <FiPhone /> Call Now
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
