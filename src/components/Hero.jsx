import ParticleCanvas from './ParticleCanvas'
import { useTyping }  from '../hooks/useTyping'
import { TECH_PILLS } from '../data'

export default function Hero() {
  const typing = useTyping()

  return (
    <section className="hero" id="hero">
      <ParticleCanvas />

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot" />
            Trusted IT Solutions Partner
          </div>

          <h1>
            We Build<br />
            <span className="gold">
              {typing}<span className="cursor">|</span>
            </span>
          </h1>

          <p className="tagline">Reliability Delivered, Fast</p>

          <p className="hero-sub">
            From powerful web platforms to intelligent AI systems and cross-platform apps —
            CodeMashUp engineers solutions that scale with your ambition.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-gold btn-lg">Start a Project →</a>
            <a href="#services" className="btn btn-outline btn-lg">Explore Services</a>
          </div>

          <div className="tech-pills">
            {TECH_PILLS.map(t => <span key={t} className="tech-pill">{t}</span>)}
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

# Result: Happy Clients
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
  )
}
