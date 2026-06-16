import { Wrench, Flame, Droplets, Thermometer, Wind, Activity, ArrowRight } from 'lucide-react';
import './ServicesSection.css';

export function ServicesSection() {
  const services = [
    {
      title: "General Plumbing",
      desc: "From leaky faucets to full pipe replacements — we handle all residential and commercial plumbing needs with precision and care.",
      icon: <Wrench size={32} aria-hidden="true" />
    },
    {
      title: "Gas Line Services",
      desc: "Licensed gas fitting for new appliances, gas line repairs, extensions, and safety inspections. Done right, done safely.",
      icon: <Flame size={32} aria-hidden="true" />
    },
    {
      title: "Water Heaters",
      desc: "Installation, repair, and maintenance of all types of water heaters — tank and tankless — so you always have hot water.",
      icon: <Thermometer size={32} aria-hidden="true" />
    },
    {
      title: "Drain Cleaning",
      desc: "Professional unclogging and hydro-jetting for sinks, tubs, toilets, and main sewer lines using advanced equipment.",
      icon: <Droplets size={32} aria-hidden="true" />
    },
    {
      title: "Heating Systems",
      desc: "Furnace installation, repair, and tune-ups to keep your home comfortable through BC winters. Reliable and efficient.",
      icon: <Wind size={32} aria-hidden="true" />
    },
    {
      title: "Leak Detection",
      desc: "Non-invasive leak detection to find hidden water and gas leaks quickly, preventing costly structural damage.",
      icon: <Activity size={32} aria-hidden="true" />
    }
  ];

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header text-center" style={{marginBottom: '96px'}}>
          <h2 className="display-md" style={{marginBottom: '24px'}}>Our Services</h2>
          <p className="body-md text-muted" style={{maxWidth: '620px', margin: '0 auto', fontSize: '18px', lineHeight: '1.5'}}>
            Professional plumbing and gas solutions for homes and businesses throughout Abbotsford and the Fraser Valley.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => (
            <div className="feature-card-tabbed service-card" key={idx}>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="title-md service-title">{service.title}</h3>
              <p className="body-md text-muted service-desc">{service.desc}</p>
              <a href="#book" className="text-link service-link">
                Book now <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
