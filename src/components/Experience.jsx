import { experience } from '../data/experience.js'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <Reveal>
          <p className="section-label">04. Industrial Experience</p>
          <h2 className="section-title">Training &amp; Internships</h2>
          {experience.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>
              Industrial training details will be added here soon.
            </p>
          ) : (
            <div className="timeline">
              {experience.map((job, i) => (
                <div className="timeline-item" key={i}>
                  <h3>{job.company}</h3>
                  <p className="role">{job.position}</p>
                  <span className="period">{job.period}</span>
                  <ul>
                    {job.responsibilities.map((r, j) => <li key={j}>{r}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
