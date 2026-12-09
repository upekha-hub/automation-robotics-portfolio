import { useState } from 'react'
import { FolderOpen, X, FileText } from 'lucide-react'
import { projects } from '../data/projects.js'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'

function ProjectModal({ project, onClose }) {
  const [lbIndex, setLbIndex] = useState(null)
  const images = project.images || []
  const videos = project.videos || []
  const docs = project.documents || []

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close project details">
          <X size={24} />
        </button>
        <h2>Project {project.num} — {project.title}</h2>
        <p className="modal-sub">{project.tech.join('  ·  ')}</p>

        <div className="modal-section">
          <h4>Problem Statement</h4>
          <p>{project.problem}</p>
        </div>
        <div className="modal-section">
          <h4>Objectives</h4>
          <ul>{project.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        </div>
        <div className="modal-section">
          <h4>My Contribution</h4>
          <p>{project.contribution}</p>
        </div>
        <div className="modal-section">
          <h4>Implementation Process</h4>
          <ul>{project.process.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
        <div className="modal-section">
          <h4>Results</h4>
          <p>{project.results}</p>
        </div>

        {images.length > 0 && (
          <div className="modal-section">
            <h4>Images (click to enlarge)</h4>
            <div className="media-grid">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img.src}
                  alt={img.caption || project.title}
                  title={img.caption}
                  onClick={() => setLbIndex(i)}
                />
              ))}
            </div>
          </div>
        )}

        {videos.map((v, i) => (
          <div className="modal-section video-block" key={i}>
            <h4>{v.caption || 'Video'}</h4>
            <video controls preload="metadata" src={v.src} />
          </div>
        ))}

        {docs.length > 0 && (
          <div className="modal-section">
            <h4>Documentation</h4>
            {docs.map((d, i) => (
              <a key={i} className="doc-link" href={d.src} target="_blank" rel="noreferrer">
                <FileText size={16} /> {d.label}
              </a>
            ))}
          </div>
        )}
      </div>

      {lbIndex !== null && (
        <Lightbox
          images={images}
          index={lbIndex}
          onClose={() => setLbIndex(null)}
          onNavigate={(i) => setLbIndex((i + images.length) % images.length)}
        />
      )}
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects">
      <div className="container">
        <Reveal>
          <p className="section-label">03. Engineering Projects</p>
          <h2 className="section-title">Featured Work</h2>
          <div className="projects-grid">
            {projects.filter((p) => p.featured).map((p) => (
              <article key={p.id} className="project-card">
                <div className="card-img">
                  <img src={p.images[0]?.src} alt={p.title} loading="lazy" />
                </div>
                <div className="card-body">
                  <p className="section-label" style={{ marginBottom: '4px' }}>
                    Project {p.num}
                  </p>
                  <h3>{p.title}</h3>
                  <p>{p.short}</p>
                  <div className="card-footer">
                    <div className="skill-tags" style={{ gap: '6px' }}>
                      {p.tech.slice(0, 3).map((t) => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                    <button className="btn btn-outline btn-small" onClick={() => setSelected(p)}>
                      <FolderOpen size={14} /> Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
