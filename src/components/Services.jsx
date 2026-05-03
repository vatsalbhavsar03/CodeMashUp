import { useReveal }      from '../hooks/useReveal'
import { SERVICES }       from '../data'
import { SERVICE_ICONS }  from './Icons'

export default function Services() {
  const [svcRef, svcVis] = useReveal()

  return (
    <section className="section services-section" id="services" ref={svcRef}>
      <div className="container">
        <div className={`sec-header rev${svcVis ? ' vis' : ''}`}>
          <span className="sec-tag">What We Do</span>
          <h2>Core Services</h2>
          <p>End-to-end digital engineering for businesses that refuse to compromise.</p>
        </div>

        <div className="svc-grid">
          {SERVICES.map(({ iconKey, title, desc, tags, color }, i) => {
            const Icon = SERVICE_ICONS[iconKey]
            return (
              <div
                key={title}
                className={`svc-card rev${svcVis ? ' vis' : ''}`}
                style={{ '--d': `${i * 0.1}s`, '--a': color }}
              >
                <div
                  className="svc-icon-wrap"
                  style={{ background: `${color}18`, border: `1px solid ${color}30`, color }}
                >
                  <Icon size={28} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="tag-row">
                  {tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="svc-line" style={{ background: color }} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
