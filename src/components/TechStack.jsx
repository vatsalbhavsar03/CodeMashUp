import { useReveal }   from '../hooks/useReveal'
import { STACKS }      from '../data'
import { STACK_ICONS } from './Icons'

export default function TechStack() {
  const [stackRef, stackVis] = useReveal()

  return (
    <section className="section tech-section" id="technology" ref={stackRef}>
      <div className="container">
        <div className={`sec-header rev${stackVis ? ' vis' : ''}`}>
          <span className="sec-tag">Technology</span>
          <h2>Our Tech Stack</h2>
          <p>Battle-tested tools for reliable, scalable, and maintainable products.</p>
        </div>

        <div className="stack-grid">
          {STACKS.map(({ iconKey, cat, techs }, i) => {
            const Icon = STACK_ICONS[iconKey]
            return (
              <div
                key={cat}
                className={`stack-card rev${stackVis ? ' vis' : ''}`}
                style={{ '--d': `${i * 0.15}s` }}
              >
                <div className="stack-top">
                  <span className="stack-icon"><Icon size={28} /></span>
                  <h3>{cat}</h3>
                </div>
                <div className="stack-badges">
                  {techs.map(t => (
                    <div key={t} className="stack-badge">
                      <span className="badge-dot" />{t}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
