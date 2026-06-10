import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { brand, images } from '../../data/showroomData'
import Button from '../ui/Button'
import TextReveal from '../animations/TextReveal'
import FloatingShape from '../animations/FloatingShape'
import './Hero.css'

export default function Hero() {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !images.heroVideo) return

    const startAt = images.heroVideo.startTime ?? 17

    const beginPlayback = () => {
      video.currentTime = startAt
      video.play().catch(() => {})
    }

    const loopFromStart = () => {
      video.currentTime = startAt
      video.play().catch(() => {})
    }

    video.addEventListener('loadedmetadata', beginPlayback)
    video.addEventListener('ended', loopFromStart)

    return () => {
      video.removeEventListener('loadedmetadata', beginPlayback)
      video.removeEventListener('ended', loopFromStart)
    }
  }, [])

  return (
    <section ref={ref} className="hero">
      <motion.div className="hero__bg" style={{ y: imageY }}>
        {images.heroVideo ? (
          <video
            ref={videoRef}
            src={images.heroVideo.src}
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        ) : (
          <img src={images.hero.src} alt={images.hero.alt} loading="eager" />
        )}
        <div className="hero__overlay" />
      </motion.div>

      <FloatingShape variant="gradient" className="hero__shape hero__shape--1" />
      <FloatingShape variant="ring" className="hero__shape hero__shape--2" />

      <motion.div className="hero__content container" style={{ opacity, y: contentY }}>
        <h1 className="hero__title">
          <TextReveal text="Where Luxury" delay={0.5} />
          <br />
          <TextReveal text="Meets Design" delay={0.8} />
        </h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          {brand.statement}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <Button to="/showroom" variant="primary" size="lg">
            Explore Showroom
          </Button>
          <Button to="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span>Scroll</span>
        <motion.div
          className="hero__scroll-line"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
