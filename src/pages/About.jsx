import { Link } from 'react-router-dom'
import { toolkit } from '../data/site.js'
import { Img, useLang } from '../components/ui.jsx'
import { useLightbox } from '../components/Lightbox.jsx'
import Cover from '../components/Cover.jsx'

const honduras = [
  { src: '/about/alexhigh.webp', title: 'On a production floor', caption: 'Honduras', cls: 'tall' },
  { src: '/about/choluteca_panel.webp', title: 'A control panel', caption: 'Industrial automation' },
  { src: '/about/green_meters.webp', title: 'Power meters', caption: 'The data behind the billing reports' },
  { src: '/about/speedvariators.webp', title: 'Speed variators', caption: 'Motor control on a production line', cls: 'wide' },
]
const taiwan = [
  { src: '/about/alex_tainan.webp', title: 'Presenting at TAAI 2022', caption: 'Our paper on document summarization', cls: 'wide' },
  { src: '/about/alex_suit.webp', title: 'With my thesis', caption: 'NTHU, 2023', cls: 'tall' },
  { src: '/about/brain_class.webp', title: 'EEG course project', caption: 'Emotion classification from brain signals' },
  { src: '/about/diploma.webp', title: 'Diploma day', caption: 'National Tsing Hua University' },
  { src: '/about/nthu_picnic.webp', title: 'A campus picnic', caption: 'NTHU' },
  { src: '/about/taroko.webp', title: 'Taroko Gorge', caption: 'Hualien' },
  { src: '/about/nthu_library.webp', title: 'NTHU campus', caption: 'Hsinchu' },
]

function Mosaic({ items, label }) {
  const open = useLightbox()
  const { t } = useLang()
  return (
    <ul className="mosaic" aria-label={t(label)}>
      {items.map((it, i) => (
        <li key={it.src} className={it.cls}>
          <button type="button" onClick={() => open(items, i)} aria-label={`${t('Enlarge')}: ${t(it.title)}`}>
            <Img src={it.src} alt={t(it.title)} />
          </button>
          <span className="mosaic-cap">{t(it.title)}</span>
        </li>
      ))}
    </ul>
  )
}

export default function About() {
  const { t } = useLang()
  return (
    <>
      <Cover side="right">
      <section className="container about-hero" aria-labelledby="about-title">
        <figure className="about-portrait">
          <Img src="/about/portrait.webp" alt={t("Portrait of Alejandro Cortés")} eager fetchpriority="high" />
        </figure>
        <div className="about-intro">
          <p className="kicker">{t("About me")}</p>
          <h1 id="about-title">{t("From factory floors to clinical data.")}</h1>
          <p className="lede">{t("I’m Alex Cortés, an engineer from San Pedro Sula, Honduras. I trained in mechatronics, lived in Taiwan for four years, and now work in Honduras on data and AI for healthcare. I like tracing a system from its inputs to the people who use it.")}</p>
          <dl className="about-facts">
            <div><dt>{t("From")}</dt><dd>{t("San Pedro Sula, Honduras")}</dd></div>
            <div><dt>{t("Education")}</dt><dd>{t('M.S. Information Systems and Applications, National Tsing Hua University (GPA 4.27/4.3)')}<br />{t('B.S. Mechatronics Engineering, UNITEC, magna cum laude')}</dd></div>
            <div><dt>{t("Taiwan")}</dt><dd>{t("Four years · work permit")}</dd></div>
            <div><dt>{t("Languages")}</dt><dd>{t("Spanish (native) · English (fluent) · Mandarin (basic, still learning)")}</dd></div>
          </dl>
        </div>
      </section>
      </Cover>

      <section className="container split" aria-labelledby="hn-title">
        <div className="split-text">
          <p className="kicker">{t("Honduras · 2018–2021")}</p>
          <h2 id="hn-title">{t("Engineering at home")}</h2>
          <div className="prose">
            <p>{t("Honduras is home. I studied mechatronics at UNITEC and graduated magna cum laude. I liked seeing mechanics, electronics and programming come together in one system, and at Ingea, an industrial automation company, I saw it on real production lines.")}</p>
            <ul className="ticks">
              <li>{t("Migrated a cement-block line to a new PLC with an HMI.")}</li>
              <li>{t("Built PLC control for a textile roller.")}</li>
              <li>{t("Deployed Schneider Power Monitoring Expert: meters feeding a SQL database, with dashboards and billing reports on top.")}</li>
            </ul>
          </div>
          <aside className="callout">
            <p className="callout-title">{t("Where data started for me")}</p>
            <p>{t("Energy meters. A billing report is only useful if people trust where its numbers come from, and that still shapes how I build reports today.")}</p>
          </aside>
        </div>
        <Mosaic items={honduras} label="Engineering in Honduras" />
      </section>

      <section className="container split split-flip" aria-labelledby="tw-title">
        <div className="split-text">
          <p className="kicker">{t("Taiwan · 2021–2025")}</p>
          <h2 id="tw-title">{t("Study and life in Taiwan")}</h2>
          <div className="prose">
            <p>{t("In 2021 I moved to Hsinchu for a master’s at National Tsing Hua University, in the IDEA Lab, where I moved into machine learning and NLP. I was a teaching assistant for Advanced Database Systems, wrote my thesis on detecting bias in product reviews, and coauthored a TAAI 2022 paper on document summarization.")}</p>
            <p>{t("In the summer of 2022 I interned as a data engineer at IBM Taiwan. After graduating I taught English in Hsinchu and Zhubei. Teaching taught me to find another way in when an explanation doesn’t click.")}</p>
            <p>{t("Taiwan became a second home: friends, campus picnics, evenings looking out from my dorm, and weekends on the road.")}</p>
          </div>
        </div>
        <Mosaic items={taiwan} label="Study and life in Taiwan" />
      </section>

      <section className="container toolkit" aria-labelledby="tools-title">
        <p className="kicker">{t("Toolkit")}</p>
        <h2 id="tools-title">{t("What I work with")}</h2>
        <dl>
          {toolkit.map(([area, tools]) => (
            <div key={area}>
              <dt>{t(area)}</dt>
              <dd><ul>{tools.map(x => <li key={x}>{t(x)}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container photo-teaser" aria-labelledby="photo-title">
        <div className="teaser-text">
          <p className="kicker">{t("Outside work")}</p>
          <h2 id="photo-title">{t("A camera and a 125 cc scooter")}</h2>
          <p className="lede">{t("I explore Taiwan with a camera, sometimes on a scooter. My favorite trip was a solo ride of more than 800 km along the west coast. The photos on this site are mine.")}</p>
          <Link className="btn btn-outline" to="/photography">{t("See the photographs")}</Link>
        </div>
        <div className="teaser-photos" aria-hidden="true">
          <Img src="/frames/taroko.webp" alt="" />
          <Img src="/frames/fav/alishan-train.webp" alt="" style={{ objectPosition: '28% 50%' }} />
          <Img src="/frames/fav/hsinchu-sunset.webp" alt="" />
        </div>
      </section>
    </>
  )
}
