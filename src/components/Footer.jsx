import { useEffect, useState } from 'react'
import { person } from '../data/site.js'
import { useLang } from './ui.jsx'

const clock = (date, timeZone) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(date)

export default function Footer() {
  const [now, setNow] = useState(() => new Date())
  const { t, lang } = useLang()
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 20000)
    return () => clearInterval(t)
  }, [])

  return (
    <footer className="site-footer" id="contact">
      <section className="contact-band" aria-labelledby="contact-title">
        <div className="container contact-grid">
          <div>
            <p className="kicker">{t("Contact")}</p>
            <h2 id="contact-title" className="h1">{t("Let’s talk.")}</h2>
            <p className="lede">{t("Any questions? Reach me at")} <a href={`mailto:${person.email}`}>{person.email}</a>{lang === 'zh' ? '。' : '.'} {t("I’m open to data and AI roles, especially in Taiwan, where I hold a work permit.")}</p>
          </div>
          <div className="contact-side">
            <a className="btn btn-primary btn-lg" href={`mailto:${person.email}`}>{person.email}</a>
            <a className="btn btn-outline" href={person.cv} download>{t("Download CV (PDF)")}</a>
            <dl className="clocks" aria-label={t("Local time")}>
              <div><dt>{t("San Pedro Sula")}</dt><dd><time>{clock(now, 'America/Tegucigalpa')}</time></dd></div>
              <div><dt>{t("Taipei")}</dt><dd><time>{clock(now, 'Asia/Taipei')}</time></dd></div>
            </dl>
          </div>
        </div>
      </section>
      <div className="container footer-row">
        <p>© {now.getFullYear()} Alejandro Cortés</p>
        <ul>
          <li><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={person.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={`mailto:${person.email}`}>{t("Email")}</a></li>
          <li><a href={person.cv} download>{t("CV")}</a></li>
        </ul>
      </div>
    </footer>
  )
}
