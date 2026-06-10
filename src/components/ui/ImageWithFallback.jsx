import { useState } from 'react'
import './ImageWithFallback.css'

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fill = false,
  ...props
}) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div
      className={`image-fallback ${fill ? 'image-fallback--fill' : ''} ${className} ${loaded ? 'image-fallback--loaded' : ''}`}
    >
      {!error && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          {...props}
        />
      )}
      {error && (
        <div className="image-fallback__placeholder" role="img" aria-label={alt}>
          <span>{alt}</span>
        </div>
      )}
    </div>
  )
}
