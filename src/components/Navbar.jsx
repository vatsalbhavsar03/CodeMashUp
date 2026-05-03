import { useState, useEffect } from 'react'
import { Logo } from './Icons'

const NAV_ITEMS = ['Services', 'Technology', 'Process', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu,     setMenu]     = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#" className="brand">
          <Logo size={38} />
          <span className="brand-name">Code<strong>MashUp</strong></span>
        </a>

        <ul className={`nav-links${menu ? ' open' : ''}`}>
          {NAV_ITEMS.map(n => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} onClick={() => setMenu(false)}>{n}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn-gold" onClick={() => setMenu(false)}>
          Get a Quote
        </a>

        <button
          className={`hamburger${menu ? ' active' : ''}`}
          onClick={() => setMenu(o => !o)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
