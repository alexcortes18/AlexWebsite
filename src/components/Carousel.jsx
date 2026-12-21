import { useEffect, useRef, useState } from 'react'
import { Img, motionOk, useLang } from './ui.jsx'
import { useLightbox } from './Lightbox.jsx'

// Scroll-snap carousel of framed screenshots. Click a slide to enlarge it.
export default function Carousel({ items, label, ratio = '16 / 10', tabs = false }) {
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  const open = useLightbox()
  const { t } = useLang()

  useEffect(() => {
    const el = track.current
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setIndex(Math.round(el.scrollLeft / el.clientWidth)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const go = n => {
    const el = track.current
    const i = Math.max(0, Math.min(items.length - 1, n))
    el.scrollTo({ left: i * el.clientWidth, behavior: motionOk() ? 'smooth' : 'auto' })
  }
  const current = items[Math.min(index, items.length - 1)]
  const groups = tabs ? [...new Set(items.map(i => i.group))] : []

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={t(label)}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1) }
      }}
    >
      {tabs && (
        <div className="carousel-tabs" role="group" aria-label={`${t(label)}: ${t('jump to a group')}`}>
          {groups.map(g => (
            <button key={g} type="button" aria-pressed={current.group === g} onClick={() => go(items.findIndex(i => i.group === g))}>{t(g)}</button>
          ))}
        </div>
      )}
      <div className="carousel-track" ref={track} tabIndex={0} aria-label={`${t(label)}, ${t('use the arrow keys')}`}>
        {items.map((it, i) => (
          <div className="carousel-slide" key={it.src} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${items.length}: ${t(it.title)}`}>
            <button type="button" className="mat mat-button" style={{ aspectRatio: ratio }} onClick={() => open(items, i)} aria-label={`${t('Enlarge')}: ${t(it.title)}`} tabIndex={i === index ? 0 : -1}>
              <span className="mat-fit"><Img className="shot" src={it.src} alt={t(it.alt || it.title)} /></span>
              <span className="zoom-hint" aria-hidden="true">{t("Enlarge")}</span>
            </button>
          </div>
        ))}
      </div>
      <div className="carousel-bar">
        <button type="button" className="round" onClick={() => go(index - 1)} disabled={index === 0} aria-label={t("Previous slide")}>←</button>
        <div className="marks">
          {items.map((it, i) => (
            <button key={it.src} type="button" className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={`${t('Go to slide')} ${i + 1}`} tabIndex={-1} />
          ))}
        </div>
        <span className="count">{index + 1} / {items.length}</span>
        <button type="button" className="round" onClick={() => go(index + 1)} disabled={index === items.length - 1} aria-label={t("Next slide")}>→</button>
      </div>
      <p className="carousel-caption" aria-live="polite">
        {current.group && !tabs && <span className="caption-group">{t(current.group)}</span>}
        <strong>{t(current.title)}.</strong> {t(current.caption)}
      </p>
    </div>
  )
}
