import { useEffect, useRef, useState } from 'react'
import geo from '../map/geo.js'
import { chapters } from '../data/site.js'
import { useMedia } from './ui.jsx'

// Two atlas plates (Taiwan, Honduras) joined across the Pacific. The rider follows the
// route as the chapters scroll past; flights are drawn as a lighter line.
const S = geo.stops
const at = k => S[k].join(' ')
const LEGS = [
  { air: true, d: `M${at('choluteca')}C566 530 452 528 404 444S318 226 ${at('hsinchu')}` },
  { air: false, d: `M${at('hsinchu')}Q205 160 ${at('taipei')}` },
  { air: false, d: `M${at('taipei')}Q213 177 ${at('hsinchu')}` },
  { air: true, d: `M${at('hsinchu')}C250 104 352 108 400 214S476 300 ${at('sps')}` },
]
const STOPS = {
  choluteca: { name: 'Choluteca', cn: '', nums: '01', href: '#honduras', place: 'hn', plate: 'hn', lx: 0, ly: 22, anchor: 'middle' },
  sps: { name: 'San Pedro Sula', cn: '', nums: '05', href: '#healthcare', place: 'hn', plate: 'hn', lx: 0, ly: 22, anchor: 'middle' },
  hsinchu: { name: 'Hsinchu', cn: '新竹', nums: '02 · 04', href: '#hsinchu', place: 'hsc', plate: 'tw', lx: -10, ly: 22, anchor: 'middle' },
  taipei: { name: 'Taipei', cn: '臺北', nums: '03', href: '#taipei', place: 'tpe', plate: 'tw', lx: 8, ly: 21, anchor: 'start' },
}
const COORDS = {
  choluteca: '13.30° N · 87.19° W', sps: '15.50° N · 88.03° W',
  hsinchu: '24.80° N · 120.97° E', taipei: '25.03° N · 121.56° E',
}
const SPOT_SIDE = { Jiufen: 1, Taroko: 1, Taichung: -1, Alishan: 1, Tainan: -1, Xiaoliuqiu: -1, Kenting: 1 }
const RAIL = ['Choluteca', 'Hsinchu', 'Taipei', 'Hsinchu', 'San Pedro Sula']
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

function Plate({ id, data, dim, compact }) {
  const [x, y, w, h] = data.rect
  const shores = [data.land, ...data.neighbors.map(n => n.d)].join('')
  const lines = data.graticule.map(g => g.axis === 'lon'
    ? { ...g, d: `M${g.x} ${y}V${y + h}`, lx: g.x + 4, ly: y + 13 }
    : { ...g, d: `M${x} ${g.y}H${x + w}`, lx: x + 5, ly: g.y - 4 })
  return (
    <g className={`plate${dim ? ' is-dim' : ''}`}>
      <rect className="plate-sea" x={x} y={y} width={w} height={h} />
      <g clipPath={`url(#clip-${id})`}>
        {lines.map(g => <path key={g.label} className="grat" d={g.d} />)}
        {!compact && [16, 10.5, 5].map(sw => (
          <g key={sw} className="waterline">
            <path d={shores} strokeWidth={sw} className="wl-line" />
            <path d={shores} strokeWidth={sw - 1.6} className="wl-gap" />
          </g>
        ))}
        {data.neighbors.map(n => <path key={n.code} d={n.d} className="nb" />)}
        <path d={data.land} className="land" />
        {!compact && lines.map(g => <text key={g.label} className="grat-label" x={g.lx} y={g.ly}>{g.label}</text>)}
      </g>
      <rect className="plate-edge" x={x} y={y - 1} width={w} height={3} />
    </g>
  )
}

const NB_NAMES = { GTM: 'Guatemala', SLV: 'El Salvador', NIC: 'Nicaragua', BLZ: 'Belize' }
const NB_NUDGE = { GTM: [-8, 0], SLV: [0, 6], NIC: [10, 20], BLZ: [6, 6] }

