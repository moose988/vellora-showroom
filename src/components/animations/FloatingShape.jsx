import { motion } from 'framer-motion'
import './FloatingShape.css'

export default function FloatingShape({ variant = 'circle', className = '' }) {
  return (
    <motion.div
      className={`floating-shape floating-shape--${variant} ${className}`}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    />
  )
}
