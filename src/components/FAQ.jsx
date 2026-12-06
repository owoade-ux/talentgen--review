import './FAQ.css';

const FAQS = [
  {
    q: 'How long is a typical strategy engagement?',
    a: 'Project-based diagnostics run 3-6 weeks. Full strategy design runs 4-8 weeks. Retainer engagements are open-ended and reviewed quarterly.',
  },
  {
    q: 'Do you work with founders pre-Series A?',
    a: "Yes, strategy work is most valuable before scale forces tradeoffs.",
  },
  {
    q: 'Can you work remotely?',
    a: "We're Lagos-based and prefer at least one onsite week per engagement. Beyond that, most work happens over video and shared Notion / Slack.",
  },
  {
    q: 'What does engagement cost?',
    a: "Fees are based on scope, complexity, and timeline. Schedule a diagnostic and we'll send a tailored proposal within 48 hours.",
  },
  {
    q: 'How does your team work?',
    a: 'Our managing partner leads every engagement personally. And we are proud to have vetted expert associates from the TalentGen network.',
  },
];

export default function FAQ() {
  return (
    <section className="sec faq-section" id="faq">
      <div className="faq-inner">
        <div className="sec-head reveal">
          <span className="eb">FAQ</span>
          <h2>Questions founders <em>actually ask.</em></h2>
        </div>
        <div className="faq reveal d1">
          {FAQS.map((f) => (
            <details key={f.q} className="faq-item">
              <summary className="faq-q">
                <span>{f.q}</span>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </summary>
              <p className="faq-a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
