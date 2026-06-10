import { motion } from 'framer-motion'

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export default function RevealOnScroll({
  children,
  delay = 0,
  className = '',
  as = 'div',
  direction = 'up',
}) {
  const Component = motion[as] || motion.div

  const hiddenState =
    direction === 'left'
      ? { opacity: 0, x: -40 }
      : direction === 'right'
        ? { opacity: 0, x: 40 }
        : { opacity: 0, y: 40 }

  const visibleState =
    direction === 'left' || direction === 'right'
      ? { opacity: 1, x: 0 }
      : { opacity: 1, y: 0 }

  return (
    <Component
      className={className}
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Component>
  )
}
