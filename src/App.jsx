import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { LightboxProvider } from './components/Lightbox.jsx'
import Journey from './pages/Journey.jsx'
import Work from './pages/Work.jsx'
import About from './pages/About.jsx'
import Photography from './pages/Photography.jsx'
import Admin from './pages/Admin.jsx'
import { titles } from './data/site.js'
import { ThemeProvider, useLang } from './components/ui.jsx'

function useRouteEffects() {
  const { pathname, hash } = useLocation()
  const { t, lang } = useLang()

  useEffect(() => {
    const [title, description] = titles[pathname] || titles['/']
    document.title = t(title)
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(description))
  }, [pathname, t, lang])

  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

function SkipLink() {
  const { t } = useLang()
  return <a className="skip" href="#main">{t('Skip to content')}</a>
}

export default function App() {
  useRouteEffects()
  return (
    <ThemeProvider>
    <LightboxProvider>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route index element={<Journey />} />
          <Route path="work" element={<Work />} />
          <Route path="about" element={<About />} />
          <Route path="photography" element={<Photography />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </LightboxProvider>
    </ThemeProvider>
  )
}
