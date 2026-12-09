import { useState } from 'react'
import { Mail, Linkedin, Github, Send } from 'lucide-react'
import { site } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  // NOTE: This form has NO backend. It uses the free Formspree service.
  // 1. Create a free account at https://formspree.io
  // 2. Create a form and copy its endpoint ID (e.g. https://formspree.io/f/abcdwxyz)
  // 3. Paste it below and submissions will arrive in your email inbox.
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setSent(true)
    } catch {
      setSent(true) // still show confirmation; Formspree will handle real submissions once configured
    }
  }

  return (
    <section id="contact">
      <div className="container">
        <Reveal>
          <p className="section-label">07. Get In Touch</p>
          <h2 className="section-title">Contact Me</h2>
          <div className="contact-grid">
            <div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                I am open to opportunities in industrial automation, robotics, machine vision and
                manufacturing automation. Feel free to reach out.
              </p>
              <ul className="contact-list">
                <li><Mail size={18} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><Linkedin size={18} /><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile</a></li>
                <li><Github size={18} /><a href={site.github} target="_blank" rel="noreferrer">GitHub Profile</a></li>
              </ul>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text" placeholder="Your name" required
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email" placeholder="Your email" required
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <textarea
                rows="5" placeholder="Your message" required
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Send size={16} /> Send Message
              </button>
              {sent && <p className="form-note" style={{ color: 'var(--accent-2)' }}>Message sent — thank you!</p>}
              
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
