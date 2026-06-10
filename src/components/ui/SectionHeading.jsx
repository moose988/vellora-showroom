import { motion } from 'framer-motion'
import './SectionHeading.css'

export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  return (
    <motion.div
      className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {label && <span className="section-heading__label">{label}</span>}
      {title && <h2 className="section-heading__title">{title}</h2>}
      {description && <p className="section-heading__desc">{description}</p>}
      <div className="section-heading__line" aria-hidden="true" />
    </motion.div>
  )
}
