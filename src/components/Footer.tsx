import { Wrench, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-brand">
            <a href="/" className="logo" aria-label="Revive Mechanical BC — Home">
              <Wrench className="logo-icon" size={24} aria-hidden="true" />
              <span>Revive Mechanical BC</span>
            </a>
            <p className="body-md text-muted" style={{marginTop: '16px', maxWidth: '300px', lineHeight: '1.5'}}>
              Professional plumbing and gas services in Abbotsford and the Fraser Valley. Quality work at prices worth every penny.
            </p>
          </div>

          <div className="footer-links-col">
            <h4 className="title-sm" style={{marginBottom: '16px', color: 'var(--colors-ink)'}}>Quick Links</h4>
            <div className="footer-links">
              <a href="#home" className="footer-link">Home</a>
              <a href="#services" className="footer-link">Our Services</a>
              <a href="#about" className="footer-link">About Us</a>
              <a href="#reviews" className="footer-link">Reviews</a>
              <a href="#book" className="footer-link">Book Appointment</a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4 className="title-sm" style={{marginBottom: '16px', color: 'var(--colors-ink)'}}>Services</h4>
            <div className="footer-links">
              <a href="#services" className="footer-link">General Plumbing</a>
              <a href="#services" className="footer-link">Gas Line Services</a>
              <a href="#services" className="footer-link">Water Heaters</a>
              <a href="#services" className="footer-link">Drain Cleaning</a>
              <a href="#services" className="footer-link">Heating Systems</a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4 className="title-sm" style={{marginBottom: '16px', color: 'var(--colors-ink)'}}>Contact</h4>
            <div className="footer-links">
              <a href="tel:778-891-4356" className="footer-link" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                <Phone size={16} /> (778) 891-4356
              </a>
              <a href="mailto:info@revivemechanicalbc.ca" className="footer-link" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                <Mail size={16} /> info@revivemechanicalbc.ca
              </a>
              <a href="https://maps.google.com/?q=3505+Cariboo+Ct,+Abbotsford,+BC+V2S+7H2" target="_blank" rel="noopener noreferrer" className="footer-link" style={{display: 'flex', alignItems: 'flex-start', gap: '8px'}}>
                <MapPin size={16} style={{marginTop: '2px', flexShrink: 0}} /> 3505 Cariboo Ct, Abbotsford, BC
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="body-md text-muted">&copy; {new Date().getFullYear()} Revive Mechanical BC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
