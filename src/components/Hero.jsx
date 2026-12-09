import { ArrowRight, Download, Mail } from 'lucide-react'
import { site } from '../data/site.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid-bg" aria-hidden="true"></div>
      <div className="container hero-inner">
        <div>
          <p className="subtitle">Hi, my name is</p>
          <h1>
            {site.name.split(' ')[0]} <span className="name-accent">{site.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="subtitle" style={{ marginBottom: '16px' }}>{site.title}</p>
          <p className="lead">{site.heroIntro}</p>
          <div className="btn-row">
            <a href="#projects" className="btn btn-primary">
              View My Projects <ArrowRight size={16} />
            </a>
            <a href={site.cvPath} download className="btn btn-outline">
              <Download size={16} /> Download My CV
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail size={16} /> Contact Me
            </a>
          </div>
        </div>
        <div className="profile-frame">
          {/* Replace public/images/profile/profile.jpg with your own photo */}
          <img src="images/profile/profile.jpg" alt={`${site.name} profile`} />
        </div>
      </div>
    </section>
  )
}
