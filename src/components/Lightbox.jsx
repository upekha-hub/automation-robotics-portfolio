import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, index, onClose, onNavigate }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(index + 1)
      if (e.key === 'ArrowLeft') onNavigate(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onClose, onNavigate])

  if (index === null || !images[index]) return null
  const img = images[index]

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-btn lb-close" onClick={onClose} aria-label="Close">
        <X size={22} />
      </button>
      <button
        className="lightbox-btn lb-prev"
        onClick={(e) => { e.stopPropagation(); onNavigate(index - 1) }}
        aria-label="Previous image"
      >
        <ChevronLeft size={22} />
      </button>
      <img
        src={img.src}
        alt={img.caption || 'Project evidence'}
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="lightbox-btn lb-next"
        onClick={(e) => { e.stopPropagation(); onNavigate(index + 1) }}
        aria-label="Next image"
      >
        <ChevronRight size={22} />
      </button>
      <p className="lb-caption">
        {img.caption} — {index + 1} / {images.length}
      </p>
    </div>
  )
}
