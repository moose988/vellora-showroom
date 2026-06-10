import { motion } from 'framer-motion'
import { processSteps } from '../../data/showroomData'
import SectionHeading from '../ui/SectionHeading'
import RevealOnScroll from '../animations/RevealOnScroll'
import './Process.css'

export default function Process() {
  return (
    <section className="section section--light process">
      <div className="container">
        <SectionHeading
          label="Our Process"
          title="From Visit to Confirmation"
          description="A seamless journey designed around your comfort and confidence."
          align="center"
        />

        <div className="process__timeline">
          {processSteps.map((step, i) => (
            <RevealOnScroll key={step.step} delay={i * 0.12}>
              <motion.div
                className="process__step"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.span
                  className="process__number"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.08 }}
                >
                  {step.step}
                </motion.span>
                <h3 className="process__title">{step.title}</h3>
                <p className="process__desc">{step.description}</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
