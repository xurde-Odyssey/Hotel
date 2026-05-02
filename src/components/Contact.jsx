// src/components/Contact.jsx
import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiClock, FiMail } from 'react-icons/fi';
import { submitToFormSubmit } from '../utils/formsubmit';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      setSubmitError('');

      await submitToFormSubmit(
        {
          form_type: 'Dining Preparation Request',
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          arrival_date: formData.date,
          arrival_time: formData.time,
          guests: formData.guests,
          preparation_notes: formData.message.trim() || 'No notes provided',
          _replyto: formData.email.trim()
        },
        'New Dining Preparation Request'
      );

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        message: ''
      });
    } catch (error) {
      setSubmitError('We could not send your request right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <span className="contact-tag">🍽️ Plan Your Meal Ahead</span>
          <h2>Dining Preparation Request</h2>
          <p>Order early and your food will be ready when you arrive</p>
        </div>

        <div className="contact-grid">
          {/* Contact Form */}
          {submitted && (
            <div className="success-message success-message-popup" role="status" aria-live="polite">
              <div className="success-message-icon">✅</div>
              <div className="success-message-content">
                <strong>Request sent successfully</strong>
                <p>Thank you! We got your dining preparation request and will call to confirm the timing.</p>
              </div>
            </div>
          )}

          <div className="contact-form-wrapper">
            {submitError && <div className="modal-error">{submitError}</div>}
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Unish Niroula"
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="unishniroula@gmail.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+977 98XXXXXXXX"
                  />
                </div>
                <div className="form-group">
                  <label>Number of Guests *</label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                  >
                    <option value="1">1 person</option>
                    <option value="2">2 people</option>
                    <option value="3">3 people</option>
                    <option value="4">4 people</option>
                    <option value="5">5 people</option>
                    <option value="6">6+ people</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Arrival Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Arrival Time *</label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your arrival time</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Preparation Notes (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tell us what you'd like prepared in advance."
                />
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending Request...' : 'Send Preparation Request →'}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info-wrapper">
            <div className="info-card">
              <h3><FiMapPin /> Location</h3>
              <p>Urlabari , Bargachhi </p>
              <p>Koshi, Nepal</p>
            </div>

            <div className="info-card">
              <h3><FiPhone /> Contact</h3>
              <p>+977 9761050420</p>
              <p><FiMail /> adhikarihotelulb@gmail.com</p>
            </div>

            <div className="info-card">
              <h3><FiClock /> Opening Hours</h3>
              <div className="hours">
                <div className="hour-row">
                  <span>Monday - Friday:</span>
                  <span>11:00 AM - 10:00 PM</span>
                </div>
                <div className="hour-row">
                  <span>Saturday - Sunday:</span>
                  <span>10:00 AM - 11:00 PM</span>
                </div>
              </div>
            </div>

            <div className="info-card">
              <h3>✨ Private Events</h3>
              <p>Looking to host a special event?</p>
              <button className="event-btn">Contact Events Team →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
