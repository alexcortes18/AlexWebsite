import { useSyncExternalStore } from 'react'
import { ADMIN } from '../data/admin.js'

// Admin mode, kept in this browser only. Unlocking at /admin shows photo numbers across the site and
// lets Alex mark photos to drop, then copy the list. The check runs in the browser (the site is static),
// so it keeps casual visitors out; there is nothing private behind it.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
let state = { admin: load('admin', false) === true, marks: load('drop-marks', []) }
const subs = new Set()
function set(next) {
  state = { ...state, ...next }
  try { localStorage.setItem('admin', JSON.stringify(state.admin)); localStorage.setItem('drop-marks', JSON.stringify(state.marks)) } catch { /* private mode */ }
  subs.forEach(f => f())
}
try { localStorage.removeItem('numbers') } catch { /* old ?numbers flag */ }

export const useAdmin = () => useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb) }, () => state)
export const toggleMark = no => { no = String(no); set({ marks: state.marks.includes(no) ? state.marks.filter(x => x !== no) : [...state.marks, no] }) }
export const clearMarks = () => set({ marks: [] })
export const lock = () => set({ admin: false })

const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')
const bytes = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)))
export async function unlock(password) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(ADMIN.salt), iterations: ADMIN.iterations }, key, 256)
  const ok = hex(bits) === ADMIN.hash
  if (ok) set({ admin: true })
  return ok
}
