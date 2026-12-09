import { Factory, Bot, ScanEye, DraftingCompass } from 'lucide-react'
import { skillCategories } from '../data/skills.js'
import Reveal from './Reveal.jsx'

const icons = { Factory, Bot, ScanEye, DraftingCompass }

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'var(--bg-alt)' }}>
      <div className="container">
        <Reveal>
          <p className="section-label">02. Technical Skills</p>
          <h2 className="section-title">What I Work With</h2>
          <div className="skills-grid">
            {skillCategories.map((cat) => {
              const Icon = icons[cat.icon] || Factory
              return (
                <div key={cat.title} className="skill-card">
                  <h3><Icon size={20} /> {cat.title}</h3>
                  <div className="skill-tags">
                    {cat.skills.map((s) => <span key={s} className="tag">{s}</span>)}
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
