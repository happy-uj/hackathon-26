import React, { useState, useRef } from 'react';
import { createReport } from '../services/api';
import { useToast } from '../context/ToastContext';

const CATEGORIES = [
  'Garbage / Cleanliness',
  'Road Damage',
  'Safety Hazard',
  'Water Supply',
  'Street Lighting',
  'Tourist Facility',
  'Wildlife Encounter',
  'Other',
];

const initialForm = { name: '', phone: '', category: '', location: '', description: '' };

export default function Report() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const fileRef = useRef();
  const { showToast } = useToast();

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^[+\d\s\-()]{7,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number';
    if (!form.category) errs.category = 'Please select a category';
    if (!form.location.trim()) errs.location = 'Location is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    else if (form.description.trim().length < 20) errs.description = 'Description must be at least 20 characters';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image must be under 5 MB', 'error');
      return;
    }
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast('Please fix the errors before submitting', 'error');
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (image) formData.append('image', image);

    try {
      setLoading(true);
      const res = await createReport(formData);
      setRefNumber(res.data.data.refNumber);
      showToast(`Report submitted! Ref: ${res.data.data.refNumber}`, 'success');
      setForm(initialForm);
      setImage(null);
      setImagePreview(null);
      if (fileRef.current) fileRef.current.value = '';
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit report. Please try again.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-hero bg-green-pale">
        <div className="container">
          <div className="section-eyebrow">Citizen Services</div>
          <h1 className="page-hero-title" style={{ color: 'var(--green-dark)' }}>Report an Issue</h1>
          <p className="page-hero-sub" style={{ color: 'var(--text-mid)' }}>Help us keep Lavasa safe and beautiful.</p>
        </div>
      </div>

      <section className="section bg-green-pale">
        <div className="container">
          <div className="report-wrapper">
            {/* Info Side */}
            <div className="report-info">
              <h3>How it works</h3>
              <p>Submit any issue you encounter during your visit and our team will address it promptly.</p>
              <ul className="report-steps">
                {[
                  { n: 1, title: 'Describe the issue', sub: 'Tell us what you observed and where' },
                  { n: 2, title: 'Assign a category', sub: 'Garbage, road damage, safety hazard, etc.' },
                  { n: 3, title: 'Submit & track', sub: 'Receive a reference number to follow up' },
                ].map((s) => (
                  <li key={s.n}>
                    <div className="step-num">{s.n}</div>
                    <div className="step-text">
                      <strong>{s.title}</strong>
                      <span>{s.sub}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {refNumber && (
                <div className="ref-box">
                  <div className="ref-icon">✅</div>
                  <div>
                    <strong>Report Submitted!</strong>
                    <div className="ref-number">Reference: {refNumber}</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-mid)', marginTop: 4 }}>
                      Save this number to track your report status.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Form Side */}
            <div className="report-form-card">
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.35rem', color: 'var(--green-dark)', marginBottom: '1.5rem' }}>
                Submit a Report
              </h3>
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`form-group${errors.name ? ' has-error' : ''}`}>
                    <label>Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>
                  <div className={`form-group${errors.phone ? ' has-error' : ''}`}>
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <div className="field-error">{errors.phone}</div>}
                  </div>
                </div>

                <div className={`form-group${errors.category ? ' has-error' : ''}`}>
                  <label>Issue Category *</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="">Select category…</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  {errors.category && <div className="field-error">{errors.category}</div>}
                </div>

                <div className={`form-group${errors.location ? ' has-error' : ''}`}>
                  <label>Location *</label>
                  <input
                    type="text"
                    name="location"
                    placeholder="Area, landmark, or address in Lavasa"
                    value={form.location}
                    onChange={handleChange}
                  />
                  {errors.location && <div className="field-error">{errors.location}</div>}
                </div>

                <div className={`form-group${errors.description ? ' has-error' : ''}`}>
                  <label>Description *</label>
                  <textarea
                    name="description"
                    placeholder="Describe the issue in detail…"
                    value={form.description}
                    onChange={handleChange}
                  />
                  {errors.description && <div className="field-error">{errors.description}</div>}
                </div>

                <div className="form-group">
                  <label>Attach Image (optional)</label>
                  <div className="file-upload-area" onClick={() => fileRef.current?.click()}>
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="image-preview" />
                    ) : (
                      <>
                        <div className="upload-icon">📷</div>
                        <div className="upload-text">Click to upload an image</div>
                        <div className="upload-hint">JPG, PNG, GIF up to 5 MB</div>
                      </>
                    )}
                  </div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImage}
                  />
                  {image && (
                    <button
                      type="button"
                      className="remove-img-btn"
                      onClick={() => { setImage(null); setImagePreview(null); fileRef.current.value = ''; }}
                    >
                      ✕ Remove image
                    </button>
                  )}
                </div>

                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? <span className="btn-spinner">⟳ Submitting…</span> : 'Submit Report →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
