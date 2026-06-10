import { motion } from 'framer-motion'
import { images } from '../../data/showroomData'
import SectionHeading from '../ui/SectionHeading'
import ClickableImage from '../ui/ClickableImage'
import Lightbox from '../ui/Lightbox'
import RevealOnScroll from '../animations/RevealOnScroll'
import { useLightbox } from '../../hooks/useLightbox'
import './Experience.css'

const experienceImages = [images.experience, images.experienceSecondary]

const stats = [
  { num: '2,400', label: 'Sq. Ft. Showroom' },
  { num: '120+', label: 'Curated Pieces' },
  { num: '15', label: 'Global Partners' },
]

export default function Experience() {
  const { index, open, close, navigate } = useLightbox(experienceImages.length)

  return (
    <section className="section section--dark experience">
      <div className="container experience__grid">
        <RevealOnScroll direction="left" className="experience__visual">
          <motion.div
            className="experience__image-main"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <ClickableImage
              src={images.experience.src}
              alt={images.experience.alt}
              onClick={() => open(0)}
            />
          </motion.div>
          <motion.div
            className="experience__image-secondary"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <ClickableImage
              src={images.experienceSecondary.src}
              alt={images.experienceSecondary.alt}
              onClick={() => open(1)}
            />
          </motion.div>
          <div className="experience__frame" aria-hidden="true" />
        </RevealOnScroll>

        <RevealOnScroll direction="right" className="experience__content">
          <SectionHeading
            label="The Experience"
            title="An Immersive Showroom Journey"
            description="Step into a space where every surface, texture, and silhouette has been considered. Our showroom is designed to inspire — not overwhelm."
            light
          />

          <div className="experience__stats">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="experience__stat"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <span className="experience__stat-num">{stat.num}</span>
                <span className="experience__stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      </div>

      {index !== null && (
        <Lightbox
          images={experienceImages}
          currentIndex={index}
          onClose={close}
          onNavigate={navigate}
        />
      )}
    </section>
  )
}
