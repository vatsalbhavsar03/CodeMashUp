import { useState, useEffect } from 'react'
import { useReveal } from '../hooks/useReveal'
import { STATS }     from '../data'

function Counter({ target, suffix, label, visible, delay }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!visible) return
    let start
    const dur  = 2000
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

export default function Stats() {
  const [statsRef, statsVis] = useReveal()

  return (
    <section className="stats-section" ref={statsRef}>
      <div className="container">
        <div className="stats-grid">
          {STATS.map(({ value, suffix, label }, i) => (
            <Counter
              key={label}
              target={value}
              suffix={suffix}
              label={label}
              visible={statsVis}
              delay={`${i * 0.1}s`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
