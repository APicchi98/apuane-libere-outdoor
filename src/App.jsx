import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Sezione from './pages/Sezione.jsx'
import Ideali from './pages/Ideali.jsx'
import Associati from './pages/Associati.jsx'
import Calendario from './pages/Calendario.jsx'
import Gara from './pages/Gara.jsx'
import Uscita from './pages/Uscita.jsx'
// Merchandising: pagina pronta ma nascosta. Per mostrarla, rimetti l'import, la Route qui sotto,
// la voce nel menu (components/Navbar.jsx) e quella in data/pagine.js.
// import Merchandising from './pages/Merchandising.jsx'
import Contatti from './pages/Contatti.jsx'
import Record from './pages/Record.jsx'
import { Privacy, Cookie, NoteLegali } from './pages/Legale.jsx'
import Statistiche from './components/Statistiche.jsx'
import NotFound from './pages/NotFound.jsx'
import { sezioni } from './data/disciplines.js'
import { eventi } from './data/eventi.js'
import useRivela from './useRivela.js'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        const piano = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: piano ? 'auto' : 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Cambio di pagina: una dissolvenza breve, e chi usa tastiera o lettore di schermo riparte dal contenuto nuovo.
function CambioPagina() {
  const { pathname } = useLocation()
  const prima = useRef(pathname)
  useRivela(pathname)
  useEffect(() => {
    if (prima.current === pathname) return
    prima.current = pathname
    const main = document.getElementById('contenuto')
    main.focus({ preventScroll: true })
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) main.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a href="#contenuto" className="skip">
        Vai al contenuto
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="contenuto" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          {sezioni.map((s) => (
            <Route key={s.slug} path={`/${s.slug}`} element={<Sezione key={s.slug} slug={s.slug} />} />
          ))}
          {sezioni.flatMap((s) => s.vecchi.map((v) => <Route key={v} path={`/${v}`} element={<Navigate to={`/${s.slug}`} replace />} />))}
          <Route path="/calendario" element={<Calendario />} />
          {eventi.map((e) => (
            <Route key={e.slug} path={`/calendario/${e.slug}`} element={e.tipo === 'gara' ? <Gara key={e.slug} e={e} /> : <Uscita key={e.slug} e={e} />} />
          ))}
          {/* <Route path="/merchandising" element={<Merchandising />} /> */}
          <Route path="/contatti" element={<Contatti />} />
          <Route path="/record" element={<Record />} />
          <Route path="/ideali" element={<Ideali />} />
          <Route path="/associati" element={<Associati />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cookie" element={<Cookie />} />
          <Route path="/note-legali" element={<NoteLegali />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <CambioPagina />
      <Footer />
      <Statistiche />
    </>
  )
}
