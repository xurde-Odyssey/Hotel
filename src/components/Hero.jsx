// src/components/Hero.jsx
import React from 'react';
import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi';

function Hero() {
  const heroBackgroundStyle = {
    '--hero-bg-image': `url(${process.env.PUBLIC_URL}/background.png)`
  };

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero" style={heroBackgroundStyle}>
      <div className="hero-content">
        <span className="hero-badge">Freshly prepared Nepali comfort food</span>
        <h1>Warm plates, bold spices, and a dining room built for gathering.</h1>
        <p>
          Adhikari Hotel serves everyday Nepali favorites, family-style meals, and quick
          pickup orders from Urlabari with the warmth of a local kitchen.
        </p>

        <div className="hero-actions">
          <button onClick={scrollToMenu}>Explore Menu</button>
          <button type="button" className="hero-secondary-btn" onClick={scrollToContact}>
            Plan a Visit
          </button>
        </div>

        <div className="hero-highlights">
          <div className="hero-highlight">
            <FiClock />
            <span>Open daily for lunch and dinner</span>
          </div>
          <div className="hero-highlight">
            <FiMapPin />
            <span>Urlabari, Bargachhi</span>
          </div>
          <a className="hero-highlight hero-highlight-link" href="tel:+9779761050420">
            <FiPhone />
            <span>Call for pickup</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
