import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { LightboxProvider } from './components/Lightbox.jsx'
import Journey from './pages/Journey.jsx'
import Work from './pages/Work.jsx'
import About from './pages/About.jsx'
import Photography from './pages/Photography.jsx'
import { titles } from './data/site.js'
import { ThemeProvider } from './components/ui.jsx'

function useRouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const [title, description] = titles[pathname] || titles['/']
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [pathname])

  useEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

export default function App() {
  useRouteEffects()
  return (
    <ThemeProvider>
    <LightboxProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route index element={<Journey />} />
          <Route path="work" element={<Work />} />
          <Route path="about" element={<About />} />
          <Route path="photography" element={<Photography />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </LightboxProvider>
    </ThemeProvider>
  )
}
