import { useState, useEffect, useRef } from 'react'
import './App.css'

/* ── Logo SVG ─────────────────────────────────────────────── */
const Logo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <defs>
      <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4db8ff" />
        <stop offset="100%" stopColor="#0a4fa8" />
      </linearGradient>
    </defs>
    <path d="M50 6L12 22v24c0 22 17 41 38 48 21-7 38-26 38-48V22Z" fill="url(#sg)" stroke="#4db8ff" strokeWidth="1.5" />
    <rect x="4" y="41" width="22" height="4" rx="2" fill="#DA9E43" opacity="0.9" />
    <rect x="2" y="49" width="26" height="4" rx="2" fill="#DA9E43" opacity="0.6" />
    <rect x="4" y="57" width="18" height="4" rx="2" fill="#DA9E43" opacity="0.35" />
    <text x="57" y="63" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="900" fontFamily="monospace">&lt;/&gt;</text>
  </svg>
)

/* ── Particle Canvas ──────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    const pts = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.45 + 0.1,
    }))
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 130) {
            ctx.strokeStyle = `rgba(218,158,67,${0.18 * (1 - d / 130)})`
            ctx.lineWidth = 0.5
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke()
          }
        }
      }
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(218,158,67,${p.a})`; ctx.fill()
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="particle-canvas" />
}

/* ── Typing Hook ──────────────────────────────────────────── */
const PHRASES = ['Web Platforms', 'Mobile Apps', 'AI Solutions', 'Digital Products']
function useTyping() {
  const [text, setText] = useState('')
  const [pi, setPi] = useState(0)
  const [ci, setCi] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const phrase = PHRASES[pi]
    const delay = del ? 45 : ci === phrase.length ? 1800 : 75
    const t = setTimeout(() => {
      if (!del) {
        if (ci < phrase.length) { setText(phrase.slice(0, ci + 1)); setCi(c => c + 1) }
        else setDel(true)
      } else {
        if (ci > 0) { setText(phrase.slice(0, ci - 1)); setCi(c => c - 1) }
        else { setDel(false); setPi(i => (i + 1) % PHRASES.length) }
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, pi, ci, del])
  return text
}

/* ── Reveal Hook ──────────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect() } }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, vis]
}

/* ── Counter Component ────────────────────────────────────── */
function Counter({ target, suffix, label, visible, delay }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!visible) return
    let start
    const dur = 2000
    const step = (ts) => {
      if (!start) start = ts
      const prog = Math.min((ts - start) / dur, 1)
      setCount(Math.floor(prog * target))
      if (prog < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [visible, target])
  return (
    <div className="stat-item" style={{ '--delay': delay }}>
      <div className="stat-num">{count}{suffix}</div>
      <div className="stat-lbl">{label}</div>
    </div>
  )
}

/* ── Data ─────────────────────────────────────────────────── */
const SERVICES = [
  { icon: '🌐', title: 'Web Development', desc: 'Responsive, scalable, and high-performance web platforms tailored for your business growth.', tags: ['.NET', 'Node.js', 'Python'], color: '#1a6fe0' },
  { icon: '🤖', title: 'Artificial Intelligence', desc: 'Smart, data-driven solutions that automate processes and elevate user experiences.', tags: ['ML', 'NLP', 'Automation'], color: '#DA9E43' },
  { icon: '📲', title: 'Native Apps', desc: 'Platform-specific applications engineered for maximum performance and hardware utilization.', tags: ['Android', 'iOS'], color: '#2ecc71' },
  { icon: '⚡', title: 'Hybrid Apps', desc: 'Versatile cross-platform mobile experiences delivered from a single, unified codebase.', tags: ['Flutter', 'React Native'], color: '#9b59b6' },
]
const STACKS = [
  { cat: 'Backend & Scripting', icon: '⚙️', techs: ['.NET', 'Node.js', 'Python'] },
  { cat: 'Native Mobile', icon: '📱', techs: ['Android', 'iOS'] },
  { cat: 'Cross-Platform', icon: '🔀', techs: ['Flutter', 'React Native'] },
]
const STATS = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 30, suffix: '+', label: 'Happy Clients' },
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 99, suffix: '%', label: 'Satisfaction Rate' },
]
const PROCESS = [
  { n: '01', title: 'Discovery', desc: 'Deep-diving into your goals, requirements, and target audience to shape the perfect solution.' },
  { n: '02', title: 'Design', desc: 'UI/UX blueprints, architecture planning, and technology stack selection.' },
  { n: '03', title: 'Build', desc: 'Agile sprints with transparent progress updates, code reviews, and continuous delivery.' },
  { n: '04', title: 'Launch', desc: 'Rigorous QA, performance testing, deployment, and dedicated post-launch monitoring.' },
]

