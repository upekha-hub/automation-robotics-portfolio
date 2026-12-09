import { useMemo, useState } from 'react'
import { projects } from '../data/projects.js'
import Lightbox from './Lightbox.jsx'
import Reveal from './Reveal.jsx'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lbIndex, setLbIndex] = useState(null)

  // Build a flat, filterable list of all evidence images + all videos
  const { allImages, allVideos, filters } = useMemo(() => {
    const imgs = []
    const vids = []
    projects.forEach((p) => {
      ;(p.images || []).forEach((img) =>
        imgs.push({ ...img, project: p.title, projectId: p.id })
      )
      ;(p.videos || []).forEach((v) =>
        vids.push({ ...v, project: p.title, projectId: p.id })
      )
    })
    return {
      allImages: imgs,
      allVideos: vids,
      filters: [{ id: 'all', label: 'All Projects' }, ...projects.map((p) => ({ id: p.id, label: p.title }))],
    }
  }, [])

  const filtered = filter === 'all' ? allImages : allImages.filter((i) => i.projectId === filter)

  return (
    <section id="gallery">
      <div className="container">
        <Reveal>
          <p className="section-label">05. Project Gallery &amp; Evidence</p>
          <h2 className="section-title">Photographs, Videos &amp; Documents</h2>

          <div className="filter-row">
            {filters.map((f) => (
              <button
                key={f.id}
                className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                onClick={() => { setFilter(f.id); setLbIndex(null) }}
              >
                {f.label.length > 34 ? f.label.slice(0, 34) + '…' : f.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>
              No images yet for this project — add some in <code>src/data/projects.js</code>.
            </p>
          ) : (
            <div className="gallery-grid">
              {filtered.map((img, i) => (
                <figure className="gallery-item" key={i} onClick={() => setLbIndex(i)}>
                  <img src={img.src} alt={img.caption || img.project} loading="lazy" />
                  <figcaption className="g-label">{img.caption} — {img.project}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {allVideos.length > 0 && (
            <div className="gallery-videos">
              <h3 style={{ color: 'var(--accent-2)', marginBottom: '20px', fontSize: '1.1rem' }}>
                Project Videos
              </h3>
              <div className="video-grid">
                {(filter === 'all' ? allVideos : allVideos.filter((v) => v.projectId === filter)).map((v, i) => (
                  <div key={i}>
                    <video controls preload="metadata" src={v.src} />
                    <p className="v-label">{v.caption} — {v.project}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Documents for the selected project */}
          {filter !== 'all' && (projects.find((p) => p.id === filter)?.documents || []).length > 0 && (
            <div style={{ marginTop: '32px' }}>
              <h3 style={{ color: 'var(--accent-2)', marginBottom: '12px', fontSize: '1.1rem' }}>Documentation</h3>
              {projects.find((p) => p.id === filter).documents.map((d, i) => (
                <p key={i}><a href={d.src} target="_blank" rel="noreferrer">{d.label}</a></p>
              ))}
            </div>
          )}
        </Reveal>
      </div>

      {lbIndex !== null && filtered[lbIndex] && (
        <Lightbox
          images={filtered}
          index={lbIndex}
          onClose={() => setLbIndex(null)}
          onNavigate={(i) => setLbIndex((i + filtered.length) % filtered.length)}
        />
      )}
    </section>
  )
}
