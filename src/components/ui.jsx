import { createContext, useContext, useEffect, useState } from 'react'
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

// Day (cream) or night theme. index.html sets data-theme before first paint from the
// visitor's saved choice, else their clock (06:00–17:59 is day).
const ThemeContext = createContext(['day', () => {}])
export const useTheme = () => useContext(ThemeContext)
const THEME_COLOR = { day: '#FBF5E6', night: '#141618' }

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (typeof document !== 'undefined' && document.documentElement.dataset.theme) || 'day')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  }, [theme])
  const toggle = () => setTheme(t => {
    const next = t === 'day' ? 'night' : 'day'
    try { localStorage.setItem('theme', next) } catch { /* private mode: keep it for this visit only */ }
    return next
  })
  return <ThemeContext.Provider value={[theme, toggle]}>{children}</ThemeContext.Provider>
}
