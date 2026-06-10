import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ImageWithFallback from '../ui/ImageWithFallback'
import './ParallaxImage.css'

export default function ParallaxImage({ src, alt, className = '', speed = 0.3 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`])

  return (
    <div ref={ref} className={`parallax-image ${className}`}>
      <motion.div className="parallax-image__inner" style={{ y }}>
        <ImageWithFallback src={src} alt={alt} loading="lazy" fill />
      </motion.div>
    </div>
  )
}
