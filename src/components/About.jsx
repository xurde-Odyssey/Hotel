// src/components/About.jsx
import React from 'react';
import { FiFeather, FiCoffee, FiHeart, FiSun } from 'react-icons/fi';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-header">
          <span className="about-tag">🍽️ Our Story</span>
          <h2>From Out Heart to Your Plate</h2>
          <p className="about-subtitle">A culinary journey spanning generations</p>
        </div>

        <div className="about-grid">
          <div className="about-text-content">
            <p>
              Founded in 2015, <strong>Himalayan Flavors</strong> began with a simple dream - 
              to share the authentic tastes of Nepal with the world. What started as a small 
              family kitchen has grown into a beloved restaurant where every meal tells a story.
            </p>
            <p>
              Our recipes come straight from the hills of Kathmandu, Pokhara, and the remote 
              villages of the Himalayas. Each dish carries the warmth of Nepali hospitality 
              and the rich cultural heritage of our beautiful country.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-emoji"><FiFeather /></span>
                <div>
                  <h4>Fresh Spices</h4>
                  <p>Hand-ground masala from Himalayan regions</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-emoji"><FiCoffee /></span>
                <div>
                  <h4>Traditional Cooking</h4>
                  <p>Time-honored recipes passed down generations</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-emoji"><FiSun /></span>
                <div>
                  <h4>Fresh Ingredients</h4>
                  <p>Locally sourced, organic whenever possible</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-emoji"><FiHeart /></span>
                <div>
                  <h4>Made with Love</h4>
                  <p>Every dish prepared with passion and care</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image-content">
            <div className="about-card">
              <div className="chef-quote">
                <p className="quote-text">
                  "In Nepal, food is more than sustenance—it's a way of bringing people together."
                </p>
                <div className="chef-info">
                  <strong>Rajesh Gurung</strong>
                  <span>Executive Chef</span>
                </div>
              </div>
              <div className="stats">
                <div className="stat">
                  <span className="stat-number">8+</span>
                  <span className="stat-label">Years</span>
                </div>
                <div className="stat">
                  <span className="stat-number">15k+</span>
                  <span className="stat-label">Customers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">30+</span>
                  <span className="stat-label">Dishes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;