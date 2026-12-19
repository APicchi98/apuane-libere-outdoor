import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Logo } from './Graphics.jsx'
import { sezioni } from '../data/disciplines.js'
import { quota } from '../data/site.js'
import Img from './Img.jsx'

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
          <span className="nav__burger" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="visually-hidden">{open ? 'Chiudi il menu' : 'Apri il menu'}</span>
        </button>
        <nav id="menu" aria-label="Principale">
          <Tendina />
          {/* Su telefono le tre famiglie si vedono subito, con la foto. */}
          <ul className="nav__famiglie">
            {sezioni.map((d) => (
              <li key={d.slug}>
                <NavLink to={`/${d.slug}`}>
                  <Img name={d.cover} alt="" sizes="64px" />
                  <span>
                    <strong>{d.name}.</strong>
                    <small>{d.elenco.join(', ')}</small>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <NavLink to="/calendario">Calendario</NavLink>
          {/* <NavLink to="/merchandising">Merchandising</NavLink>  nascosto per ora */}
          <NavLink to="/contatti">Contatti</NavLink>
          <NavLink to="/ideali">Chi siamo</NavLink>
          <NavLink to="/associati" className="nav__soci">
            Diventa socio · {quota.importo}&nbsp;€
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
