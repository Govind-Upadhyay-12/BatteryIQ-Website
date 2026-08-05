import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const REPO = 'https://github.com/Govind-Upadhyay-12/battery_ai_detector'
const REPO_LABEL = 'Govind-Upadhyay-12/battery_ai_detector'

const PRODUCT_SHOTS = [
  {
    src: '/product/fleet-overview.png',
    title: 'Fleet Overview',
    caption: 'Live fleet health, risk distribution, stress timeline, and top vehicles — one command center.',
  },
  {
    src: '/product/risk-outlook.png',
    title: 'Risk Outlook',
    caption: 'Forward-looking risk, battery health, and stress-event forecasts so maintenance stays ahead.',
  },
  {
    src: '/product/breakdown-risk.png',
    title: 'Breakdown Risk',
    caption: 'See which packs are most likely to fail, with likelihood, confidence, and clear next actions.',
  },
]

const FEATURES = [
  {
    title: 'Fleet Overview',
    body: 'Live risk summary, vehicle rankings, timelines, and alert badges — one command center for battery health across the fleet.',
  },
  {
    title: 'ML Risk Scoring',
    body: 'Daily risk scores powered by a hybrid ML pipeline with anomaly detection, so operators see trouble before it becomes downtime.',
  },
  {
    title: 'Abuse & Stress Detection',
    body: 'Flags overcharging, deep discharge, thermal stress, and aggressive driving patterns that quietly kill battery life.',
  },
  {
    title: 'State of Health (SOH)',
    body: 'Tracks degradation and remaining useful life so maintenance and replacements are planned, not guessed.',
  },
  {
    title: 'Risk Outlook',
    body: 'Time-series forecasts for risk, SOH, and stress events — built to work with the sparse real-world histories fleets actually have.',
  },
  {
    title: 'Breakdown Risk',
    body: 'Estimates probability of battery failure inside a configurable window so workshops can act before roadside failures.',
  },
  {
    title: 'Fleet Comparison',
    body: 'Benchmark vehicles and brands against fleet averages to spot underperformers and proven winners.',
  },
  {
    title: 'AI Chat Assistant',
    body: 'Ask natural-language questions over fleet data — “which vehicles are heating up?” — and get grounded answers.',
  },
]

const UNIQUENESS = [
  'Built for real telematics cadence — not lab-perfect datasets. Outlook works with the history already in your DB.',
  'Hybrid ML stack: risk scoring, anomaly detection, abuse classification, SOH, forecasting, and failure prediction in one product.',
  'Operator-first UX: business language (Risk Outlook, Breakdown Risk) instead of ML jargon.',
  'Open architecture — Flask APIs + React dashboard you can extend, white-label, or embed.',
  'Cron-ready ingestion path so nightly fleet jobs keep scores fresh without babysitting.',
]

const STEPS = [
  {
    title: 'Connect your IoT / telematics',
    body: 'Point BatteryIQ at your vehicle stream — VIN/registration lists, battery telemetry, charge cycles, temperature, voltage, and usage events via API or scheduled fetch.',
  },
  {
    title: 'We process & score automatically',
    body: 'Feature engineering, risk models, abuse detectors, and health predictors run on the data you already collect. No rip-and-replace of your existing IoT stack.',
  },
  {
    title: 'Your teams get actionable intelligence',
    body: 'Dashboards, alerts, forecasts, breakdown risk, fleet benchmarks, and an AI assistant — ready for ops, maintenance, and leadership.',
  },
]

const DELIVERABLES = [
  {
    title: 'Early warning',
    body: 'High-risk vehicles and stress events before they strand a driver or burn a pack.',
  },
  {
    title: 'Maintenance plans',
    body: 'Forward-looking SOH and risk outlook so shops schedule work on your timeline.',
  },
  {
    title: 'Fleet truth',
    body: 'Brand and vehicle comparisons grounded in the same scoring model across the fleet.',
  },
]

