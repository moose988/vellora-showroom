import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import ClickableImage from '../components/ui/ClickableImage'
import Lightbox from '../components/ui/Lightbox'
import RevealOnScroll from '../components/animations/RevealOnScroll'
import { galleryImages, galleryCategories } from '../data/gallery'
import { useLightbox } from '../hooks/useLightbox'
import './Gallery.css'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return galleryImages
    return galleryImages.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  const { index, open, close, navigate } = useLightbox(filtered.length)

  useEffect(() => {
    close()
  }, [activeCategory, close])

  return (
    <PageWrapper>
      <section className="page-hero gallery-hero">
        <div className="container">
          <RevealOnScroll>
            <span className="page-hero__label">Gallery</span>
            <h1 className="page-hero__title">Visual Stories</h1>
            <p className="page-hero__desc">
              Spaces, details, and moments that define the VELLORA experience.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section section--dark gallery-page">
        <div className="container">
          <RevealOnScroll>
            <div className="gallery-filters">
              {galleryCategories.map((cat) => (
                <motion.button
                  key={cat.id}
                  className={`gallery-filters__btn ${activeCategory === cat.id ? 'gallery-filters__btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </RevealOnScroll>

          <motion.div className="gallery-masonry" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  className={`gallery-masonry__item gallery-masonry__item--${img.aspect}`}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ClickableImage
                    src={img.src}
                    alt={img.alt}
                    onClick={() => open(i)}
                  />
                  <div className="gallery-masonry__overlay">
                    <span>{img.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {index !== null && (
        <Lightbox
          images={filtered}
          currentIndex={index}
          onClose={close}
          onNavigate={navigate}
        />
      )}
    </PageWrapper>
  )
}
