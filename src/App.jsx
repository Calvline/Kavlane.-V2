import { useEffect, useMemo, useState } from 'react';

const accent = '#C9A84C';

const stats = [
  { value: 127, decimals: 0, prefix: '', suffix: '+', label: 'Clients served' },
  { value: 4.2, decimals: 1, prefix: '$', suffix: 'M', label: 'Pipeline generated' },
  { value: 34, decimals: 0, prefix: '', suffix: '%', label: 'Avg reply rate' },
  { value: 3, decimals: 0, prefix: '', suffix: 'x', label: 'Avg ROI' },
];

const steps = [
  {
    num: '01',
    title: 'We identify your exact buyers.',
    body: 'Laser-targeted prospect lists built around your ICP — verified contacts, zero noise.',
  },
  {
    num: '02',
    title: 'We build the outreach system.',
    body: 'Multi-channel sequences engineered to start real conversations. Cold email is one part of a precision system — never a spray-and-pray blast.',
  },
  {
    num: '03',
    title: 'We run everything.',
    body: 'Sending, follow-ups, replies, inbox management — fully handled. You never touch a cold prospect.',
  },
  {
    num: '04',
    title: 'Meetings land. You close.',
    body: 'Qualified calls booked straight to your calendar. We keep the pipeline full while you focus on revenue.',
  },
];

const forList = [
  'B2B founders who want pipeline on autopilot',
  'Sales teams that need consistent qualified meetings',
  'Agencies ready to scale beyond referrals',
  'Businesses doing £20k–£500k / month',
];

const notList = [
  'Anyone expecting overnight results',
  'Teams not ready or able to close',
  'Companies without a clearly defined offer',
  'Businesses chasing the cheapest option',
];

const cases = [
  { tag: 'SaaS Founder', stat: '23 meetings', outcome: 'Cold outreach system built from zero in 6 weeks.' },
  { tag: 'B2B Agency', stat: '$1.8M', outcome: 'Multi-channel pipeline sourced in Q2, replacing referral reliance.' },
  { tag: 'Logistics', stat: '34% reply', outcome: 'Verified lists + inbox infrastructure across 12k contacts.' },
];

const reviews = [
  {
    quote: 'They booked us 27 qualified calls in the first month. Our closers finally have a full calendar.',
    initials: 'MR',
    name: 'Maya Reyes',
    role: 'VP Sales, Northwind',
  },
  {
    quote: 'Deliverability was our wall for two years. Kavlane rebuilt the whole system and our reply rate tripled.',
    initials: 'DK',
    name: 'Daniel Kö',
    role: 'Founder, Atlas Freight',
    featured: true,
  },
  {
    quote: 'It feels like an in-house SDR team without the overhead. Clean pipeline, real revenue.',
    initials: 'SP',
    name: 'Sara Patel',
    role: 'CRO, Veridian Health',
  },
];

const faqs = [
  {
    q: 'Will this damage my domain reputation?',
    a: 'No. We send from dedicated secondary domains with full warm-up, monitoring and volume controls — your primary domain is never touched or put at risk.',
  },
  {
    q: 'We’ve tried cold email before and it didn’t work.',
    a: 'Most cold email fails on targeting and infrastructure, not the channel itself. We rebuild both from scratch and run it as a managed system — not a one-off blast.',
  },
  {
    q: 'How long until we see results?',
    a: 'Infrastructure warms over the first 2–3 weeks; most clients see their first qualified meetings inside 30 days, with momentum compounding from there.',
  },
  {
    q: 'Do you work with our industry?',
    a: 'We work across B2B — SaaS, agencies, professional services, logistics and more. If you have a clear offer and a buyer worth reaching, we can build for it.',
  },
  {
    q: 'What makes this different from what we’ve tried?',
    a: 'We don’t hand you software and walk away. Lists, copy, sending, replies and booked meetings are fully done-for-you and owned end to end.',
  },
];

