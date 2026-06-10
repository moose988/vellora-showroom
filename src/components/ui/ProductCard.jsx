import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ClickableImage from './ClickableImage'
import Button from './Button'
import { contact } from '../../data/showroomData'
import './ProductCard.css'

export default function ProductCard({ product, onImageClick }) {
  const inquiryMessage = encodeURIComponent(
    `Hello, I'm interested in the ${product.name}. Could you provide more details?`
  )

  return (
    <motion.article
      className="product-card"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
    >
      <div className="product-card__image">
        <ClickableImage
          src={product.thumbnail.src}
          alt={product.thumbnail.alt}
          onClick={() => onImageClick?.(product.thumbnail)}
        />
        <div className="product-card__overlay">
          <span className="product-card__view">View Image</span>
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__name">
          <Link to={`/showroom/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__desc">{product.shortDescription}</p>
        {product.price && <span className="product-card__price">{product.price}</span>}

        <div className="product-card__actions">
          <Button to={`/showroom/${product.slug}`} variant="outline" size="sm">
            View Details
          </Button>
          <Button
            href={`${contact.whatsappLink}?text=${inquiryMessage}`}
            variant="ghost"
            size="sm"
            external
          >
            Inquire Now
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
