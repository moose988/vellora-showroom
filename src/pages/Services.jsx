import PageWrapper from '../components/layout/PageWrapper'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import Button from '../components/ui/Button'
import RevealOnScroll from '../components/animations/RevealOnScroll'
import { services } from '../data/services'
import './Services.css'

export default function Services() {
  return (
    <PageWrapper>
      <section className="page-hero services-hero">
        <div className="container">
          <RevealOnScroll>
            <span className="page-hero__label">Services</span>
            <h1 className="page-hero__title">Tailored to Your Vision</h1>
            <p className="page-hero__desc">
              From private consultation to white-glove delivery — every detail handled with care.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          {services.map((service, i) => (
            <RevealOnScroll key={service.id} delay={i * 0.1}>
              <article className={`service-card ${i % 2 === 1 ? 'service-card--reverse' : ''}`}>
                <div className="service-card__image">
                  <ImageWithFallback
                    src={service.image.src}
                    alt={service.image.alt}
                    loading="lazy"
                  />
                </div>
                <div className="service-card__content">
                  <span className="service-card__index">0{i + 1}</span>
                  <h2 className="service-card__title">{service.title}</h2>
                  <p className="service-card__desc">{service.description}</p>
                  <ul className="service-card__features">
                    {service.features.map((f) => (
                      <li key={f}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M5 12l5 5L20 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="section section--dark services-cta">
        <div className="container services-cta__inner">
          <RevealOnScroll>
            <h2>Ready to Begin?</h2>
            <p>Schedule a consultation with our team.</p>
            <Button to="/contact" variant="primary" size="lg">
              Get in Touch
            </Button>
          </RevealOnScroll>
        </div>
      </section>
    </PageWrapper>
  )
}
