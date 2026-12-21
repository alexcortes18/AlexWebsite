import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { chapters, hero } from '../data/site.js'
import { Chip, Img, PicNo, useLang } from '../components/ui.jsx'
import RouteMap from '../components/RouteMap.jsx'
import Cover from '../components/Cover.jsx'
import { useLightbox } from '../components/Lightbox.jsx'

const NEXT = [
  { to: '/work', kicker: 'Work', title: 'Reports, models and assistants', text: 'Five projects from my current role, each labeled with its real stage.', img: '/work/cpt/after.webp', shot: true },
  { to: '/about', kicker: 'About', title: 'Engineer, student, teacher', text: 'Factory floors in Honduras, a master’s in Hsinchu, and how I work.', img: '/about/portrait.webp', pos: '50% 22%' },
  { to: '/photography', kicker: 'Photography', title: 'Four years with a camera', text: 'Taiwan from a 125 cc scooter, New York in spring, and home.', img: '/frames/fav/alishan-train.webp' },
]

// The photo stack from the first version of the site: hover one to lift it, click to enlarge.
const STACK = [
  { no: 'S1', src: '/frames/dongmen.webp', title: 'Taipei after dark', cls: 'print-main' },
  { no: 'S2', src: '/frames/helmet-ride.webp', title: 'On two wheels', cls: 'print-scooter' },
  { no: 'S3', src: '/frames/dorm_view.webp', title: 'Hsinchu', cls: 'print-campus' },
  { no: 'S4', src: '/frames/ig-coast.webp', title: 'Taiwan’s coast', cls: 'print-coast' },
  { no: 'S5', src: '/frames/falls.webp', title: 'Pulhapanzak, Honduras', cls: 'print-home' },
]

function PhotoStack() {
  const open = useLightbox()
  const { t } = useLang()
  const [front, setFront] = useState(null)
  return (
    <div className="stack" role="group" aria-label={t("A few moments from Honduras and Taiwan")}>
      {STACK.map((p, i) => (
        <figure key={p.src} className={`print ${p.cls}${front === i ? ' is-front' : ''}`} style={{ '--i': i }} onMouseEnter={() => setFront(i)}>
          <button type="button" onClick={() => open(STACK, i)} onFocus={() => setFront(i)} aria-label={`${t('Enlarge')}: ${t(p.title)}`}>
            <Img src={p.src} alt={t(p.title)} eager={i < 2} /><PicNo n={p.no} />
          </button>
          <figcaption>{t(p.title)}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Chapter({ c, i }) {
  const n = String(i + 1).padStart(2, '0')
  const { t } = useLang()
  return (
    <article id={c.id} data-chapter data-place={c.place} className="chapter" aria-labelledby={`${c.id}-title`}>
      <div className="chapter-inner">
        <p className="chapter-num"><span>{n}</span> / 05</p>
        <p className="kicker">{t(c.where)} · {t(c.when)}</p>
        <h3 id={`${c.id}-title`} className="h2">{t(c.title)}</h3>
        <p className="chapter-body">{t(c.body)}</p>
        <p className="took"><span>{t('What I took from it')}</span>{t(c.took)}</p>
        {c.shot ? (
          <figure className="chapter-shot">
            <div className="mat"><Img className="shot" src={c.image} alt={t(c.caption)} /></div>
            <figcaption>{t(c.caption)}</figcaption>
          </figure>
        ) : (
          <figure className="chapter-photo">
            <Img src={c.image} alt={t(c.caption)} style={c.focus ? { objectPosition: c.focus } : undefined} />
            <figcaption>{t(c.caption)}</figcaption>
          </figure>
        )}
        {c.link && <Link className="link-arrow" to={c.link[0]}>{t(c.link[1])} <span aria-hidden="true">→</span></Link>}
      </div>
    </article>
  )
}

export default function Journey() {
  const chaptersRef = useRef(null)
  const { t, lang } = useLang()
  return (
    <>
      <Cover>
      <section className="container hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <p className="kicker">{t(hero.kicker)}</p>
          <h1 id="hero-title" className="display">Alejandro<br />Cortés{lang === 'zh' && <span className="display-cn" lang="zh-Hant-TW">歌泰茲</span>}</h1>
          <p className="lede">{t(hero.lede)}</p>
          <div className="actions">
            <Link className="btn btn-primary" to="/work">{t("See selected work")}</Link>
            <a className="link-arrow" href="#route">{t('Follow the route')} <span aria-hidden="true">↓</span></a>
          </div>
          <ul className="proof" aria-label={t("Current projects")}>
            {hero.proof.map(([chip, text]) => <li key={text}><Chip>{chip}</Chip><span>{t(text)}</span></li>)}
          </ul>
        </div>
        <PhotoStack />
        <dl className="facts">
          {hero.facts.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}
        </dl>
      </section>
      </Cover>

      <section id="route" className="route-section" aria-labelledby="route-title">
        <header className="container route-head">
          <p className="kicker">{t("The route · 2018 to today")}</p>
          <h2 id="route-title">{t("Honduras, Taiwan, and back")}</h2>
          <p className="lede">{t("Five stops, about 14,500 km apart at the widest. Scroll and the scooter follows.")}</p>
        </header>
        <div className="container-wide route">
          <div className="route-stage"><RouteMap chaptersRef={chaptersRef} /></div>
          <div className="chapters" ref={chaptersRef}>
            {chapters.map((c, i) => <Chapter key={c.id} c={c} i={i} />)}
          </div>
        </div>
      </section>

      <section className="container next" aria-labelledby="next-title">
        <p className="kicker">{t("Keep exploring")}</p>
        <h2 id="next-title">{t("Where to next")}</h2>
        <ul className="next-grid">
          {NEXT.map(n => (
            <li key={n.to}>
              <Link to={n.to} className="next-card">
                <span className={n.shot ? 'next-img mat' : 'next-img'}><Img src={n.img} alt="" className={n.shot ? 'shot' : undefined} style={n.pos ? { objectPosition: n.pos } : undefined} /></span>
                <span className="kicker">{t(n.kicker)}</span>
                <span className="next-title">{t(n.title)}</span>
                <span className="next-text">{t(n.text)}</span>
                <span className="link-arrow" aria-hidden="true">{t('Open')} <span>→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
