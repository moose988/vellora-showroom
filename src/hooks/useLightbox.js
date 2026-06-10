import { useState, useCallback } from 'react'

export function useLightbox(length) {
  const [index, setIndex] = useState(null)

  const open = useCallback((i) => setIndex(i), [])
  const close = useCallback(() => setIndex(null), [])

  const navigate = useCallback(
    (dir) => {
      setIndex((prev) => {
        if (prev === null) return null
        const next = prev + dir
        if (next < 0) return length - 1
        if (next >= length) return 0
        return next
      })
    },
    [length]
  )

  return { index, open, close, navigate }
}
