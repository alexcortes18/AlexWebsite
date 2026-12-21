import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Img } from './ui.jsx'

const LightboxContext = createContext(() => {})
export const useLightbox = () => useContext(LightboxContext)

// One shared <dialog> for every enlargeable image: open(items, index).
export function LightboxProvider({ children }) {
  const dialog = useRef(null)
  const [view, setView] = useState({ items: [], index: 0 })
  const open = useCallback((items, index = 0) => setView({ items, index }), [])

  useEffect(() => {
    if (view.items.length && !dialog.current.open) dialog.current.showModal()
  }, [view])

  const step = d => setView(v => ({ ...v, index: (v.index + d + v.items.length) % v.items.length }))
  const item = view.items[view.index]
  const many = view.items.length > 1

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={item ? item.title : 'Image'}
        onClose={() => setView({ items: [], index: 0 })}
        onClick={e => { if (e.target === dialog.current || e.target.classList.contains('lightbox-stage')) dialog.current.close() }}
        onKeyDown={e => {
          if (!many) return
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {item && (
          <>
            <div className="lightbox-stage">
              <Img key={item.src} src={item.src} alt={item.alt || item.title} eager />
            </div>
            <div className="lightbox-bar">
              <p>
                <strong>{item.title}</strong>
                {item.caption && <span> · {item.caption}</span>}
              </p>
              <div className="lightbox-controls">
                {many && <span className="count">{view.index + 1} / {view.items.length}</span>}
                {many && <button type="button" className="round round-dark" onClick={() => step(-1)} aria-label="Previous image">←</button>}
                {many && <button type="button" className="round round-dark" onClick={() => step(1)} aria-label="Next image">→</button>}
                <button type="button" className="round round-dark" onClick={() => dialog.current.close()} aria-label="Close" autoFocus>✕</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </LightboxContext.Provider>
  )
}
