// src/components/Contact.jsx
import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    guests: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Reservation:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', date: '', guests: '' });
  };

  return (
    <section id="contact" className="contact">
      <h2>Reserve Your Table</h2>
      {submitted && <p>✅ Reservation requested! We'll call you.</p>}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Name" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required
        />
        <input 
          type="date" 
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          required
        />
        <input 
          type="number" 
          placeholder="Guests" 
          value={formData.guests}
          onChange={(e) => setFormData({...formData, guests: e.target.value})}
          required
        />
        <button type="submit">Book Now</button>
      </form>
      <div className="info">
        <p>📍 123 Gourmet Street, Foodville</p>
        <p>📞 (555) 123-4567</p>
      </div>
    </section>
  );
}

export default Contact;