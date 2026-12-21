import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import sizes from '../data/imageSizes.js'
import zh from '../data/zh.js'

// Image with its real width/height so the page never jumps while it loads.
// Review mode: open any page with ?numbers to put a small number on every photo, so Alex can say
// "drop 47". Saved in this browser only (?numbers=off hides them); visitors never see it.
export const showNumbers = (() => {
  try {
    const q = new URLSearchParams(window.location.search).get('numbers')
    if (q !== null) { if (q === 'off' || q === '0') localStorage.removeItem('numbers'); else localStorage.setItem('numbers', '1') }
    return localStorage.getItem('numbers') === '1'
  } catch { return false }
})()
export function PicNo({ n }) { return showNumbers && n ? <span className="pic-no">{n}</span> : null }

export function Img({ src, alt = '', eager = false, ...rest }) {
  const [width, height] = sizes[src] || []
  return <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" {...rest} />
}

const chipKind = { 'In production': 'live', 'In use': 'live', Prototype: 'proto', 'Testing soon': 'soon', 'Review signal': 'soon' }
export function Chip({ children }) {
  const { t } = useLang()
  return <span className={`chip chip-${chipKind[children] || 'soon'}`}>{t(children)}</span>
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

// English / 繁體中文. Copy stays in English in the code; t() looks it up in src/data/zh.js
// and falls back to English when a string has no translation.
const LangContext = createContext({ lang: 'en', t: s => s, toggle: () => {} })
export const useLang = () => useContext(LangContext)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') === 'zh' ? 'zh' : 'en' } catch { return 'en' }
  })
  useEffect(() => { document.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en' }, [lang])
  const t = useCallback(s => (lang === 'zh' && typeof s === 'string' && zh[s]) || s, [lang])
  const toggle = () => setLang(l => {
    const next = l === 'zh' ? 'en' : 'zh'
    try { localStorage.setItem('lang', next) } catch { /* keep for this visit only */ }
    return next
  })
  return <LangContext.Provider value={{ lang, t, toggle }}>{children}</LangContext.Provider>
}
