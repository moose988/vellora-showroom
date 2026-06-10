import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { images } from '../../data/showroomData'
import './ParallaxBand.css'

export default function ParallaxBand() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6])

  return (
    <section ref={ref} className="parallax-band" aria-hidden="true">
      <motion.div className="parallax-band__image" style={{ y }}>
        <img src={images.parallax.src} alt="" loading="lazy" />
      </motion.div>
      <div className="parallax-band__overlay" />
      <motion.div className="parallax-band__text container" style={{ opacity }}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Designed for clients who expect a higher standard.
        </motion.span>
      </motion.div>
    </section>
  )
}
