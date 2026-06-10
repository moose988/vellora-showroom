import ImageWithFallback from './ImageWithFallback'
import './ClickableImage.css'

export default function ClickableImage({
  src,
  alt,
  onClick,
  className = '',
  loading = 'lazy',
  fill = true,
}) {
  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onClick?.(e)
  }

  return (
    <button
      type="button"
      className={`clickable-image ${className}`}
      onClick={handleClick}
      aria-label={`View ${alt}`}
    >
      <ImageWithFallback src={src} alt={alt} loading={loading} fill={fill} />
      <span className="clickable-image__overlay" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M15 3h6v6M14 10l6.1-6.1M9 21H3v-6M10 14l-6.1 6.1" />
        </svg>
      </span>
    </button>
  )
}
