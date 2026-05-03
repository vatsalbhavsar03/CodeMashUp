import { Logo, LinkedInIcon, TwitterXIcon, GitHubIcon } from './Icons'
import { FOOTER_LINKS } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <a href="#" className="brand">
              <Logo size={34} />
              <span className="brand-name">Code<strong>MashUp</strong></span>
            </a>
            <p>Reliability Delivered, Fast.</p>
          </div>

          {FOOTER_LINKS.map(({ h, links }) => (
            <div key={h} className="footer-col">
              <h4>{h}</h4>
              <ul>
                {links.map(l => <li key={l}><a href="#">{l}</a></li>)}
              </ul>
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
  )
}
