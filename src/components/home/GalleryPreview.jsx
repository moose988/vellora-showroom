import { galleryImages } from '../../data/gallery'
import SectionHeading from '../ui/SectionHeading'
import ClickableImage from '../ui/ClickableImage'
import Lightbox from '../ui/Lightbox'
import Button from '../ui/Button'
import RevealOnScroll from '../animations/RevealOnScroll'
import { useLightbox } from '../../hooks/useLightbox'
import './GalleryPreview.css'

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 6)
  const { index, open, close, navigate } = useLightbox(preview.length)

  return (
    <section className="section section--dark gallery-preview">
      <div className="container">
        <div className="gallery-preview__header">
          <SectionHeading
            label="Gallery"
            title="Visual Stories"
            description="A glimpse into spaces we've helped shape."
            light
          />
          <Button to="/gallery" variant="secondary" size="sm">
            Full Gallery
          </Button>
        </div>

        <div className="gallery-preview__grid">
          {preview.map((img, i) => (
            <RevealOnScroll key={img.id} delay={i * 0.06} className={`gallery-preview__item gallery-preview__item--${img.aspect}`}>
              <ClickableImage
                src={img.src}
                alt={img.alt}
                onClick={() => open(i)}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {index !== null && (
        <Lightbox
          images={preview}
          currentIndex={index}
          onClose={close}
          onNavigate={navigate}
        />
      )}
    </section>
  )
}
