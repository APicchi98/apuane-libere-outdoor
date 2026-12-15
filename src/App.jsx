import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Discipline from './pages/Discipline.jsx'
import Ideali from './pages/Ideali.jsx'
import Associati from './pages/Associati.jsx'
import Calendario from './pages/Calendario.jsx'
import Evento from './pages/Evento.jsx'
import Attivita from './pages/Attivita.jsx'
import Merchandising from './pages/Merchandising.jsx'
import Contatti from './pages/Contatti.jsx'
import NotFound from './pages/NotFound.jsx'
import { disciplines } from './data/disciplines.js'
import { eventi } from './data/eventi.js'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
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
          {disciplines.map((d) => (
            <Route key={d.slug} path={`/${d.slug}`} element={<Discipline key={d.slug} slug={d.slug} />} />
          ))}
          <Route path="/calendario" element={<Calendario />} />
          {eventi.map((e) => (
            <Route key={e.slug} path={`/calendario/${e.slug}`} element={<Evento key={e.slug} e={e} />} />
          ))}
          <Route path="/attivita" element={<Attivita />} />
          <Route path="/merchandising" element={<Merchandising />} />
          <Route path="/contatti" element={<Contatti />} />
          <Route path="/ideali" element={<Ideali />} />
          <Route path="/associati" element={<Associati />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
