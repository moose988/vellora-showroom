import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Lightbox.css'

function preloadImage(src) {
  const img = new Image()
  img.src = src
  return img
}

export default function Lightbox({ images, currentIndex, onClose, onNavigate }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(1)
      if (e.key === 'ArrowLeft') onNavigate(-1)
    },
    [onClose, onNavigate]
  )

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  useEffect(() => {
    images.forEach((img) => preloadImage(img.src))
  }, [images])

  const current = images[currentIndex]

  return createPortal(
    <AnimatePresence mode="wait">
      {current && (
        <motion.div
          key="lightbox-shell"
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
        >
          <motion.div
            className="lightbox__backdrop"
            key={`bg-${current.src}`}
            style={{ backgroundImage: `url(${current.src})` }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            aria-hidden="true"
          />
          <div className="lightbox__scrim" aria-hidden="true" />

          <header className="lightbox__header">
            <span className="lightbox__label">Gallery View</span>
            {images.length > 1 && (
              <span className="lightbox__counter">
                {String(currentIndex + 1).padStart(2, '0')}
                <span className="lightbox__counter-sep"> / </span>
                {String(images.length).padStart(2, '0')}
              </span>
            )}
            <button className="lightbox__close" onClick={onClose} aria-label="Close lightbox">
              <span>Close</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div className="lightbox__stage" onClick={onClose}>
            {images.length > 1 && (
              <button
                className="lightbox__nav lightbox__nav--prev"
                onClick={(e) => {
                  e.stopPropagation()
                  onNavigate(-1)
                }}
                aria-label="Previous image"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={current.src}
                className="lightbox__image-wrap"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <img src={current.src} alt={current.alt} className="lightbox__image" loading="eager" decoding="async" />
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <button
                className="lightbox__nav lightbox__nav--next"
                onClick={(e) => {
                  e.stopPropagation()
                  onNavigate(1)
                }}
                aria-label="Next image"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          <footer className="lightbox__footer">
            <p className="lightbox__caption">{current.alt}</p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
