import { useEffect, useState } from 'react'
import sizes from '../data/imageSizes.js'

// Image with its real width/height so the page never jumps while it loads.
export function Img({ src, alt = '', eager = false, ...rest }) {
  const [width, height] = sizes[src] || []
  return <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" {...rest} />
}

const chipKind = { 'In production': 'live', 'In use': 'live', Prototype: 'proto', 'Testing soon': 'soon', 'Review signal': 'soon' }
export function Chip({ children }) {
  return <span className={`chip chip-${chipKind[children] || 'soon'}`}>{children}</span>
}

export function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export const motionOk = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
