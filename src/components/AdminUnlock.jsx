import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { unlock } from './admin.js'

// Password form, used by the header's lock modal and by /admin when it is opened directly.
export function UnlockForm({ onDone }) {
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  const submit = async e => {
    e.preventDefault()
    setBusy(true); setBad(false)
    const ok = await unlock(pw).catch(() => false)
    setBusy(false)
    if (ok) onDone?.()
    else { setBad(true); setPw('') }
  }
  return (
    <form className="unlock-form" onSubmit={submit}>
      <label htmlFor="admin-pw">Password</label>
      <input id="admin-pw" type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} />
      <button type="submit" className="btn btn-primary" disabled={busy || !pw}>{busy ? 'Checking…' : 'Unlock'}</button>
      {bad && <p role="alert" className="admin-error">Wrong password.</p>}
    </form>
  )
}

// Small modal opened by the lock; a correct password goes straight to the photo review page.
export function UnlockModal({ open, onClose }) {
  const dlg = useRef(null)
  const navigate = useNavigate()
  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (open && !d.open) { d.showModal(); d.querySelector('input')?.focus() }
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={dlg} className="unlock-modal" aria-labelledby="unlock-title" onClose={onClose}
      onClick={e => { if (e.target === dlg.current) onClose() }}>
      {open && (
        <div className="unlock-box">
          <div className="unlock-head">
            <h2 id="unlock-title" className="h3">Admin</h2>
            <button type="button" className="unlock-x" onClick={onClose} aria-label="Close">✕</button>
          </div>
          <UnlockForm onDone={() => { onClose(); navigate('/admin') }} />
        </div>
      )}
    </dialog>
  )
}
