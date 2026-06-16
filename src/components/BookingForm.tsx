import { useState } from 'react';
import { CalendarCheck, Send, UploadCloud } from 'lucide-react';
import './BookingForm.css';

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      (e.target as HTMLFormElement).reset();
    }, 4000);
  };

  return (
    <section className="section" id="book">
      <div className="container">
        <div className="text-center" style={{marginBottom: '96px'}}>
          <h2 className="display-md" style={{marginBottom: '24px'}}>Book an Appointment</h2>
          <p className="body-md text-muted" style={{maxWidth: '620px', margin: '0 auto', fontSize: '18px', lineHeight: '1.5'}}>
            Need plumbing or gas service? Fill out the form below and we'll get back to you to confirm your appointment.
          </p>
        </div>

        <div className="booking-container">
          <div className="cream-callout-card booking-card animate-fade-in">
            {isSubmitted ? (
              <div className="text-center" style={{ padding: '48px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--colors-canvas)', color: 'var(--colors-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--colors-success-border)' }}>
                    <CalendarCheck size={40} aria-hidden="true" />
                  </div>
                </div>
                <h3 className="title-lg" style={{ marginBottom: '16px' }}>Request Received!</h3>
                <p className="body-md text-muted" style={{ fontSize: '16px' }}>
                  Thank you for choosing Revive Mechanical BC. We'll call you shortly to confirm your booking.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">First Name *</label>
                    <input type="text" id="firstName" className="form-input" required placeholder="John" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">Last Name *</label>
                    <input type="text" id="lastName" className="form-input" required placeholder="Doe" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number *</label>
                    <input type="tel" id="phone" className="form-input" required placeholder="(778) 123-4567" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input type="email" id="email" className="form-input" placeholder="john@example.com" />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">Service Needed *</label>
                    <select id="service" className="form-select" required defaultValue="">
                      <option value="" disabled>Select a service...</option>
                      <option value="plumbing">General Plumbing</option>
                      <option value="gas">Gas Line Services</option>
                      <option value="water_heater">Water Heater</option>
                      <option value="drain">Drain Cleaning</option>
                      <option value="heating">Heating System</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="date" className="form-label">Preferred Date</label>
                    <input type="date" id="date" className="form-input" />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="description" className="form-label">Describe your issue</label>
                    <textarea id="description" className="form-textarea" placeholder="Please describe what you need help with..."></textarea>
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label">Upload Image (Optional)</label>
                    <div className="file-upload-wrapper">
                      <input type="file" id="image" accept="image/*" className="form-file-input" />
                      <label htmlFor="image" className="file-upload-label">
                        <UploadCloud size={24} aria-hidden="true" />
                        <span className="body-md">Click to upload a photo of the issue</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="booking-submit-wrapper">
                  <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
                    <Send size={18} aria-hidden="true" />
                    Request Appointment
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
