import { useState } from 'react'
import { motion } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import Button from '../components/ui/Button'
import TextReveal from '../components/animations/TextReveal'
import FloatingShape from '../components/animations/FloatingShape'
import { contact, brand } from '../data/showroomData'
import { products } from '../data/products'
import './Contact.css'

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const fieldAnim = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    item: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageWrapper>
      <section className="page-hero contact-hero">
        <FloatingShape variant="ring" className="contact-hero__shape" />
        <FloatingShape variant="gradient" className="contact-hero__shape contact-hero__shape--2" />
        <div className="container">
          <motion.div
            className="contact-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="page-hero__label"
              initial={{ opacity: 0, letterSpacing: '0.4em' }}
              animate={{ opacity: 1, letterSpacing: '0.2em' }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Contact
            </motion.span>
            <h1 className="page-hero__title">
              <TextReveal text="Let's Connect" delay={0.3} />
            </h1>
            <motion.p
              className="page-hero__desc"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Reach out for inquiries, private viewings, or bespoke consultations.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section section--light contact-page">
        <div className="container contact-page__grid">
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {submitted ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.15, type: 'spring', stiffness: 200 }}
                >
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </motion.div>
                <h2>Thank You</h2>
                <p>Your inquiry has been received. Our team will respond within 24 hours.</p>
              </motion.div>
            ) : (
              <motion.form
                className="contact-form"
                onSubmit={handleSubmit}
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
              >
                <motion.div className="contact-form__group" variants={fieldAnim}>
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </motion.div>

                <motion.div className="contact-form__row" variants={fieldAnim}>
                  <div className="contact-form__group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+971 50 000 0000"
                    />
                  </div>
                  <div className="contact-form__group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@email.com"
                    />
                  </div>
                </motion.div>

                <motion.div className="contact-form__group" variants={fieldAnim}>
                  <label htmlFor="item">Preferred Item / Service</label>
                  <select id="item" name="item" value={form.item} onChange={handleChange}>
                    <option value="">Select an option</option>
                    <option value="general">General Inquiry</option>
                    <option value="consultation">Private Consultation</option>
                    <option value="customization">Bespoke Customization</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </motion.div>

                <motion.div className="contact-form__group" variants={fieldAnim}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    placeholder="Tell us about your project or inquiry..."
                  />
                </motion.div>

                <motion.div variants={fieldAnim}>
                  <Button type="submit" variant="primary" size="lg">
                    Send Inquiry
                  </Button>
                </motion.div>
              </motion.form>
            )}
          </motion.div>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="contact-info__quick"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button href={contact.whatsappLink} variant="primary" size="md" external>
                WhatsApp Us
              </Button>
              <Button href={contact.phoneLink} variant="outline" size="md">
                Call {contact.phone}
              </Button>
            </motion.div>

            {[
              { title: 'Location', content: contact.address },
              {
                title: 'Business Hours',
                hours: contact.hours,
              },
              { title: 'Email', email: contact.email, emailLink: contact.emailLink },
            ].map((block, i) => (
              <motion.div
                key={block.title}
                className="contact-info__block"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 4 }}
              >
                <h3>{block.title}</h3>
                {block.content && <p>{block.content}</p>}
                {block.hours && (
                  <ul>
                    {block.hours.map((h) => (
                      <li key={h.day}>
                        <span>{h.day}</span>
                        <span>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {block.email && <a href={block.emailLink}>{block.email}</a>}
              </motion.div>
            ))}

            <motion.div
              className="contact-info__socials"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {contact.socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  whileHover={{ y: -2, color: 'var(--color-gold)' }}
                >
                  {s.name}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <motion.section
        className="contact-map"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <iframe
          src={contact.mapEmbed}
          title={`${brand.name} location map`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </motion.section>
    </PageWrapper>
  )
}
