import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Button.css'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  external,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 },
  }

  if (to) {
    return (
      <motion.div {...motionProps} style={{ display: 'inline-block' }}>
        <Link to={to} className={classes} {...props}>
          <span className="btn__text">{children}</span>
          <span className="btn__shine" aria-hidden="true" />
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...motionProps}
        {...props}
      >
        <span className="btn__text">{children}</span>
        <span className="btn__shine" aria-hidden="true" />
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      <span className="btn__text">{children}</span>
      <span className="btn__shine" aria-hidden="true" />
    </motion.button>
  )
}
