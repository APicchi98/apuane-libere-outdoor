import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from './Graphics.jsx'
import { sezioni } from '../data/disciplines.js'

// Voce "Attività" con le tre sezioni.
function Tendina() {
  const [aperta, setAperta] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()
  const qui = sezioni.some((d) => pathname === `/${d.slug}`)

  useEffect(() => setAperta(false), [pathname])
  useEffect(() => {
    if (!aperta) return
    const fuori = (e) => !ref.current.contains(e.target) && setAperta(false)
    const esc = (e) => {
      if (e.key !== 'Escape') return
      setAperta(false)
      ref.current.querySelector('button').focus()
    }
    document.addEventListener('pointerdown', fuori)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', fuori)
      document.removeEventListener('keydown', esc)
    }
  }, [aperta])

  return (
    <div
      className={`tendina ${aperta ? 'tendina--aperta' : ''}`}
      ref={ref}
      onBlur={(e) => e.relatedTarget && !ref.current.contains(e.relatedTarget) && setAperta(false)}
    >
      <button aria-expanded={aperta} aria-controls="attivita" className={qui ? 'active' : ''} onClick={() => setAperta((a) => !a)}>
        Attività
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="m1 1.2 5 5 5-5" />
        </svg>
      </button>
      <div className="tendina__elenco" id="attivita">
        <ul>
          {sezioni.map((d) => (
            <li key={d.slug}>
              <NavLink to={`/${d.slug}`} onClick={() => setAperta(false)}>
                {d.name}
                <small>{d.elenco.join('\u00a0· ')}</small>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`nav ${open ? 'nav--open' : ''}`}>
      <div className="container nav__riga">
        <Link to="/" className="nav__marchio" aria-label="Apuane Libere Outdoor, pagina iniziale">
          <Logo />
        </Link>
        <button className="nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          {open ? 'Chiudi' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Principale">
          <Tendina />
          <NavLink to="/calendario">Calendario</NavLink>
          {/* <NavLink to="/merchandising">Merchandising</NavLink>  nascosto per ora */}
          <NavLink to="/contatti">Contatti</NavLink>
          <NavLink to="/ideali">Ideali</NavLink>
          <NavLink to="/associati" className="nav__soci">
            Diventa socio
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
