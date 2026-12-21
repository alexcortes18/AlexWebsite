import { useEffect, useState } from 'react'
import { covers, photos, stack } from '../data/site.js'
import { Img } from '../components/ui.jsx'
import { useLightbox } from '../components/Lightbox.jsx'
import { clearMarks, lock, toggleMark, unlock, useAdmin } from '../components/admin.js'

// Hidden photo-review page (not linked anywhere). Numbers match the badges shown across the site in admin mode.
const GROUPS = [
  { title: 'Backgrounds', note: 'B1–B17 day · B18–B28 night', items: [...covers.day, ...covers.night].map((c, i) => ({ no: `B${i + 1}`, src: c.src, title: c.title })) },
  { title: 'Home photo stack', items: stack.map((p, i) => ({ no: `S${i + 1}`, src: p.src, title: p.title })) },
  { title: 'Gallery', note: 'Photography page, in page order', items: photos.map((p, i) => ({ no: String(i + 1), src: p.src, title: p.title, caption: p.where || p.place || '' })) },
]
const ALL = GROUPS.flatMap(g => g.items)

export default function Admin() {
  const { admin, marks } = useAdmin()
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'robots'; m.content = 'noindex, nofollow'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])
  return admin ? <Panel marks={marks} /> : <Gate />
}

function Gate() {
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  const submit = async e => {
    e.preventDefault()
    setBusy(true); setBad(false)
    const ok = await unlock(pw).catch(() => false)
    setBusy(false)
    if (!ok) { setBad(true); setPw('') }
  }
  return (
    <section className="container admin-gate" aria-labelledby="admin-title">
      <h1 id="admin-title" className="h3">Admin</h1>
      <form onSubmit={submit}>
        <label htmlFor="admin-pw">Password</label>
        <input id="admin-pw" type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} />
        <button type="submit" className="btn btn-primary" disabled={busy || !pw}>{busy ? 'Checking…' : 'Unlock'}</button>
        {bad && <p role="alert" className="admin-error">Wrong password.</p>}
      </form>
    </section>
  )
}

function Panel({ marks }) {
  const open = useLightbox()
  const [copied, setCopied] = useState(false)
  const picked = ALL.filter(p => marks.includes(p.no))
  const text = picked.length ? 'Drop: ' + picked.map(p => `${p.no} (${p.title})`).join(', ') : ''
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the list below is selectable */ }
  }
  return (
    <section className="container admin" aria-labelledby="admin-title">
      <h1 id="admin-title" className="h3">Photo review</h1>
      <p className="admin-help">Tap a number to mark that photo to drop. Tap a photo to see it large. While you are unlocked, the same numbers show on photos across the site, in this browser only. When you are done, copy the list and send it to Claude.</p>
      <div className="admin-bar">
        <strong>{picked.length} marked</strong>
        <button type="button" className="btn btn-primary btn-sm" onClick={copy} disabled={!picked.length}>{copied ? 'Copied' : 'Copy list'}</button>
        <button type="button" className="btn btn-outline btn-sm" onClick={clearMarks} disabled={!picked.length}>Clear</button>
        <button type="button" className="btn btn-outline btn-sm" onClick={lock}>Lock</button>
        {text && <p className="admin-list">{text}</p>}
      </div>
      {GROUPS.map(g => (
        <div key={g.title} className="admin-group">
          <h2 className="h3">{g.title} <span>{g.items.length}{g.note ? ` · ${g.note}` : ''}</span></h2>
          <ul className="admin-grid">
            {g.items.map((p, i) => {
              const on = marks.includes(p.no)
              return (
                <li key={p.no} className={on ? 'is-marked' : undefined}>
                  <button type="button" className="admin-photo" onClick={() => open(g.items, i)} aria-label={`View ${p.no}: ${p.title}`}><Img src={p.src} alt="" /></button>
                  <button type="button" className="admin-no" aria-pressed={on} onClick={() => toggleMark(p.no)} aria-label={`${on ? 'Unmark' : 'Mark'} ${p.no} to drop`}>{on ? '✕ ' : ''}{p.no}</button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </section>
  )
}
