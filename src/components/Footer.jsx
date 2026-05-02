import React from 'react';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src="/mainlogo.png" alt="Adhikari Hotel logo" className="footer-logo" />
          <div>
            <h3>Adhikari Hotel</h3>
            <p>Authentic Nepali flavors with warm hospitality.</p>
          </div>
        </div>

        <div className="footer-contact">
          <p><FiMapPin /> Urlabari,Nepal</p>
          <p><FiPhone /> +977 9761050420</p>
          <p><FiMail /> adhikarihotelulb@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Adhikari Hotel. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
