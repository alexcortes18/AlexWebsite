import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { covers } from '../data/site.js'
import { PicNo, useLang, useTheme } from './ui.jsx'

// A faded photo behind the top of a page. Each page visit starts on the next photo,
// it rotates every 15 s (crossfade), and drifts and fades as you scroll away.
const ROTATE_MS = 15000
let visit = Math.floor(Math.random() * 1000)

export default function Cover({ children, side = 'left' }) {
  const [theme] = useTheme()
  const { t } = useLang()
  const list = covers[theme]
  const [start] = useState(() => visit++)
  const [step, setStep] = useState({ cur: 0, prev: null })
  const media = useRef(null)
  const box = useRef(null)
  const n = list.length
  const cur = (start + step.cur) % n
  const prev = step.prev === null ? null : (start + step.prev) % n

  useEffect(() => setStep({ cur: 0, prev: null }), [theme])

  // rotate (not for reduced motion, not while the tab is hidden); a manual change restarts the clock
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let t
    const tick = () => {
      if (document.hidden) { t = setTimeout(tick, 2000); return }
      setStep(s => ({ cur: s.cur + 1, prev: s.cur }))
    }
    t = setTimeout(tick, ROTATE_MS)
    return () => clearTimeout(t)
  }, [theme, step.cur])

  // the header's "Change photo" button. Only this visitor's browser is affected.
  useEffect(() => {
    const next = () => setStep(s => ({ cur: s.cur + 1, prev: s.cur }))
    window.addEventListener('cover:next', next)
    return () => window.removeEventListener('cover:next', next)
  }, [])

  // warm the next photo so the crossfade never shows a half-loaded image
  useEffect(() => { new Image().src = list[(cur + 1) % n].src }, [cur, list, n])

  // parallax and fade on scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = box.current?.offsetHeight || 1
        const y = Math.min(window.scrollY, h)
        if (media.current) {
          media.current.style.transform = `translate3d(0, ${(y * 0.3).toFixed(1)}px, 0)`
          media.current.style.opacity = (1 - (y / h) * 0.7).toFixed(3)
        }
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])

  // keep each layer's key tied to its step so the outgoing photo is never remounted
  const shown = [step.prev !== null && { i: prev, k: step.prev }, { i: cur, k: step.cur }].filter(Boolean)
  return (
    <div className={`cover${side === 'right' ? ' text-right' : ''}`} ref={box}>
      <div className="cover-media" aria-hidden="true">
        <div className="cover-track" ref={media}>
          {shown.map(({ i, k }) => (
            <img key={`${theme}-${k}`} className={`cover-img${k === step.cur ? ' is-on' : ''}${k === 0 ? ' is-first' : ''}${list[i].tone ? ` tone-${list[i].tone}` : ''}`}
              src={list[i].src} alt="" style={{ objectPosition: list[i].pos }} decoding="async" />
          ))}
        </div>
        <div className="cover-veil" />
      </div>
      <div className="cover-content">{children}</div>
      <Link to="/photography" className="cover-credit" key={`${theme}-${cur}`}>
        <span aria-hidden="true">◐</span> <PicNo n={`B${(theme === 'night' ? covers.day.length : 0) + cur + 1}`} />{t(list[cur].title)}
      </Link>
    </div>
  )
}
