// src/components/Hero.jsx
import React from 'react';

function Hero() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <h1>Adhikari Hotel</h1>
      <p>Authentic Neplease Cuisine in the Heart of the City</p>
      <button onClick={scrollToMenu}>View Menu</button>
    </section>
  );
}

export default Hero;