export default function RouteMap({ chaptersRef }) {
  const compact = useMedia('(max-width: 859px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const [active, setActive] = useState(0)
  const stage = useRef(null)
  const legs = useRef([])
  const done = useRef([])
  const rider = useRef(null)
  const flip = useRef(null)
  const plane = useRef(null)

  useEffect(() => {
    const arts = [...chaptersRef.current.querySelectorAll('[data-chapter]')]
    const lens = legs.current.map(p => p.getTotalLength())
    done.current.forEach((p, j) => { p.style.strokeDasharray = `${lens[j % LEGS.length]} 99999` })
    let cur = null, target = 0, raf = 0, last = -1

    const draw = s => {
      const k = Math.min(Math.floor(s), LEGS.length - 1)
      const f = s - k
      done.current.forEach((p, j) => {
        const leg = j % LEGS.length
        const frac = leg < k ? 1 : leg > k ? 0 : f
        p.style.strokeDashoffset = lens[leg] * (1 - frac)
      })
      const path = legs.current[k], L = lens[k], air = LEGS[k].air
      const look = air ? (f < 0.5 ? 0.03 : 0.97) : Math.min(0.99, Math.max(0.01, f))
      const pos = path.getPointAtLength(air ? (f < 0.5 ? 0 : L) : f * L)
      const a = path.getPointAtLength(Math.max(0, look * L - 3))
      const b = path.getPointAtLength(Math.min(L, look * L + 3))
      const left = b.x - a.x < 0
      let tilt = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI
      if (left) tilt = tilt > 0 ? tilt - 180 : tilt + 180
      tilt = Math.max(-6, Math.min(6, tilt))
      const show = air ? (f < 0.5 ? 1 - smooth(0, 0.12, f) : smooth(0.88, 1, f)) : 1
      rider.current.setAttribute('transform', `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) rotate(${tilt.toFixed(2)})`)
      flip.current.setAttribute('transform', left ? 'scale(-1 1)' : 'scale(1 1)')
      rider.current.style.opacity = show
      if (air && f > 0.001 && f < 0.999) {
        const q = path.getPointAtLength(f * L)
        plane.current.setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`)
        plane.current.style.opacity = 1 - show
      } else plane.current.style.opacity = 0
    }

    const measure = () => {
      const top = compact ? stage.current.getBoundingClientRect().bottom : 0
      const mid = (top + window.innerHeight) / 2
      const c = arts.map(el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 })
      if (mid <= c[0]) return 0
      if (mid >= c[c.length - 1]) return c.length - 1
      let i = 0
      while (mid > c[i + 1]) i++
      return i + smooth(0.22, 0.78, (mid - c[i]) / (c[i + 1] - c[i]))
    }

    const tick = () => {
      raf = 0
      cur = cur === null || reduced ? target : cur + (target - cur) * 0.14
      if (Math.abs(target - cur) < 0.0006) cur = target
      draw(cur)
      if (cur !== target) raf = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      target = measure()
      if (reduced) target = Math.round(target)
      const idx = Math.round(target)
      if (idx !== last) { last = idx; setActive(idx) }
      if (!raf) raf = requestAnimationFrame(tick)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [chaptersRef, compact, reduced])

  const ch = chapters[active]
  const activePlate = STOPS[ch.stop].plate
  const k = compact ? 2.3 : 1
  const RH = compact ? 124 : 70
  const RW = RH * 1379 / 1141
  const num = String(active + 1).padStart(2, '0')

  return (
    <div className={`map${compact ? ' is-compact' : ''}`} ref={stage} data-place={ch.place}>
      <div className="map-frame">
        <svg viewBox={compact ? '0 92 1000 548' : '0 0 1000 720'} role="img" aria-labelledby="map-title map-desc">
          <title id="map-title">Route map: Honduras to Taiwan and back</title>
          <desc id="map-desc">Choluteca, Honduras, 2018 to 2021. Hsinchu, Taiwan, 2021. Taipei, summer 2022. Hsinchu, 2022 to 2023. San Pedro Sula, Honduras, since 2025.</desc>
          <defs>
            {Object.entries(geo.plates).map(([id, p]) => (
              <clipPath id={`clip-${id}`} key={id}><rect x={p.rect[0]} y={p.rect[1]} width={p.rect[2]} height={p.rect[3]} /></clipPath>
            ))}
          </defs>

          <Plate id="tw" data={geo.plates.tw} dim={activePlate !== 'tw'} compact={compact} />
          <Plate id="hn" data={geo.plates.hn} dim={activePlate !== 'hn'} compact={compact} />

          <g aria-hidden="true" className="map-names">
            <g className={activePlate !== 'tw' ? 'is-dim' : ''}>
              <text className="country" x="196" y="336" textAnchor="middle">TAIWAN</text>
              <text className="country country-cn" x="196" y={compact ? 372 : 356} textAnchor="middle">臺灣</text>
              {!compact && <text className="water" transform="translate(46 372) rotate(-90)" textAnchor="middle">Taiwan Strait</text>}
              {!compact && <text className="water" transform="translate(330 470) rotate(90)" textAnchor="middle">Philippine Sea</text>}
            </g>
            <g className={activePlate !== 'hn' ? 'is-dim' : ''}>
              <text className="country" x="712" y="372" textAnchor="middle">HONDURAS</text>
              {!compact && <text className="water" x="860" y="214" textAnchor="middle">Caribbean Sea</text>}
              {!compact && <text className="water" x="520" y="532" textAnchor="middle">Pacific Ocean</text>}
              {!compact && geo.plates.hn.neighbors.filter(n => NB_NAMES[n.code]).map(n => (
                <text key={n.code} className="nb-label" x={n.x + NB_NUDGE[n.code][0]} y={n.y + NB_NUDGE[n.code][1]} textAnchor="middle">{NB_NAMES[n.code].toUpperCase()}</text>
              ))}
            </g>
            {!compact && <text className="gutter-label" transform="translate(406 342) rotate(-90)" textAnchor="middle">Pacific Ocean · ≈14,500 km</text>}
          </g>

          <g aria-hidden="true">
            {LEGS.map((l, j) => <path key={j} ref={el => { legs.current[j] = el }} d={l.d} className={`route-ahead${l.air ? ' is-air' : ''}`} />)}
            {LEGS.map((l, j) => <path key={`h${j}`} ref={el => { done.current[j] = el }} d={l.d} className={`route-halo${l.air ? ' is-air' : ''}`} />)}
            {LEGS.map((l, j) => <path key={`d${j}`} ref={el => { done.current[j + LEGS.length] = el }} d={l.d} className={`route-done${l.air ? ' is-air' : ''}`} />)}
          </g>

          {!compact && (
            <g className="spots" aria-hidden="true">
              {Object.entries(geo.spots).map(([name, [x, y]]) => (
                <g key={name}>
                  <circle cx={x} cy={y} r="3" />
                  <text x={x + SPOT_SIDE[name] * 7} y={y + 3.5} textAnchor={SPOT_SIDE[name] > 0 ? 'start' : 'end'}>{name}</text>
                </g>
              ))}
            </g>
          )}

          {Object.entries(STOPS).map(([key, st]) => {
            const [x, y] = S[key]
            const on = ch.stop === key
            return (
              <a key={key} href={st.href} className={`stop${on ? ' is-active' : ''}`} data-place={st.place} aria-label={`${st.name}, chapter ${st.nums}`}>
                <circle className="stop-hit" cx={x} cy={y} r={20 * Math.min(k, 1.6)} />
                {on && <circle key={active} className="stop-ring" cx={x} cy={y} r={7 * k} />}
                <circle className="stop-dot" cx={x} cy={y} r={6 * k} />
                <text className="stop-label" x={x + st.lx * k} y={y + st.ly * k} textAnchor={st.anchor}>
                  {!compact && <tspan className="stop-num">{st.nums} </tspan>}
                  {st.name.toUpperCase()}{!compact && st.cn ? ` ${st.cn}` : ''}
                </text>
              </a>
            )
          })}

          <g ref={plane} className="plane" style={{ opacity: 0 }} aria-hidden="true">
            <circle r={5.5 * k} className="plane-halo" />
            <circle r={3.2 * k} className="plane-dot" />
          </g>
          <g ref={rider} className="rider" aria-hidden="true">
            <g ref={flip}>
              <ellipse cx="0" cy="0" rx={RW * 0.36} ry={RH * 0.05} className="rider-shadow" />
              <image href="/frames/rider-cutout.webp" x={-RW / 2} y={-RH * 0.965} width={RW} height={RH} />
            </g>
          </g>
        </svg>

        {!compact && (
          <>
            <div className="map-legend" aria-live="polite">
              <p className="legend-num"><span>{num}</span> / 05</p>
              <p className="legend-place" key={active}>{ch.where}</p>
              <p className="legend-meta">{COORDS[ch.stop]} · {ch.when}</p>
            </div>
            <div className="map-rail">
              <ol>
                {chapters.map((c, i) => (
                  <li key={c.id} data-place={c.place}>
                    <a href={`#${c.id}`} aria-current={i === active ? 'step' : undefined} aria-label={`${String(i + 1).padStart(2, '0')}: ${RAIL[i]}`}>
                      <span className="rail-n">0{i + 1}</span>
                      <span className="rail-t">{RAIL[i]}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <p className="map-key" aria-hidden="true">
                <span><i className="key-done" />Travelled</span>
                <span><i className="key-ahead" />Ahead</span>
                <span><i className="key-air" />Flight</span>
                <span><i className="key-spot" />Places I photographed</span>
              </p>
            </div>
          </>
        )}
      </div>
      {compact && (
        <p className="map-caption" aria-live="polite"><b>{num}</b> / 05 · {ch.where} · {ch.when}</p>
      )}
    </div>
  )
}
