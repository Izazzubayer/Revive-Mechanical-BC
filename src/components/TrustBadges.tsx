import './TrustBadges.css';

export function TrustBadges() {
  const badges = [
    { name: "Better Business Bureau A+", url: "/logos/images.png" },
    { name: "Red Seal Certified", url: "/logos/Red+Seal.webp" },
    { name: "Technical Safety BC", url: "/logos/technical safety bc.svg" },
    { name: "FortisBC Trade Ally Member", url: "/logos/6799022777cb982104053847.webp" },
    { name: "WorkSafeBC", url: "/logos/WorkSafeBC-logo-rgb.jpg" },
    { name: "Google Reviews", url: "/logos/Google_2015.webp" },
  ];

  return (
    <section className="logo-strip" aria-label="Certifications and accreditations">
      <div className="container">
        <div className="badges-container">
          {badges.map((badge, idx) => (
            <img
              key={idx}
              src={badge.url}
              alt={badge.name}
              title={badge.name}
              className="badge-item"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
