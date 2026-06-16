import './HeroSection.css';

export function HeroSection() {
  return (
    <section className="hero-band" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="display-lg hero-title">
            Expert Plumbing &amp; Gas Work Done Right
          </h1>
          <p className="hero-description text-muted">
            Revive Mechanical BC delivers professional, reliable plumbing and gas services in Abbotsford and the Fraser Valley. Quality workmanship at prices worth every penny.
          </p>
          <div className="hero-actions">
            <a href="#book" className="btn btn-primary">
              Book Online
            </a>
            <a href="tel:778-891-4356" className="btn btn-secondary" aria-label="Call us now at 778-891-4356">
              Call Now
            </a>
          </div>
        </div>

        <div className="hero-video-wrapper">
          <video
            src="/hero_video.mp4"
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Professional plumbing services video"
          />
        </div>
      </div>
    </section>
  );
}
