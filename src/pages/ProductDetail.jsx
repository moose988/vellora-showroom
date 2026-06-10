import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../components/layout/PageWrapper'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import ProductCard from '../components/ui/ProductCard'
import Button from '../components/ui/Button'
import Lightbox from '../components/ui/Lightbox'
import RevealOnScroll from '../components/animations/RevealOnScroll'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import { contact } from '../data/showroomData'
import './ProductDetail.css'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const [activeImage, setActiveImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (!product) return <Navigate to="/showroom" replace />

  const related = getRelatedProducts(product)
  const inquiryMessage = encodeURIComponent(
    `Hello, I'm interested in the ${product.name}. Could you provide more details?`
  )

  const openLightbox = (index) => {
    setActiveImage(index)
    setLightboxOpen(true)
  }

  return (
    <PageWrapper>
      <section className="product-detail">
        <div className="container">
          <nav className="product-detail__breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/showroom">Showroom</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <div className="product-detail__grid">
            <RevealOnScroll direction="left" className="product-detail__gallery">
              <motion.button
                className="product-detail__main-image"
                onClick={() => openLightbox(activeImage)}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
                aria-label="Open image gallery"
              >
                <ImageWithFallback
                  src={product.images[activeImage].src}
                  alt={product.images[activeImage].alt}
                  loading="eager"
                />
              </motion.button>

              {product.images.length > 1 && (
                <div className="product-detail__thumbs">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      className={`product-detail__thumb ${i === activeImage ? 'product-detail__thumb--active' : ''}`}
                      onClick={() => setActiveImage(i)}
                      aria-label={`View image ${i + 1}`}
                    >
                      <ImageWithFallback src={img.src} alt={img.alt} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </RevealOnScroll>

            <RevealOnScroll direction="right" className="product-detail__info">
              <span className="product-detail__category">{product.category}</span>
              <h1 className="product-detail__title">{product.name}</h1>
              {product.price && <p className="product-detail__price">{product.price}</p>}
              <p className="product-detail__desc">{product.description}</p>

              <div className="product-detail__specs">
                <h3>Specifications</h3>
                <dl>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="product-detail__spec-row">
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="product-detail__actions">
                <Button
                  href={`${contact.whatsappLink}?text=${inquiryMessage}`}
                  variant="primary"
                  size="lg"
                  external
                >
                  Inquire Now
                </Button>
                <Button href={contact.phoneLink} variant="outline" size="lg">
                  Call Us
                </Button>
              </div>
            </RevealOnScroll>
          </div>

          {related.length > 0 && (
            <div className="product-detail__related">
              <h2>Related Pieces</h2>
              <div className="product-detail__related-grid">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {lightboxOpen && (
        <Lightbox
          images={product.images}
          currentIndex={activeImage}
          onClose={() => setLightboxOpen(false)}
          onNavigate={(dir) => {
            setActiveImage((prev) => {
              const next = prev + dir
              if (next < 0) return product.images.length - 1
              if (next >= product.images.length) return 0
              return next
            })
          }}
        />
      )}
    </PageWrapper>
  )
}
