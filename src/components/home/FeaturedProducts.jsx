import { useState } from 'react'
import { getFeaturedProducts } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../ui/ProductCard'
import Lightbox from '../ui/Lightbox'
import Button from '../ui/Button'
import RevealOnScroll from '../animations/RevealOnScroll'
import './FeaturedProducts.css'

export default function FeaturedProducts() {
  const featured = getFeaturedProducts(4)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const lightboxImages = featured.map((p) => p.thumbnail)

  const openLightbox = (image) => {
    const idx = lightboxImages.findIndex((img) => img.src === image.src)
    setLightboxIndex(idx >= 0 ? idx : 0)
  }

  const closeLightbox = () => setLightboxIndex(null)

  const navigateLightbox = (dir) => {
    setLightboxIndex((prev) => {
      const next = prev + dir
      if (next < 0) return lightboxImages.length - 1
      if (next >= lightboxImages.length) return 0
      return next
    })
  }

  return (
    <section className="section section--surface featured-products">
      <div className="container">
        <div className="featured-products__header">
          <SectionHeading
            label="Featured"
            title="Selected Pieces"
            description="Handpicked items that define our standard of excellence."
          />
          <Button to="/showroom" variant="outline" size="sm">
            View All
          </Button>
        </div>

        <div className="featured-products__grid">
          {featured.map((product, i) => (
            <RevealOnScroll key={product.id} delay={i * 0.08}>
              <ProductCard product={product} onImageClick={openLightbox} />
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </section>
  )
}
