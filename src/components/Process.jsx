import { useReveal } from '../hooks/useReveal'
import { PROCESS }   from '../data'

export default function Process() {
  const [procRef, procVis] = useReveal()

  return (
    <section className="section process-section" id="process" ref={procRef}>
      <div className="container">
        <div className={`sec-header rev${procVis ? ' vis' : ''}`}>
          <span className="sec-tag">How We Work</span>
          <h2>Our Process</h2>
          <p>A clear, structured approach to delivering projects on time, every time.</p>
        </div>

        <div className="process-grid">
          {PROCESS.map(({ n, title, desc }, i) => (
            <div
              key={n}
              className={`proc-card rev${procVis ? ' vis' : ''}`}
              style={{ '--d': `${i * 0.12}s` }}
            >
              <div className="proc-num">{n}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
