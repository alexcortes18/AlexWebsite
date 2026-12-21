import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { chapters, hero } from '../data/site.js'
import { Chip, Img } from '../components/ui.jsx'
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
  { src: '/frames/dongmen.webp', title: 'Taipei after dark', cls: 'print-main' },
  { src: '/frames/helmet-ride.webp', title: 'On two wheels', cls: 'print-scooter' },
  { src: '/frames/dorm_view.webp', title: 'Hsinchu', cls: 'print-campus' },
  { src: '/frames/ig-coast.webp', title: 'Taiwan’s coast', cls: 'print-coast' },
  { src: '/frames/falls.webp', title: 'Pulhapanzak, Honduras', cls: 'print-home' },
]

function PhotoStack() {
  const open = useLightbox()
  const [front, setFront] = useState(null)
  return (
    <div className="stack" role="group" aria-label="A few moments from Honduras and Taiwan">
      {STACK.map((p, i) => (
        <figure key={p.src} className={`print ${p.cls}${front === i ? ' is-front' : ''}`} style={{ '--i': i }} onMouseEnter={() => setFront(i)}>
          <button type="button" onClick={() => open(STACK, i)} onFocus={() => setFront(i)} aria-label={`Enlarge: ${p.title}`}>
            <Img src={p.src} alt={p.title} eager={i < 2} />
          </button>
          <figcaption>{p.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Chapter({ c, i }) {
  const n = String(i + 1).padStart(2, '0')
  return (
    <article id={c.id} data-chapter data-place={c.place} className="chapter" aria-labelledby={`${c.id}-title`}>
      <div className="chapter-inner">
        <p className="chapter-num"><span>{n}</span> / 05</p>
        <p className="kicker">{c.where} · {c.when}</p>
        <h3 id={`${c.id}-title`} className="h2">{c.title}</h3>
        <p className="chapter-body">{c.body}</p>
        <p className="took"><span>What I took from it</span>{c.took}</p>
        {c.shot ? (
          <figure className="chapter-shot">
            <div className="mat"><Img className="shot" src={c.image} alt={c.caption} /></div>
            <figcaption>{c.caption}</figcaption>
          </figure>
        ) : (
          <figure className="chapter-photo">
            <Img src={c.image} alt={c.caption} style={c.focus ? { objectPosition: c.focus } : undefined} />
            <figcaption>{c.caption}</figcaption>
          </figure>
        )}
        {c.link && <Link className="link-arrow" to={c.link[0]}>{c.link[1]} <span aria-hidden="true">→</span></Link>}
      </div>
    </article>
  )
}

export default function Journey() {
  const chaptersRef = useRef(null)
  return (
    <>
      <Cover>
      <section className="container hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <p className="kicker">{hero.kicker}</p>
          <h1 id="hero-title" className="display">Alejandro<br />Cortés</h1>
          <p className="lede">{hero.lede}</p>
          <div className="actions">
            <Link className="btn btn-primary" to="/work">See selected work</Link>
            <a className="link-arrow" href="#route">Follow the route <span aria-hidden="true">↓</span></a>
          </div>
          <ul className="proof" aria-label="Current projects">
            {hero.proof.map(([chip, text]) => <li key={text}><Chip>{chip}</Chip><span>{text}</span></li>)}
          </ul>
        </div>
        <PhotoStack />
        <dl className="facts">
          {hero.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
      </Cover>

      <section id="route" className="route-section" aria-labelledby="route-title">
        <header className="container route-head">
          <p className="kicker">The route · 2018 to today</p>
          <h2 id="route-title">Honduras, Taiwan, and back</h2>
          <p className="lede">Five stops, about 14,500 km apart at the widest. Scroll and the scooter follows.</p>
        </header>
        <div className="container-wide route">
          <div className="route-stage"><RouteMap chaptersRef={chaptersRef} /></div>
          <div className="chapters" ref={chaptersRef}>
            {chapters.map((c, i) => <Chapter key={c.id} c={c} i={i} />)}
          </div>
        </div>
      </section>

      <section className="container next" aria-labelledby="next-title">
        <p className="kicker">Keep exploring</p>
        <h2 id="next-title">Where to next</h2>
        <ul className="next-grid">
          {NEXT.map(n => (
            <li key={n.to}>
              <Link to={n.to} className="next-card">
                <span className={n.shot ? 'next-img mat' : 'next-img'}><Img src={n.img} alt="" className={n.shot ? 'shot' : undefined} style={n.pos ? { objectPosition: n.pos } : undefined} /></span>
                <span className="kicker">{n.kicker}</span>
                <span className="next-title">{n.title}</span>
                <span className="next-text">{n.text}</span>
                <span className="link-arrow" aria-hidden="true">Open <span>→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
