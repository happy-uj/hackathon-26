import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    // Simulate sending (no backend contact endpoint)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    showToast('Message sent! We\'ll get back to you within 4 hours.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <div className="page-hero bg-green">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#7dd4b0' }}>We're Here to Help</div>
          <h1 className="page-hero-title">Get in Touch</h1>
          <p className="page-hero-sub">Our tourist assistance team is available around the clock.</p>
        </div>
      </div>

      <section className="section bg-cream">
        <div className="container">
          <div className="contact-grid contact-grid-top">
            <div className="contact-card">
              <span className="contact-card-icon">📞</span>
              <h4>Helpline</h4>
              <p>Toll-free 24/7 assistance</p>
              <a href="tel:1800123456">1800-123-456</a>
            </div>
            <div className="contact-card">
              <span className="contact-card-icon">📧</span>
              <h4>Email Support</h4>
              <p>Response within 4 hours</p>
              <a href="mailto:tourism@lavasa.com">tourism@lavasa.com</a>
            </div>
            <div className="contact-card">
              <span className="contact-card-icon">📍</span>
              <h4>Welcome Centre</h4>
              <p>Dasve Town Square, Lavasa</p>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer">Get Directions →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="contact-form-wrapper">
            <div className="contact-form-info">
              <div className="section-eyebrow">Send a Message</div>
              <h2 className="section-title">We'd Love to Hear From You</h2>
              <p style={{ color: 'var(--text-mid)', marginTop: '1rem', lineHeight: 1.7 }}>
                Whether you have a question about visiting Lavasa, need assistance with an issue, or simply want to share feedback, our team is ready to help.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <div className="contact-fact">🕐 Open Hours: 8 AM – 10 PM daily</div>
                <div className="contact-fact">📞 Emergency: 24/7 availability</div>
                <div className="contact-fact">⚡ Average response: &lt; 4 hours</div>
              </div>
            </div>
            <div className="report-form-card">
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`form-group${errors.name ? ' has-error' : ''}`}>
                    <label>Your Name *</label>
                    <input type="text" name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>
                  <div className={`form-group${errors.email ? ' has-error' : ''}`}>
                    <label>Email *</label>
                    <input type="email" name="email" placeholder="you@email.com" value={form.email} onChange={handleChange} />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>
                </div>
                <div className={`form-group${errors.subject ? ' has-error' : ''}`}>
                  <label>Subject *</label>
                  <input type="text" name="subject" placeholder="How can we help?" value={form.subject} onChange={handleChange} />
                  {errors.subject && <div className="field-error">{errors.subject}</div>}
                </div>
                <div className={`form-group${errors.message ? ' has-error' : ''}`}>
                  <label>Message *</label>
                  <textarea name="message" placeholder="Your message…" value={form.message} onChange={handleChange} />
                  {errors.message && <div className="field-error">{errors.message}</div>}
                </div>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? '⟳ Sending…' : 'Send Message →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
