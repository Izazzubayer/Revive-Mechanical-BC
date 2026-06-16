import { MapPin, Phone, Clock } from 'lucide-react';
import './LocationContact.css';

export function LocationContact() {
  return (
    <section className="section" id="location">
      <div className="container">
        <div className="text-center" style={{marginBottom: '96px'}}>
          <h2 className="display-md" style={{marginBottom: '24px'}}>Find Us in Abbotsford</h2>
          <p className="body-md text-muted" style={{maxWidth: '620px', margin: '0 auto', fontSize: '18px', lineHeight: '1.5'}}>
            Based in Abbotsford, BC — serving the Fraser Valley with fast, professional plumbing and gas services.
          </p>
        </div>

        <div className="location-container">
          <div className="feature-card-tabbed contact-card animate-fade-in">
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">
                <MapPin size={24} />
              </div>
              <div className="contact-details">
                <h4 className="title-sm">Our Location</h4>
                <p className="body-md text-muted" style={{lineHeight: '1.5'}}>3505 Cariboo Ct,<br />Abbotsford, BC V2S 7H2</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">
                <Phone size={24} />
              </div>
              <div className="contact-details">
                <h4 className="title-sm">Phone Number</h4>
                <p className="body-md"><a href="tel:778-891-4356" className="text-link" style={{fontWeight: 500}}>(778) 891-4356</a></p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">
                <Clock size={24} />
              </div>
              <div className="contact-details">
                <h4 className="title-sm">Operating Hours</h4>
                <p className="body-md" style={{ color: 'var(--colors-ink)', fontWeight: 500, marginBottom: '4px' }}>Open Mon – Sat</p>
                <p className="body-md text-muted">Closes 5:00 PM daily</p>
              </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
              <a
                href="tel:778-891-4356"
                className="btn btn-primary"
                style={{ width: '100%' }}
                aria-label="Call Revive Mechanical BC at 778-891-4356"
              >
                <Phone size={18} aria-hidden="true" />
                Call Now — (778) 891-4356
              </a>
            </div>
          </div>

          <div className="map-wrapper animate-fade-in delay-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2609.123456789!2d-122.2876356!3d49.0555556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d6b4b4b4b4b4%3A0x9b4cce9680e08977!2s3505+Cariboo+Ct%2C+Abbotsford%2C+BC+V2S+7H2!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Revive Mechanical BC Location — 3505 Cariboo Ct, Abbotsford BC"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
