import React, { useState } from 'react';
import './ContactSection.css';
import useReveal from '../hooks/useReveal';

const ContactSection = () => {
  const ref = useReveal();
  const [form, setForm] = useState({
    region: '', industry: '', company: '', title: '',
    firstName: '', lastName: '', city: '', zip: '',
    phone: '', email: '', message: '', agree: false,
  });

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
  };

  return (
    <section className="contact-section" id="contact" ref={ref}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <span className="contact-label">GET IN TOUCH</span>
            <h2 className="contact-heading">SEND US MESSAGE</h2>
            <p className="contact-note">
              Please complete all fields marked with <strong>*</strong> so that we can get back to you as soon as possible.
            </p>
            <div className="contact-phone">
              <div className="phone-icon"><i className="fas fa-phone"></i></div>
              <div>
                <p className="phone-text">If You Have Any Questions Call Us On</p>
                <a href="tel:+919824548916" className="phone-number">+91 98 24 548916</a>
              </div>
            </div>
          </div>

          <form className="contact-form reveal from-right" onSubmit={handleSubmit}>
            <div className="form-row">
              <select name="region" value={form.region} onChange={handleChange} required>
                <option value="">Select Region/Land *</option>
                <option>Gujarat</option>
                <option>Maharashtra</option>
                <option>Delhi</option>
              </select>
              <select name="industry" value={form.industry} onChange={handleChange} required>
                <option value="">Please Select your Industry *</option>
                <option>Automotive</option>
                <option>Pharma</option>
                <option>Chemical</option>
              </select>
            </div>
            <div className="form-row">
              <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
              <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
            </div>
            <div className="form-row">
              <input name="firstName" placeholder="First Name *" required value={form.firstName} onChange={handleChange} />
              <input name="lastName" placeholder="Last Name *" required value={form.lastName} onChange={handleChange} />
            </div>
            <div className="form-row">
              <input name="city" placeholder="City *" required value={form.city} onChange={handleChange} />
              <input name="zip" placeholder="ZIP *" required value={form.zip} onChange={handleChange} />
            </div>
            <div className="form-row">
              <input name="phone" placeholder="Phone *" required value={form.phone} onChange={handleChange} />
              <input name="email" type="email" placeholder="Email *" required value={form.email} onChange={handleChange} />
            </div>
            <textarea name="message" placeholder="Message *" rows={4} required value={form.message} onChange={handleChange}></textarea>
            <label className="checkbox-row">
              <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
              <span>Commonly used in aircraft manufacturing due to their ability to form strong bonds with composite materials, metals, and plastics. They also offer resistance to extreme temperature conditions.</span>
            </label>
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