const DB_SUPPORT = [
  { name: 'PostgreSQL', status: 'supported' },
  { name: 'MongoDB', status: 'supported' },
  { name: 'MySQL', status: 'coming' },
  { name: 'Redis', status: 'coming' },
  { name: 'SQLite', status: 'coming' },
  { name: 'Microsoft SQL Server', status: 'coming' },
  { name: 'Oracle', status: 'coming' },
  { name: 'Cassandra', status: 'coming' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
}

function BatteryMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M10 12h10v10H10V12z" stroke="currentColor" strokeWidth="2" />
      <path d="M13 9h6v3h-6V9z" fill="currentColor" />
      <path d="M14 15v4M18 15v4" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function GitHubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.586 2 12.253c0 4.527 2.865 8.363 6.839 9.718.5.094.682-.222.682-.493 0-.243-.01-1.052-.014-1.91-2.782.618-3.369-1.21-3.369-1.21-.455-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.004.072 1.532 1.057 1.532 1.057.892 1.568 2.341 1.115 2.91.853.091-.663.35-1.115.636-1.372-2.22-.259-4.555-1.14-4.555-5.077 0-1.122.39-2.04 1.029-2.759-.103-.26-.446-1.302.098-2.714 0 0 .84-.275 2.75 1.053A9.34 9.34 0 0 1 12 6.844a9.34 9.34 0 0 1 2.504.346c1.909-1.328 2.748-1.053 2.748-1.053.546 1.412.202 2.454.1 2.714.64.719 1.028 1.637 1.028 2.759 0 3.948-2.339 4.815-4.566 5.068.359.317.679.943.679 1.902 0 1.372-.012 2.477-.012 2.814 0 .273.18.592.688.491C19.138 20.613 22 16.777 22 12.253 22 6.586 17.523 2 12 2z" />
    </svg>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const motionSafe = reduce
    ? { initial: false, animate: false }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.2 } }

  return (
    <div className="site">
      <div className="site-bg" aria-hidden="true" />

      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" style={{ color: 'var(--lime)' }}>
              <BatteryMark size={20} />
            </span>
            BatteryIQ
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#product">Product</a>
            <a href="#features">Features</a>
            <a href="#unique">Uniqueness</a>
            <a href="#databases">Databases</a>
            <a href="#enterprise">Enterprise</a>
            <a href="#opensource">Open Source</a>
          </nav>
          <div className="nav-actions">
            <a className="btn btn-ghost" href={REPO} target="_blank" rel="noreferrer">
              <GitHubIcon />
              GitHub
            </a>
            <a className="btn btn-primary" href="#enterprise">
              Plug in IoT
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-plane" aria-hidden="true">
            <div className="hero-orb hero-orb--a" />
            <div className="hero-orb hero-orb--b" />
          </div>

          <div className="wrap hero-layout">
            <motion.div
              className="hero-content"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                Open-source fleet intelligence
              </div>
              <h1 className="brand-hero">BatteryIQ</h1>
              <p className="hero-line">
                Proactive insights. Reliable fleets.
              </p>
              <p className="hero-sub">
                Identify battery risks early, reduce downtime, and keep operations running —
                powered by the real dashboard we built for EV fleets.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary" href={REPO} target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  Star on GitHub
                </a>
                <a className="btn btn-ghost" href="#product">
                  See the product
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-shots"
              initial={reduce ? false : { opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <div className="shot shot--main">
                <img
                  src="/product/fleet-overview.png"
                  alt=""
                  loading="eager"
                />
              </div>
              <div className="shot shot--float shot--float-a">
                <img src="/product/risk-outlook.png" alt="" loading="lazy" />
              </div>
              <div className="shot shot--float shot--float-b">
                <img src="/product/breakdown-risk.png" alt="" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section" id="product">
          <div className="wrap">
            <motion.div className="section-head" {...motionSafe} variants={fadeUp}>
              <div className="eyebrow">Built product</div>
              <h2>The platform, as operators use it</h2>
              <p>
                Real screens from BatteryIQ — Fleet Overview, Risk Outlook, and Breakdown
                Risk — not mock wireframes.
              </p>
            </motion.div>

            <div className="product-gallery">
              {PRODUCT_SHOTS.map((shot, i) => (
                <motion.figure
                  key={shot.title}
                  className={`product-card ${i === 0 ? 'product-card--wide' : ''}`}
                  {...motionSafe}
                  custom={i}
                  variants={fadeUp}
                >
                  <div className="product-frame">
                    <img src={shot.src} alt={`${shot.title} — BatteryIQ dashboard`} loading="lazy" />
                  </div>
                  <figcaption>
                    <strong>{shot.title}</strong>
                    <span>{shot.caption}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="wrap">
            <motion.div className="section-head" {...motionSafe} variants={fadeUp}>
              <div className="eyebrow">Product surface</div>
              <h2>Everything we built into the platform</h2>
              <p>
                A full stack for battery-aware fleet ops — from live dashboards to ML
                forecasts and conversational queries.
              </p>
            </motion.div>

            <div className="feature-rail">
              {FEATURES.map((f, i) => (
                <motion.article
                  key={f.title}
                  className="feature-row"
                  {...motionSafe}
                  custom={i}
                  variants={fadeUp}
                >
                  <div className="feature-idx">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="unique">
          <div className="wrap unique-grid">
            <motion.div className="unique-lead" {...motionSafe} variants={fadeUp}>
              <div className="eyebrow">Why it stands out</div>
              <h2>Not another generic dashboard — intelligence on top of your IoT</h2>
              <p>
                Most tools show yesterday’s charts. BatteryIQ turns telematics into
                forward-looking risk so maintenance, ops, and finance share one truth.
              </p>
              <ul className="unique-list">
                {UNIQUENESS.map((item) => (
                  <li key={item}>
                    <span className="unique-tick" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.aside
              className="unique-panel"
              {...motionSafe}
              variants={fadeUp}
              custom={2}
            >
              <div className="unique-stat">
                <strong>Hybrid ML</strong>
                <span>Risk · Anomaly · Abuse · SOH · Forecast · Failure</span>
              </div>
              <div className="unique-stat">
                <strong>Plug-in</strong>
                <span>Keep your IoT. Add BatteryIQ as the intelligence layer.</span>
              </div>
              <div className="chip-row">
                <span className="chip">Flask API</span>
                <span className="chip">React dashboard</span>
                <span className="chip">Prophet / sklearn</span>
                <span className="chip">Cron ingestion</span>
                <span className="chip">LLM chat</span>
                <span className="chip">MIT-friendly stack</span>
              </div>
            </motion.aside>
          </div>
        </section>

        <section className="section" id="databases">
          <div className="wrap">
            <motion.div className="section-head" {...motionSafe} variants={fadeUp}>
              <div className="eyebrow">Integrations</div>
              <h2>Database support</h2>
              <p>
                Connect BatteryIQ to the datastore you already run. PostgreSQL and MongoDB
                are ready today — more engines are on the way.
              </p>
            </motion.div>

            <div className="db-grid">
              {DB_SUPPORT.map((db, i) => (
                <motion.div
                  key={db.name}
                  className={`db-item ${db.status === 'supported' ? 'db-item--live' : 'db-item--soon'}`}
                  {...motionSafe}
                  custom={i}
                  variants={fadeUp}
                >
                  <span className="db-name">{db.name}</span>
                  <span className={`db-status ${db.status === 'supported' ? 'db-status--live' : ''}`}>
                    {db.status === 'supported' ? 'Supported' : 'Coming soon'}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section enterprise" id="enterprise">
          <div className="wrap">
            <motion.div className="section-head" {...motionSafe} variants={fadeUp}>
              <div className="eyebrow">For large fleets</div>
              <h2>How enterprises use BatteryIQ</h2>
              <p>
                You already stream IoT data. BatteryIQ sits beside that pipe and returns
                the decisions your teams need.
              </p>
            </motion.div>

            <div className="flow">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.title}
                  className="flow-step"
                  {...motionSafe}
                  custom={i}
                  variants={fadeUp}
                >
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </motion.div>
              ))}
            </div>

            <motion.div {...motionSafe} variants={fadeUp} custom={3}>
              <p className="eyebrow" style={{ marginTop: '2.5rem', marginBottom: '0.75rem' }}>
                What the platform gives you
              </p>
              <div className="deliverables">
                {DELIVERABLES.map((d) => (
                  <div className="deliverable" key={d.title}>
                    <h4>{d.title}</h4>
                    <p>{d.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section" id="opensource">
          <div className="wrap">
            <motion.div className="oss" {...motionSafe} variants={fadeUp}>
              <div>
                <div className="eyebrow">Open source</div>
                <h2>Clone it. Fork it. Ship it with your fleet.</h2>
                <p>
                  BatteryIQ is public on GitHub — full Flask backend, React frontend, and
                  ML services. Contribute, self-host, or adapt it to your telematics vendor.
                </p>
                <div className="hero-cta">
                  <a className="btn btn-primary" href={REPO} target="_blank" rel="noreferrer">
                    <GitHubIcon />
                    Open repository
                  </a>
                  <a
                    className="btn btn-ghost"
                    href={`${REPO}#readme`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read the docs
                  </a>
                </div>
              </div>
              <div className="oss-meta">
                <a href={REPO} target="_blank" rel="noreferrer">
                  <strong>GitHub repository</strong>
                  <span>{REPO_LABEL}</span>
                </a>
                <a href={REPO} target="_blank" rel="noreferrer">
                  <strong>Stack</strong>
                  <span>Python · Flask · React · scikit-learn · Prophet</span>
                </a>
                <a href={`${REPO}/blob/main/README.md`} target="_blank" rel="noreferrer">
                  <strong>Quick start</strong>
                  <span>Clone → configure telematics → run API + dashboard</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <div className="footer-brand">BatteryIQ</div>
            <div>AI-powered EV battery intelligence for fleets.</div>
          </div>
          <a href={REPO} target="_blank" rel="noreferrer">
            github.com/{REPO_LABEL}
          </a>
        </div>
      </footer>
    </div>
  )
}
