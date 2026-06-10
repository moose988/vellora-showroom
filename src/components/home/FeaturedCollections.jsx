import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { collections } from '../../data/collections'
import SectionHeading from '../ui/SectionHeading'
import ClickableImage from '../ui/ClickableImage'
import Lightbox from '../ui/Lightbox'
import RevealOnScroll from '../animations/RevealOnScroll'
import { useLightbox } from '../../hooks/useLightbox'
import './FeaturedCollections.css'

const collectionImages = collections.map((col) => col.image)

export default function FeaturedCollections() {
  const { index, open, close, navigate } = useLightbox(collectionImages.length)

  return (
    <section className="section section--dark featured-collections">
      <div className="grid-pattern" />
      <div className="container">
        <SectionHeading
          label="Collections"
          title="Curated for Distinction"
          description="Explore selected pieces, premium finishes, and tailored solutions for every space."
          align="center"
          light
        />

        <div className="featured-collections__grid">
          {collections.map((col, i) => (
            <RevealOnScroll key={col.id} delay={i * 0.1}>
              <motion.div
                className="collection-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="collection-card__image">
                  <ClickableImage
                    src={col.image.src}
                    alt={col.image.alt}
                    onClick={() => open(i)}
                  />
                </div>
                <div className="collection-card__content">
                  <span className="collection-card__count">{col.count} Pieces</span>
                  <h3 className="collection-card__name">{col.name}</h3>
                  <p className="collection-card__desc">{col.description}</p>
                  <Link to={`/showroom?category=${col.id}`} className="collection-card__cta">
                    Explore
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {index !== null && (
        <Lightbox
          images={collectionImages}
          currentIndex={index}
          onClose={close}
          onNavigate={navigate}
        />
      )}
    </section>
  )
}
