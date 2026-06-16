import { Star } from 'lucide-react';
import './Reviews.css';

export function Reviews() {
  const reviews = [
    {
      initials: "EV",
      name: "Evan Vukets",
      date: "10 months ago",
      text: "I had a great experience working with Christian! He was professional, punctual, and clearly takes pride in his work."
    },
    {
      initials: "LJ",
      name: "Leslie Jewell",
      date: "2 months ago",
      text: "We reside in a strata 4 plex. Christian the owner of Revive Mechanical BC. In 1/2022 he install 4 new hot water tanks. 3/2024 he replaced 4 fire sprinkler gauges. 8/2024 he identified which sprinkler waterline compartment belongs to which strata unit."
    },
    {
      initials: "ST",
      name: "Sara T",
      date: "3 months ago",
      text: "Christian has always been reliable and honest. He always walked us through his work, so there were never any surprises. If you need a dependable plumber, call Christian. You won’t be disappointed, and you’ll be happy with his service."
    }
  ];

  return (
    <section className="section" id="reviews">
      <div className="container">
        <div className="text-center" style={{marginBottom: '96px'}}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--colors-surface-soft)', color: 'var(--colors-ink)', padding: '8px 16px', borderRadius: 'var(--rounded-pill)', fontWeight: 500, marginBottom: '24px', border: '1px solid var(--colors-hairline)' }}>
            <Star size={16} fill="var(--colors-signature-yellow)" color="var(--colors-signature-yellow)" aria-hidden="true" />
            <span className="body-md">5.0 Average — Google &amp; Facebook</span>
          </div>
          <h2 className="display-md" style={{marginBottom: '24px'}}>What Our Customers Say</h2>
          <p className="body-md text-muted" style={{maxWidth: '620px', margin: '0 auto', fontSize: '18px', lineHeight: '1.5'}}>
            Don't take our word for it. Here's what homeowners in Abbotsford say about Revive Mechanical BC.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, idx) => (
            <div className="demo-grid-card review-card" key={idx}>
              <div className="stars" role="img" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--colors-signature-yellow)" color="var(--colors-signature-yellow)" aria-hidden="true" />
                ))}
              </div>
              <p className="title-sm review-text">"{review.text}"</p>
              <div className="reviewer">
                <div className="reviewer-avatar" aria-hidden="true">{review.initials}</div>
                <div className="reviewer-info">
                  <h4 className="label-md" style={{color: 'var(--colors-ink)'}}>{review.name}</h4>
                  <p className="caption text-muted">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
