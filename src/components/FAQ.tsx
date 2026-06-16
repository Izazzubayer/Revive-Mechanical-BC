import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Do you offer emergency plumbing services?",
      a: "We do our best to accommodate urgent situations. Give us a call at (778) 891-4356 and we'll do everything we can to get to you as quickly as possible."
    },
    {
      q: "Are you licensed for gas work in BC?",
      a: "Yes. We are a licensed gas fitter in British Columbia, fully certified to perform gas line installations, repairs, and safety inspections to BC code."
    },
    {
      q: "Do you provide free estimates?",
      a: "Absolutely. We believe in transparent, upfront pricing. We'll give you a clear quote before any work begins — no hidden fees, no surprises."
    },
    {
      q: "What areas do you serve?",
      a: "We are based in Abbotsford, BC, and serve the surrounding Fraser Valley communities. Call us to confirm service to your area."
    },
    {
      q: "Can you install a new water heater?",
      a: "Yes! We install, replace, and service both tank and tankless water heaters. We'll help you choose the right unit for your home and budget."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="text-center" style={{marginBottom: '96px'}}>
          <h2 className="display-md" style={{marginBottom: '24px'}}>Frequently Asked Questions</h2>
          <p className="body-md text-muted" style={{maxWidth: '620px', margin: '0 auto', fontSize: '18px', lineHeight: '1.5'}}>
            Common questions about our plumbing and gas services in Abbotsford, BC.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFaq(index)}
                aria-expanded={activeIndex === index}
              >
                {faq.q}
                {activeIndex === index ? <Minus className="faq-icon" size={24} aria-hidden="true" /> : <Plus className="faq-icon" size={24} aria-hidden="true" />}
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner body-md text-muted">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