const seqNodes = [
  { icon: '✉', label: 'Cold email', when: 'Day 1' },
  { icon: 'in', label: 'LinkedIn touch', when: 'Day 2' },
  { icon: '↻', label: 'Smart follow-up', when: 'Day 4' },
  { icon: '✓', label: 'Reply detected', when: 'Live' },
];

const inboxes = [
  { name: 'Inbox cluster A', sent: '820 sent', pct: '82%' },
  { name: 'Inbox cluster B', sent: '610 sent', pct: '61%' },
  { name: 'Inbox cluster C', sent: '940 sent', pct: '94%' },
];

const feedEvents = [
  ['Meeting booked', 'Veridian Health', 'green'],
  ['Reply received', 'Atlas Freight', 'gold'],
  ['Call confirmed', 'Northwind', 'green'],
  ['New lead qualified', 'Lumen Labs', 'gold'],
  ['Demo scheduled', 'Forge Systems', 'green'],
  ['Reply received', 'Cedar & Co', 'gold'],
];

const reassure = ['No long contracts', 'Results in 30 days', 'Fully done-for-you'];

function useCountUp(target, decimals = 0, duration = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(target * ease(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value.toFixed(decimals);
}

function StatCard({ stat }) {
  const value = useCountUp(stat.value, stat.decimals);
  return (
    <div className="stat-card reveal-up">
      <div className="stat-number">
        {stat.prefix}{value}{stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

function LiveFeed() {
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(128);

  useEffect(() => {
    let index = 0;
    const addRow = () => {
      const event = feedEvents[index % feedEvents.length];
      index += 1;
      setRows((current) => [{ id: Date.now() + index, event }, ...current].slice(0, 3));
      setCount((current) => current + Math.floor(Math.random() * 2) + 1);
    };

    addRow();
    addRow();
    addRow();
    const timer = setInterval(addRow, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="live-feed" aria-label="Live pipeline activity">
      <div className="live-feed-header">
        <span>Live pipeline</span>
        <span><strong>{count}</strong> actions</span>
      </div>
      <div className="live-feed-rows">
        {rows.map(({ id, event }) => (
          <div className="feed-row" key={id}>
            <span className={`feed-dot ${event[2]}`} />
            <span className="feed-event">{event[0]}</span>
            <span className="feed-company">{event[1]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EngineVisual({ activeStep }) {
  const calDays = ['M', 'T', 'W', 'T', 'F'];
  const booked = new Set([2, 6, 9, 12, 13]);
  const calSlots = Array.from({ length: 15 }, (_, index) => booked.has(index));

  return (
    <div className="engine-card">
      <div className="engine-grid" />
      <div className="engine-glow" />
      <div className="engine-label">
        <span />
        <p>Kavlane engine</p>
      </div>

      <div className="engine-content">
        <div className={`engine-panel ${activeStep === 0 ? 'active' : ''}`}>
          <div className="funnel-stack">
            <div className="funnel-row total"><span>Total market</span><strong>12,480</strong></div>
            <div className="funnel-row match"><span>ICP match</span><strong>318</strong></div>
            <div className="funnel-row ready"><span>Verified & ready</span><strong>290</strong></div>
          </div>
          <p className="engine-caption">Noise filtered out — only buyers worth reaching.</p>
        </div>

        <div className={`engine-panel ${activeStep === 1 ? 'active' : ''}`}>
          <div className="sequence-line" />
          {seqNodes.map((node) => (
            <div className="sequence-node" key={node.label}>
              <span>{node.icon}</span>
              <div>
                <strong>{node.label}</strong>
                <em>{node.when}</em>
              </div>
            </div>
          ))}
        </div>

        <div className={`engine-panel ops-panel ${activeStep === 2 ? 'active' : ''}`}>
          {inboxes.map((inbox) => (
            <div className="inbox-bar" key={inbox.name}>
              <div>
                <span>{inbox.name}</span>
                <em>{inbox.sent}</em>
              </div>
              <div className="bar-track"><span style={{ width: inbox.pct }} /></div>
            </div>
          ))}
          <div className="reply-alert">
            <span />
            <p>Replies handled automatically</p>
            <strong>24</strong>
          </div>
        </div>

        <div className={`engine-panel calendar-panel ${activeStep === 3 ? 'active' : ''}`}>
          <div className="calendar-grid">
            {calDays.map((day, index) => <span className="cal-day" key={`${day}-${index}`}>{day}</span>)}
            {calSlots.map((slot, index) => (
              <span className={slot ? 'booked-slot' : 'open-slot'} key={index}>{slot ? 'Call' : '·'}</span>
            ))}
          </div>
          <p className="calendar-note"><span /> Booked meetings — straight to your calendar</p>
        </div>
      </div>

      <div className="engine-footer">
        <span>{steps[activeStep].num}</span>
        <p>{steps[activeStep].title}</p>
      </div>
    </div>
  );
}

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="how" className="section how-section">
      <div className="container">
        <div className="section-kicker">How it works</div>
        <div className="kicker-line" />
        <h2 className="section-title narrow">A system that runs while you <span>close</span>.</h2>

        <div className="how-grid">
          <div className="steps-list">
            {steps.map((step, index) => (
              <button
                className={`step-button ${activeStep === index ? 'active' : ''}`}
                key={step.num}
                onClick={() => setActiveStep(index)}
                type="button"
              >
                <span className="step-bar" />
                <span className="step-number">STEP {step.num}</span>
                <h3>{step.title}</h3>
                <div className="step-body"><p>{step.body}</p></div>
              </button>
            ))}
            <div className="step-cta">
              <a href="#book">Want to see this working for your business? <span>→</span></a>
            </div>
          </div>
          <div className="engine-wrap">
            <EngineVisual activeStep={activeStep} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="container faq-grid">
        <div>
          <span className="eyebrow">You might be thinking</span>
          <h2 className="section-title">We’ve heard <span>every</span> objection.</h2>
          <p className="section-copy">And we have a straight answer for each one. Still unsure? Book a call and ask us directly.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <div className={`faq-item ${open === index ? 'open' : ''}`} key={item.q}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)}>
                <span>{item.q}</span>
                <strong>{open === index ? '–' : '+'}</strong>
              </button>
              <div className="faq-answer">
                <div />
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function App() {
  const styleVars = useMemo(() => ({ '--accent': accent }), []);

  return (
    <div className="site-shell" style={styleVars}>
      <nav className="nav">
        <a className="brand" href="#top">Kavlane<span>.</span></a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#how">How It Works</a>
          <a href="#cases">Case Studies</a>
          <a href="#reviews">Testimonials</a>
        </div>
        <a className="nav-cta" href="#book">Book a call</a>
      </nav>

      <section id="top" className="hero">
        <div className="hero-left">
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-kicker"><span /> Cold outreach & sales agency</div>
            <h1>We fill your pipeline. <span>You close</span> the deals.</h1>
            <p>Predictable, high-intent meetings booked straight onto your calendar — built on outreach systems that actually land and convert.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#book">Book a strategy call <span>→</span></a>
              <a className="video-button" href="#cases"><span><i /></span> Watch the trailer</a>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="line-pattern" />
          <div className="radial-glow" />
          <div className="hero-fade" />
          <LiveFeed />
        </div>
      </section>

      <section className="section problem-section center">
        <div className="text-container">
          <div className="eyebrow">The reality</div>
          <h2 className="section-title large">Most businesses are leaving <span>real pipeline</span> on the table.</h2>
          <div className="problem-lines">
            <p>Outreach happens in bursts — then goes quiet for weeks.</p>
            <p>Hours vanish chasing leads who were never going to buy.</p>
            <p>There’s no system. Just hope, and a half-empty calendar.</p>
          </div>
          <div className="vertical-line" />
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat) => <StatCard stat={stat} key={stat.label} />)}
        </div>
      </section>

      <HowItWorks />

      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-heading-row">
            <span className="eyebrow">What we do</span>
            <span />
          </div>
          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><line x1="12" y1="1.5" x2="12" y2="4.5" /><line x1="12" y1="19.5" x2="12" y2="22.5" /><line x1="1.5" y1="12" x2="4.5" y2="12" /><line x1="19.5" y1="12" x2="22.5" y2="12" /></svg>
              </div>
              <h3>Outreach Systems</h3>
              <p>Full-stack cold outreach infrastructure — domains, inboxes, sequences and copy — engineered to scale without ever burning your reputation.</p>
            </article>
            <article className="service-card">
              <div className="service-icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 4.5h18l-7 8.2V20l-4 2v-9.3z" /></svg>
              </div>
              <h3>Pipeline Management</h3>
              <p>We manage your entire top of funnel — qualifying, nurturing and routing every reply — so your team only ever speaks to ready buyers.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section fit-section">
        <div className="container">
          <div className="fit-heading">
            <span className="eyebrow">Fit</span>
            <h2 className="section-title">We work with a <span>specific</span> type of business.</h2>
          </div>
          <div className="fit-grid">
            <article className="fit-card positive">
              <div className="fit-card-title">This is for you if…</div>
              {forList.map((item) => <p key={item}><span>✓</span>{item}</p>)}
            </article>
            <article className="fit-card negative">
              <div className="fit-card-title">It’s not for you if…</div>
              {notList.map((item) => <p key={item}><span>×</span>{item}</p>)}
            </article>
          </div>
        </div>
      </section>

      <section id="cases" className="section cases-section">
        <div className="container">
          <div className="section-heading-spread">
            <div>
              <span className="eyebrow">Results</span>
              <h2 className="section-title">Evidence, not adjectives.</h2>
            </div>
            <span>Selected — 2024–25</span>
          </div>
          <div className="case-grid">
            {cases.map((item) => (
              <a className="case-card" href="#book" key={item.tag}>
                <div className="case-visual">
                  <span>{item.tag}</span>
                  <strong>{item.stat}</strong>
                </div>
                <div className="case-body">
                  <p>{item.outcome}</p>
                  <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="section reviews-section">
        <div className="container">
          <div className="section-heading-spread">
            <div>
              <span className="eyebrow">What clients say</span>
              <h2 className="section-title">Words from full calendars.</h2>
            </div>
            <a href="#book">Read all reviews <span>→</span></a>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <article className={`review-card ${review.featured ? 'featured' : ''}`} key={review.name}>
                <div className="quote-mark">“</div>
                <p>{review.quote}</p>
                <div className="review-author">
                  <span>{review.initials}</span>
                  <div>
                    <strong>{review.name}</strong>
                    <em>{review.role}</em>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

      <section id="book" className="final-cta">
        <div className="final-glow" />
        <div className="final-content">
          <div className="eyebrow">Ready to grow</div>
          <h2>Let’s build your <span>pipeline.</span></h2>
          <p>15-minute strategy call · No obligation · We’ll tell you if we’re not the right fit.</p>
          <a className="primary-button large" href="mailto:hello@kavlane.com">Book a call <span>→</span></a>
          <div className="reassure-row">
            {reassure.map((item) => <span key={item}><strong>✓</strong>{item}</span>)}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand" href="#top">Kavlane<span>.</span></a>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#how">How It Works</a>
            <a href="#cases">Case Studies</a>
            <a href="#reviews">Testimonials</a>
          </div>
          <div className="socials">
            <a href="https://www.linkedin.com" aria-label="LinkedIn">in</a>
            <a href="https://x.com" aria-label="X">𝕏</a>
            <a href="mailto:hello@kavlane.com" aria-label="Email">@</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Kavlane. All rights reserved.</span>
          <span>Cold outreach & sales agency</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
