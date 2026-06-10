import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { brand, navigation, contact } from '../../data/showroomData'
import Button from '../ui/Button'
import './Header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isHome = location.pathname === '/'
  const isTransparent = isHome && !scrolled

  return (
    <header
      className={`header ${scrolled ? 'header--scrolled' : ''} ${isTransparent ? 'header--transparent' : ''}`}
    >
      <div className="header__inner container">
        <Link to="/" className="header__logo" aria-label={`${brand.name} home`}>
          <span className="header__logo-mark">{brand.name}</span>
          <span className="header__logo-sub">{brand.tagline}</span>
        </Link>

        <nav className="header__nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`header__link ${location.pathname === item.path ? 'header__link--active' : ''}`}
            >
              {item.label}
              <span className="header__link-line" />
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <Button href={contact.whatsappLink} variant="primary" size="sm" external>
            Inquire
          </Button>
        </div>

        <button
          className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="mobile-menu__panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <nav className="mobile-menu__nav" aria-label="Mobile navigation">
                {navigation.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      className={`mobile-menu__link ${location.pathname === item.path ? 'mobile-menu__link--active' : ''}`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mobile-menu__footer">
                <Button href={contact.whatsappLink} variant="primary" size="md" external>
                  WhatsApp Us
                </Button>
                <a href={contact.phoneLink} className="mobile-menu__phone">
                  {contact.phone}
                </a>
              </div>
            </motion.div>
            <div className="mobile-menu__backdrop" onClick={() => setMenuOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
