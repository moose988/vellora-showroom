import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '../../data/testimonials'
import SectionHeading from '../ui/SectionHeading'
import './Testimonials.css'

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="section section--dark testimonials">
      <div className="grid-pattern" />
      <div className="container testimonials__inner">
        <SectionHeading
          label="Testimonials"
          title="Trusted by Discerning Clients"
          align="center"
          light
        />

        <div className="testimonials__slider">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              className="testimonials__quote"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p>&ldquo;{testimonials[active].quote}&rdquo;</p>
              <footer>
                <cite className="testimonials__author">{testimonials[active].author}</cite>
                <span className="testimonials__role">{testimonials[active].role}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="testimonials__dots">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`View testimonial ${i + 1}`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{ scale: i === active ? 1.15 : 1 }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
