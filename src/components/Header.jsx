import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, person } from '../data/site.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const button = useRef(null)
  const sheet = useRef(null)
  const { pathname } = useLocation()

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
          {nav.map(n => <NavLink key={n.to} to={n.to} end={n.end} className="nav-link">{n.label}</NavLink>)}
        </nav>
        <a className="btn btn-outline btn-sm header-cta" href="#contact">Contact</a>
        <button ref={button} type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-sheet" onClick={() => setOpen(o => !o)}>
          <span className="menu-icon" aria-hidden="true" />{open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
      <div id="menu-sheet" ref={sheet} className="menu-sheet" hidden={!open}>
        <nav aria-label="Primary">
          <ul>
            {nav.map((n, i) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end}><span className="menu-n">0{i + 1}</span>{n.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <a className="btn btn-primary" href={`mailto:${person.email}`}>Email me</a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </>
  )
}
