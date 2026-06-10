import PageWrapper from '../components/layout/PageWrapper'
import SectionHeading from '../components/ui/SectionHeading'
import ParallaxImage from '../components/animations/ParallaxImage'
import RevealOnScroll from '../components/animations/RevealOnScroll'
import FloatingShape from '../components/animations/FloatingShape'
import Button from '../components/ui/Button'
import { brand, images } from '../data/showroomData'
import './About.css'

export default function About() {
  return (
    <PageWrapper>
      <section className="page-hero about-hero">
        <FloatingShape variant="gradient" className="about-hero__shape" />
        <div className="container">
          <RevealOnScroll>
            <span className="page-hero__label">About Us</span>
            <h1 className="page-hero__title">Crafting Spaces of Distinction</h1>
            <p className="page-hero__desc">{brand.description}</p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section section--light">
        <div className="container about-story">
          <RevealOnScroll direction="left" className="about-story__visual">
            <ParallaxImage src={images.about.src} alt={images.about.alt} speed={0.12} />
          </RevealOnScroll>
          <RevealOnScroll direction="right" className="about-story__content">
            <SectionHeading
              label="Our Story"
              title="Founded on a Belief in Better"
            />
            <p>
              Since {brand.founded}, VELLORA has been the destination for those who refuse to compromise.
              Based in {brand.location}, we bridge international design excellence with the refined tastes of
              the Gulf region.
            </p>
            <p>
              Our showroom is more than a retail space — it is a curated environment where architects,
              designers, and private clients discover pieces that elevate every room they inhabit.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section section--dark about-values">
        <div className="grid-pattern" />
        <div className="container">
          <SectionHeading
            label="Our Values"
            title="What Guides Us"
            align="center"
            light
          />
          <div className="about-values__grid">
            {[
              { title: 'Integrity', desc: 'Every piece we present is authentic, verified, and transparently sourced.' },
              { title: 'Excellence', desc: 'We hold ourselves to the same standard our clients expect of their spaces.' },
              { title: 'Partnership', desc: 'Your vision drives our process. We listen, advise, and deliver.' },
            ].map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 0.1}>
                <div className="about-value-card">
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface about-cta">
        <div className="container about-cta__inner">
          <RevealOnScroll>
            <h2>Visit Our Showroom</h2>
            <p>Experience the collections in person. Private appointments available.</p>
            <Button to="/contact" variant="primary" size="lg">
              Book a Visit
            </Button>
          </RevealOnScroll>
        </div>
      </section>
    </PageWrapper>
  )
}
