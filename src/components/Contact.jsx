import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useReveal } from '../hooks/useReveal'
import { MailIcon, PhoneIcon, MapPinIcon } from './Icons'
import Toast from './Toast'

/* ── EmailJS Config ───────────────────────────────────────── */
const EJS_SERVICE = 'service_r0cc9bo'
const EJS_TEMPLATE_ADMIN = 'template_8v5nwiu'
const EJS_TEMPLATE_REPLY = 'template_eaon60o'
const EJS_PUBLIC = 'bSHgpgGRO_5m9KqRC'

export default function Contact() {
  const [ctaRef, ctaVis] = useReveal()
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(null)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const showToast = (type, msg) => {
    setToast({ type, msg })
    setTimeout(() => setToast(null), 5000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      showToast('error', 'Please fill in all required fields.')
      return
    }
    setSending(true)

    // Variable names match EmailJS template variables: {{name}}, {{email}}, {{message}}, {{service}}
    const templateVars = {
      name: form.name,
      email: form.email,
      message: form.message,
      service: form.service || 'Not specified',
    }

    try {
      await emailjs.send(EJS_SERVICE, EJS_TEMPLATE_ADMIN, templateVars, EJS_PUBLIC)
      await emailjs.send(EJS_SERVICE, EJS_TEMPLATE_REPLY, templateVars, EJS_PUBLIC)
      showToast('success', 'Message sent! We\'ll get back to you within 24 hours.')
      setForm({ name: '', email: '', service: '', message: '' })
    } catch (err) {
      const errMsg = err?.text || err?.message || 'Something went wrong.'
      showToast('error', errMsg)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Toast toast={toast} />

      <section className="section contact-section" id="contact" ref={ctaRef}>
        <div className="contact-glow" />
        <div className="container">
          <div className={`contact-box rev${ctaVis ? ' vis' : ''}`}>

            <div className="contact-left">
              <span className="sec-tag">Get In Touch</span>
              <h2>Ready to build<br /><span className="gold">something great?</span></h2>
              <p>Tell us about your project and we'll get back to you within 24 hours.</p>

              <div className="contact-info">
                <a href="mailto:codemashup.dev@gmail.com" className="contact-link">
                  <MailIcon /> codemashup.dev@gmail.com
                </a>
                <a href="tel:+919106479647" className="contact-link">
                  <PhoneIcon /> +91 91064 79647
                </a>
                <div><MapPinIcon /> Surat, Gujarat, India</div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="c-name">Your Name *</label>
                  <input
                    id="c-name" name="name" type="text"
                    placeholder="John Doe"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="c-email">Email Address *</label>
                  <input
                    id="c-email" name="email" type="email"
                    placeholder="john@company.com"
                    value={form.email} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-service">Service Needed</label>
                <select
                  id="c-service" name="service"
                  value={form.service} onChange={handleChange}
                >
                  <option value="">Select a service…</option>
                  <option>Web Development</option>
                  <option>Artificial Intelligence</option>
                  <option>Native Mobile App</option>
                  <option>Hybrid Mobile App</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="c-msg">Project Brief *</label>
                <textarea
                  id="c-msg" name="message" rows="4"
                  placeholder="Tell us about your project…"
                  value={form.message} onChange={handleChange} required
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold btn-lg btn-full"
                disabled={sending}
              >
                {sending ? 'Sending…' : 'Send Message →'}
              </button>
            </form>

          </div>
        </div>
      </section>
    </>
  )
}