/* ── App ──────────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const typing = useTyping()
  const [svcRef, svcVis] = useReveal()
  const [stackRef, stackVis] = useReveal()
  const [statsRef, statsVis] = useReveal()
  const [procRef, procVis] = useReveal()
  const [ctaRef, ctaVis] = useReveal()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div className="site">

      {/* NAVBAR */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="brand">
            <Logo size={38} />
            <span className="brand-name">Code<strong>MashUp</strong></span>
          </a>
          <ul className={`nav-links${menu ? ' open' : ''}`}>
            {['Services', 'Technology', 'Process', 'Contact'].map(n => (
              <li key={n}><a href={`#${n.toLowerCase()}`} onClick={() => setMenu(false)}>{n}</a></li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-gold" onClick={() => setMenu(false)}>Get a Quote</a>
          <button className={`hamburger${menu ? ' active' : ''}`} onClick={() => setMenu(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <ParticleCanvas />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge"><span className="pulse-dot" />Trusted IT Solutions Partner</div>
            <h1>We Build<br /><span className="gold">{typing}<span className="cursor">|</span></span></h1>
            <p className="tagline">Reliability Delivered, Fast</p>
            <p className="hero-sub">From powerful web platforms to intelligent AI systems and cross-platform apps — CodeMashUp engineers solutions that scale with your ambition.</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-gold btn-lg">Start a Project →</a>
              <a href="#services" className="btn btn-outline btn-lg">Explore Services</a>
            </div>
            <div className="tech-pills">
              {['.NET', 'Node.js', 'Python', 'Flutter', 'React Native', 'Android', 'iOS'].map(t => (
                <span key={t} className="tech-pill">{t}</span>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="code-window">
              <div className="win-bar">
                <span className="dot rd" /><span className="dot yl" /><span className="dot gn" />
                <span className="win-title">solution.py</span>
              </div>
              <pre className="win-body"><code>{`from codemashup import deliver

solution = deliver(
  reliability=True,
  speed="blazing",
  quality="premium",
  platform="any"
)

# Result: Happy Clients 🚀
solution.launch()`}</code></pre>
              <div className="win-footer">
                <span className="badge-green">● Running</span>
                <span>CodeMashUp v2.6</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-arrow" />
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section" id="services" ref={svcRef}>
        <div className="container">
          <div className={`sec-header rev${svcVis ? ' vis' : ''}`}>
            <span className="sec-tag">What We Do</span>
            <h2>Core Services</h2>
            <p>End-to-end digital engineering for businesses that refuse to compromise.</p>
          </div>
          <div className="svc-grid">
            {SERVICES.map(({ icon, title, desc, tags, color }, i) => (
              <div key={title} className={`svc-card rev${svcVis ? ' vis' : ''}`} style={{ '--d': `${i * 0.1}s`, '--a': color }}>
                <div className="svc-icon-wrap" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                  <span className="svc-icon">{icon}</span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="tag-row">{tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
                <div className="svc-line" style={{ background: color }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="section tech-section" id="technology" ref={stackRef}>
        <div className="container">
          <div className={`sec-header rev${stackVis ? ' vis' : ''}`}>
            <span className="sec-tag">Technology</span>
            <h2>Our Tech Stack</h2>
            <p>Battle-tested tools for reliable, scalable, and maintainable products.</p>
          </div>
          <div className="stack-grid">
            {STACKS.map(({ cat, icon, techs }, i) => (
              <div key={cat} className={`stack-card rev${stackVis ? ' vis' : ''}`} style={{ '--d': `${i * 0.15}s` }}>
                <div className="stack-top">
                  <span className="stack-icon">{icon}</span>
                  <h3>{cat}</h3>
                </div>
                <div className="stack-badges">
                  {techs.map(t => <div key={t} className="stack-badge"><span className="badge-dot" />{t}</div>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            {STATS.map(({ value, suffix, label }, i) => (
              <Counter key={label} target={value} suffix={suffix} label={label} visible={statsVis} delay={`${i * 0.1}s`} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process-section" id="process" ref={procRef}>
        <div className="container">
          <div className={`sec-header rev${procVis ? ' vis' : ''}`}>
            <span className="sec-tag">How We Work</span>
            <h2>Our Process</h2>
            <p>A clear, structured approach to delivering projects on time, every time.</p>
          </div>
          <div className="process-grid">
            {PROCESS.map(({ n, title, desc }, i) => (
              <div key={n} className={`proc-card rev${procVis ? ' vis' : ''}`} style={{ '--d': `${i * 0.12}s` }}>
                <div className="proc-num">{n}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact" ref={ctaRef}>
        <div className="contact-glow" />
        <div className="container">
          <div className={`contact-box rev${ctaVis ? ' vis' : ''}`}>
            <div className="contact-left">
              <span className="sec-tag">Get In Touch</span>
              <h2>Ready to build<br /><span className="gold">something great?</span></h2>
              <p>Tell us about your project and we'll get back to you within 24 hours.</p>
              <div className="contact-info">
                <div>📧 hello@codemashup.com</div>
                <div>📞 +91 98765 43210</div>
                <div>📍 Available Worldwide</div>
              </div>
            </div>
            <form className="contact-form" onSubmit={e => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-name">Your Name</label>
                  <input id="c-name" type="text" placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email Address</label>
                  <input id="c-email" type="email" placeholder="john@company.com" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="c-service">Service Needed</label>
                <select id="c-service">
                  <option value="">Select a service…</option>
                  <option>Web Development</option>
                  <option>Artificial Intelligence</option>
                  <option>Native Mobile App</option>
                  <option>Hybrid Mobile App</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="c-msg">Project Brief</label>
                <textarea id="c-msg" rows="4" placeholder="Tell us about your project…" />
              </div>
              <button type="submit" className="btn btn-gold btn-lg btn-full">Send Message →</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="brand">
                <Logo size={34} />
                <span className="brand-name">Code<strong>MashUp</strong></span>
              </a>
              <p>Reliability Delivered, Fast.</p>
              <div className="socials">
                <a href="#" aria-label="LinkedIn" className="social-btn">in</a>
                <a href="#" aria-label="Twitter" className="social-btn">𝕏</a>
                <a href="#" aria-label="GitHub" className="social-btn">gh</a>
              </div>
            </div>
            {[
              { h: 'Services', links: ['Web Development', 'Artificial Intelligence', 'Native Apps', 'Hybrid Apps'] },
              { h: 'Technology', links: ['.NET', 'Node.js', 'Python', 'Flutter', 'React Native'] },
              { h: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
            ].map(({ h, links }) => (
              <div key={h} className="footer-col">
                <h4>{h}</h4>
                <ul>{links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span>© 2026 CodeMashUp. All rights reserved.</span>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
