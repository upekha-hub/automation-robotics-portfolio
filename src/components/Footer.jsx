import { Linkedin, Github, Mail } from 'lucide-react'
import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer>
      <div className="socials">
        <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
        <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
        <a href={`mailto:${site.email}`} aria-label="Email"><Mail size={20} /></a>
      </div>
      <p>
        Designed &amp; built by {site.name} — Automation &amp; Robotics Engineering Portfolio
      </p>
    </footer>
  )
}
