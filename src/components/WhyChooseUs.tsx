import { ShieldCheck, ThumbsUp, Award, Users } from 'lucide-react';
import './WhyChooseUs.css';

export function WhyChooseUs() {
  const features = [
    {
      title: "Licensed & Insured",
      desc: "Fully certified gas fitter and plumber. All work meets BC safety codes, so you can have complete peace of mind.",
      icon: <ShieldCheck size={32} aria-hidden="true" />
    },
    {
      title: "Prices Worth Every Penny",
      desc: "Honest, upfront quotes with no hidden fees. Our customers say it best — quality work at a fair price, every time.",
      icon: <ThumbsUp size={32} aria-hidden="true" />
    },
    {
      title: "Quality Guaranteed",
      desc: "We stand behind every repair and installation. If something isn't right, we make it right.",
      icon: <Award size={32} aria-hidden="true" />
    },
    {
      title: "Trusted by the Community",
      desc: "5-star rated on Google and Facebook. Recommended by homeowners across Abbotsford for plumbing and gas work.",
      icon: <Users size={32} aria-hidden="true" />
    }
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="signature-forest-card">
          <div className="text-center" style={{marginBottom: '64px'}}>
            <h2 className="display-md" style={{marginBottom: '24px'}}>Why Choose Revive Mechanical BC?</h2>
            <p className="body-md" style={{maxWidth: '620px', margin: '0 auto', fontSize: '18px', lineHeight: '1.5', opacity: 0.9}}>
              Serving Abbotsford and the Fraser Valley with integrity, skill, and a commitment to doing the job right the first time.
            </p>
          </div>

          <div className="why-features-grid">
            {features.map((feature, idx) => (
              <div className="why-feature-card" key={idx}>
                <div className="why-feature-icon">
                  {feature.icon}
                </div>
                <h3 className="title-sm" style={{marginBottom: '12px'}}>{feature.title}</h3>
                <p className="body-md" style={{opacity: 0.8, lineHeight: '1.5'}}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
