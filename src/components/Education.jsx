import { GraduationCap, Award } from 'lucide-react'
import { education, certifications } from '../data/education.js'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section id="education" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <Reveal>
          <p className="section-label">06. Education &amp; Certifications</p>
          <h2 className="section-title">Qualifications</h2>
          <div className="edu-grid">
            {education.map((e, i) => (
              <div className="edu-card" key={i}>
                <h3><GraduationCap size={18} style={{ verticalAlign: '-3px' }} /> {e.title}</h3>
                <p className="edu-sub">{e.sub}</p>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>

          {certifications.length > 0 && (
            <>
              <h3 style={{ color: 'var(--accent-2)', margin: '40px 0 0', fontSize: '1.1rem' }}>
                <Award size={18} style={{ verticalAlign: '-3px' }} /> Certifications &amp; Training
              </h3>
              <div className="cert-strip">
                {certifications.map((c, i) => (
                  <div className="cert-item" key={i}>
                    <img src={c.image} alt={c.name} loading="lazy" />
                    <span>{c.name} — {c.issuer} ({c.year})</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
