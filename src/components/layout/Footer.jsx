import { Link } from 'react-router-dom'
import { brand, navigation, contact } from '../../data/showroomData'
import './Footer.css'

const socialIcons = {
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
  ),
  pinterest: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12c0-2.5 1.5-5 4-5s3 2 3 4c0 2-1 3-2 3s-1-.5-1-1.5c0-1 .5-2 .5-2s-1.5-4-1-6c0-2 2-2 3-1" />
    </svg>
  ),
}

export default function Footer() {
  const quickLinks = navigation.filter((n) => n.path !== '/')

  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            {brand.name}
          </Link>
          <p className="footer__statement">{brand.statement}</p>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Explore</h4>
          <ul className="footer__links">
            {quickLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Contact</h4>
          <ul className="footer__contact">
            <li>
              <a href={contact.phoneLink}>{contact.phone}</a>
            </li>
            <li>
              <a href={contact.emailLink}>{contact.email}</a>
            </li>
            <li>{contact.address}</li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Follow</h4>
          <div className="footer__socials">
            {contact.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                {socialIcons[social.icon]}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p className="footer__admin-note">Admin dashboard ready for future integration</p>
      </div>
    </footer>
  )
}
