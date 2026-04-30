// src/components/Navbar.jsx
import React from 'react';
import { FiHome, FiBookOpen, FiInfo, FiPhone } from 'react-icons/fi';

function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src="/mainlogo.png" alt="Adhikari Hotel" className="navbar-logo" />
        <h2>Adhikari Hotel</h2>
      </div>
      <div>
        <button onClick={() => scrollToSection('hero')}><FiHome /> Home</button>
        <button onClick={() => scrollToSection('menu')}><FiBookOpen /> Menu</button>
        <button onClick={() => scrollToSection('about')}><FiInfo /> About</button>
        <button onClick={() => scrollToSection('contact')}><FiPhone /> Contact</button>
      </div>
    </nav>
  );
}

export default Navbar;