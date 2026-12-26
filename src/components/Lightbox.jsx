import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Img, PicNo, useLang } from './ui.jsx'
import { toggleMark, useAdmin } from './admin.js'

const LightboxContext = createContext(() => {})
export const useLightbox = () => useContext(LightboxContext)

// One shared <dialog> for every enlargeable image: open(items, index).
export function LightboxProvider({ children }) {
  const dialog = useRef(null)
  const { t } = useLang()
  const [view, setView] = useState({ items: [], index: 0 })
  const { admin, marks } = useAdmin()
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
        aria-label={item ? t(item.title) : t('Image')}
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
              <Img key={item.src} src={item.src} alt={t(item.alt || item.title)} sizes="100vw" eager />
            </div>
            <div className="lightbox-bar">
              <p>
                <PicNo n={item.no} /><strong>{t(item.title)}</strong>
                {item.caption && <span> · {t(item.caption)}</span>}
              </p>
              <div className="lightbox-controls">
                {admin && item.no && (
                  <button type="button" className={`lb-mark${marks.includes(String(item.no)) ? ' is-on' : ''}`} aria-pressed={marks.includes(String(item.no))} onClick={() => toggleMark(item.no)}>
                    {marks.includes(String(item.no)) ? 'Marked to drop' : 'Mark to drop'}
                  </button>
                )}
                {many && <span className="count">{view.index + 1} / {view.items.length}</span>}
                {many && <button type="button" className="round round-dark" onClick={() => step(-1)} aria-label={t("Previous image")}>←</button>}
                {many && <button type="button" className="round round-dark" onClick={() => step(1)} aria-label={t("Next image")}>→</button>}
                <button type="button" className="round round-dark" onClick={() => dialog.current.close()} aria-label={t("Close")} autoFocus>✕</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </LightboxContext.Provider>
  )
}
