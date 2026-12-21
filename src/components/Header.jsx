import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, person } from '../data/site.js'
import { useLang, useTheme } from './ui.jsx'
import { useAdmin } from './admin.js'
import { UnlockModal } from './AdminUnlock.jsx'

// Small lock: opens the password modal, or goes to /admin once this browser is unlocked.
const LockIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d={open ? 'M8 11V7a4 4 0 0 1 7.5-2' : 'M8 11V7a4 4 0 0 1 8 0v4'} />
  </svg>
)
function AdminButton({ className = 'admin-btn', label, onAsk }) {
  const { admin } = useAdmin()
  if (admin) return <Link to="/admin" className={`${className} is-open`} aria-label="Admin (unlocked)" title="Admin" onClick={dropMouseFocus}><LockIcon open />{label}</Link>
  return <button type="button" className={className} aria-label="Admin" title="Admin" onClick={e => { dropMouseFocus(e); onAsk() }}><LockIcon />{label}</button>
}

// after a mouse click, drop focus so no focus ring lingers; keyboard focus is kept
const dropMouseFocus = e => { if (e.detail > 0) e.currentTarget.blur() }

function PhotoButton() {
  const { t } = useLang()
  return (
    <button type="button" className="theme-toggle photo-btn" onClick={() => window.dispatchEvent(new Event('cover:next'))} aria-label={t("Show another background photo")} title={t("Another photo")}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m4 17 5-4.5 3.5 3 3-2.5L20 17" /></svg>
    </button>
  )
}

function LangToggle() {
  const { lang, toggle } = useLang()
  const zh = lang === 'zh'
  return (
    <button type="button" className="theme-toggle lang-toggle" onClick={toggle} lang={zh ? 'en' : 'zh-Hant-TW'} aria-label={zh ? 'Switch to English' : '切換成繁體中文'} title={zh ? 'English' : '繁體中文'}>
      {zh ? 'EN' : '中'}
    </button>
  )
}

function ThemeToggle() {
  const [theme, toggle] = useTheme()
  const { t } = useLang()
  const night = theme === 'night'
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={night ? t('Switch to the day theme') : t('Switch to the night theme')} title={night ? t('Day') : t('Night')}>
      {night ? (
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" /></svg>
      )}
    </button>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [ask, setAsk] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const button = useRef(null)
  const sheet = useRef(null)
  const { pathname } = useLocation()
  const { t } = useLang()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.classList.add('menu-open')
    sheet.current?.querySelector('a')?.focus()
    const close = () => { setOpen(false); button.current?.focus() }
    const onKey = e => { if (e.key === 'Escape') close() }
    const onDown = e => { if (!sheet.current?.contains(e.target) && !button.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      root.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <>
    <header className={`site-header${scrolled || open ? ' is-scrolled' : ''}`}>
      <div className="container-wide header-inner">
        <Link to="/" className="wordmark" aria-label="Alejandro Cortés, home">
          <span className="wordmark-mark" aria-hidden="true" />
          Alejandro Cortés
        </Link>
        <nav aria-label="Primary" className="nav-desktop">
          {nav.map(n => <NavLink key={n.to} to={n.to} end={n.end} className="nav-link" onClick={dropMouseFocus}>{t(n.label)}</NavLink>)}
        </nav>
        <LangToggle />
        <PhotoButton />
        <ThemeToggle />
        <a className="btn btn-outline btn-sm header-cta" href="#contact">{t("Contact")}</a>
        <AdminButton onAsk={() => setAsk(true)} />
        <button ref={button} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-sheet" onClick={() => setOpen(o => !o)}>
          <span className="menu-icon" aria-hidden="true" />{open ? t('Close') : t('Menu')}
        </button>
      </div>
    </header>
      <div id="menu-sheet" ref={sheet} className="menu-sheet" hidden={!open}>
        <nav aria-label="Primary">
          <ul>
            {nav.map((n, i) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end}><span className="menu-n">0{i + 1}</span>{t(n.label)}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <a className="btn btn-primary" href={`mailto:${person.email}`}>{t("Email me")}</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
          <AdminButton className="menu-admin" label="Admin" onAsk={() => { setOpen(false); setAsk(true) }} />
        </div>
      </div>
      <UnlockModal open={ask} onClose={() => setAsk(false)} />
    </>
  )
}
