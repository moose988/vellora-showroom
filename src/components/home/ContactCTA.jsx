import { motion } from 'framer-motion'
import { images, contact } from '../../data/showroomData'
import Button from '../ui/Button'
import ClickableImage from '../ui/ClickableImage'
import Lightbox from '../ui/Lightbox'
import RevealOnScroll from '../animations/RevealOnScroll'
import { useState } from 'react'
import './ContactCTA.css'

export default function ContactCTA() {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <section className="contact-cta">
      <div className="contact-cta__bg">
        <motion.div
          className="contact-cta__bg-inner"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <ClickableImage
            src={images.cta.src}
            alt={images.cta.alt}
            onClick={() => setLightboxOpen(true)}
            className="contact-cta__image"
          />
        </motion.div>
        <div className="contact-cta__overlay" />
      </div>

      <div className="container contact-cta__content">
        <RevealOnScroll>
          <motion.span
            className="contact-cta__label"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Begin Your Journey
          </motion.span>
          <motion.h2
            className="contact-cta__title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Ready to Experience
            <br />
            Something Exceptional?
          </motion.h2>
          <motion.p
            className="contact-cta__desc"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Schedule a private showroom visit or reach out to our concierge team.
          </motion.p>
          <motion.div
            className="contact-cta__actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button to="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
            <Button href={contact.whatsappLink} variant="secondary" size="lg" external>
              WhatsApp
            </Button>
          </motion.div>
        </RevealOnScroll>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={[images.cta]}
          currentIndex={0}
          onClose={() => setLightboxOpen(false)}
          onNavigate={() => {}}
        />
      )}
    </section>
  )
}
