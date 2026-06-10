import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animations/RevealOnScroll'
import { whyChooseUs } from '../../data/showroomData'
import './WhyChooseUs.css'

const icons = {
  diamond: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 9l10 13L22 9 12 2z" />
    </svg>
  ),
  shield: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  sparkle: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
    </svg>
  ),
  globe: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  ),
}

export default function WhyChooseUs() {
  return (
    <section className="section section--light why-choose">
      <div className="container">
        <SectionHeading
          label="Why VELLORA"
          title="A Higher Standard"
          description="Designed for clients who expect excellence in every detail."
          align="center"
        />

        <div className="why-choose__grid">
          {whyChooseUs.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.1}>
              <motion.div
                className="why-card"
                whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="why-card__icon"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {icons[item.icon]}
                </motion.div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.description}</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
