import { useSearchParams } from 'react-router-dom'
import { photoNo, photos, series } from '../data/site.js'
import { Img, PicNo, useLang, useMedia } from '../components/ui.jsx'
import sizes from '../data/imageSizes.js'
import { useLightbox } from '../components/Lightbox.jsx'
import Cover from '../components/Cover.jsx'

// Filter chips: every place with photos, most photographed first
const counts = photos.reduce((m, p) => (p.place ? { ...m, [p.place]: (m[p.place] || 0) + 1 } : m), {})
const PLACES = ['All', ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])]
const asItems = list => list.map(p => ({ src: p.src, title: p.title, caption: p.where || p.place || '', no: photoNo.get(p.src) }))

export default function Photography() {
  const [params, setParams] = useSearchParams()
  const place = PLACES.includes(params.get('place')) ? params.get('place') : 'All'
  const shown = place === 'All' ? photos : photos.filter(p => p.place === place)
  const open = useLightbox()
  const { t } = useLang()
  const items = asItems(shown)
  const wide = useMedia('(min-width: 1120px)')
  const mid = useMedia('(min-width: 560px)')
  const n = wide ? 3 : mid ? 2 : 1
  // Fill the shortest column next, so reading order (favourites first) runs across the top rows.
  const columns = Array.from({ length: n }, () => ({ h: 0, list: [] }))
  shown.forEach((p, i) => {
    const [w, h] = sizes[p.src] || [4, 3]
    const col = columns.reduce((a, b) => (b.h < a.h ? b : a))
    col.list.push({ p, i })
    col.h += h / w + 0.1
  })

  return (
    <>
      <Cover>
      <section className="container page-head" aria-labelledby="photo-title">
        <p className="kicker">{t("Photography")}</p>
        <h1 id="photo-title">{t("Photographs from Taiwan and further afield")}</h1>
        <p className="lede">{t("Night markets, mountain railways and a lot of coastline in Taiwan, mostly reached by scooter. New York in spring, trips to Spain, Japan, Indonesia and Panama, and home in Honduras. My favorites come first.")}</p>
      </section>
      </Cover>

      {series.map(s => {
        const list = asItems(s.items)
        return (
          <section key={s.id} className="series" aria-labelledby={`series-${s.id}`}>
            <div className="container series-head">
              <h2 id={`series-${s.id}`} className="h3">{t(s.title)}</h2>
              <p>{t(s.note)}</p>
            </div>
            <ul className="container-wide series-row">
              {list.map((c, i) => (
                <li key={c.src}>
                  <button type="button" onClick={() => open(list, i)} aria-label={`${t('Enlarge')}: ${c.title}`}>
                    <Img src={c.src} alt={c.title} sizes="(min-width: 760px) 600px, 90vw" /><PicNo n={c.no} />
                  </button>
                  <span>{c.title}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <section className="container gallery" aria-labelledby="all-title">
        <h2 id="all-title" className="h3 gallery-title">{t("Everything")}</h2>
        <div className="filters" role="group" aria-label={t("Filter by place")}>
          {PLACES.map(p => (
            <button key={p} type="button" aria-pressed={place === p} onClick={() => setParams(p === 'All' ? {} : { place: p }, { replace: true, preventScrollReset: true })}>
              {t(p)}<span className="filter-count">{p === 'All' ? photos.length : counts[p]}</span>
            </button>
          ))}
        </div>
        <div className="masonry" style={{ '--cols': n }}>
          {columns.map((col, c) => (
            <ul key={c}>
              {col.list.map(({ p, i }) => (
                <li key={p.src}>
                  <button type="button" onClick={() => open(items, i)} aria-label={`${t('Enlarge')}: ${p.title}`}>
                    <Img src={p.src} alt={p.title} sizes="(min-width: 1120px) 400px, (min-width: 560px) 50vw, 100vw" /><PicNo n={photoNo.get(p.src)} />
                  </button>
                  <p className="photo-cap">{p.title}{(p.where || p.place) && <span>{t(p.where || p.place)}</span>}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>
    </>
  )
}
