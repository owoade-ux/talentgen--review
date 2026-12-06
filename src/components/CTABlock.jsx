import { useState } from 'react';
import './CTABlock.css';

function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [f, setF] = useState({ name: '', company: '', email: '', stage: 'Pre-launch / 0–10 people', source: '' });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    try {
      const res = await fetch('https://formspree.io/f/xrejrvoq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Diagnostic call request from ${f.name}`,
          form: 'Book a 30-minute diagnostic call',
          name: f.name,
          company: f.company,
          email: f.email,
          team_stage: f.stage,
          heard_about_us: f.source || 'Not specified',
        }),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="cta-form" onSubmit={handleSubmit}>
      {submitted ? (
        <>
          <span className="eb">Received</span>
          <h3>Thank you, {f.name || 'there'}.</h3>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--fg-2)' }}>
            We'll reach out within 5 business hours on working days to lock in your diagnostic.
          </p>
        </>
      ) : (
        <>
          <h3>Book a 30-minute diagnostic call</h3>
          <label>
            Full name
            <input value={f.name} onChange={set('name')} placeholder="Your name" required />
          </label>
          <label>
            Company
            <input value={f.company} onChange={set('company')} placeholder="Your company" />
          </label>
          <label>
            Work email
            <input type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" required />
          </label>
          <label>
            Team stage
            <select value={f.stage} onChange={set('stage')}>
              <option>Pre-launch / 0–10 people</option>
              <option>Scaling / 10–50 people</option>
              <option>Mature / 50–250 people</option>
              <option>250+</option>
            </select>
          </label>
          <label>
            How did you hear about us?
            <select value={f.source} onChange={set('source')}>
              <option value="">Select…</option>
              <option>LinkedIn</option>
              <option>Referral</option>
              <option>Google search</option>
              <option>Event</option>
              <option>Other</option>
            </select>
          </label>
          <button type="submit" className="btn btn-primary" disabled={sending} style={{ width: '100%', justifyContent: 'center' }}>
            {sending ? 'Sending…' : 'Book your diagnostic call →'}
          </button>
          {error && (
            <p role="alert" style={{ margin: 0, fontSize: 14, color: '#B42318' }}>
              Something went wrong. Please try again or email info@talentgen.co.
            </p>
          )}
          <small>We respond within 5 business hours on working days.</small>
        </>
      )}
    </form>
  );
}

export default function CTABlock() {
  return (
    <section className="sec cta-section" id="cta">
      <div className="cta-block">
        <div className="cta-copy">
          <span className="eb" style={{ color: 'rgba(255,255,255,0.6)' }}>Book a 30-minute diagnostic call</span>
          <h2>
            Let&rsquo;s map your <em>next 12 months.</em>
          </h2>
          <p>
            A 30-minute diagnostic — no slides, no pitch. We listen, ask sharp
            questions, and tell you whether we&rsquo;re the right partner.
          </p>
          <div className="cta-contacts">
            <span className="btn btn-outline-light" style={{ cursor: 'default' }}>info@talentgen.co</span>
          </div>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
