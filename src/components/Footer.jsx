import { Link } from 'react-router-dom'
import { Orizzonte } from './Graphics.jsx'
import { site } from '../data/site.js'
import { url } from '../url.js'

export function socialLinks() {
  return [
    { label: 'Instagram', href: site.instagram },
    { label: 'Facebook', href: site.facebook },
    { label: 'WhatsApp', href: site.whatsapp ? `https://wa.me/${site.whatsapp}` : '' },
    { label: 'YouTube', href: site.youtube },
    { label: 'Strava', href: site.strava },
  ].filter((s) => s.href)
}

// Icone essenziali (24×24, tratto). Senza icona resta solo il nome.
const icone = {
  Email: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .3-1.7 1.8-1.7H18V2.8A26 26 0 0 0 15.3 2.7C12.8 2.7 11 4.2 11 7v2.5H8V13h3v8" />,
  WhatsApp: (
    <path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.3 19zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1-1 .9a5 5 0 0 1-2.6-2.6l.9-1-1-2.2z" />
  ),
  Newsletter: <path d="M4 4h16v16H4zM8 9h8M8 13h8M8 17h5" />,
}

// Email, social e newsletter: compaiono solo i canali compilati in site.js.
export function Canali({ className = '' }) {
  const voci = [
    ...(site.email ? [{ label: 'Email', href: `mailto:${site.email}` }] : []),
    ...socialLinks(),
    ...(site.newsletter ? [{ label: 'Newsletter', href: site.newsletter }] : []),
  ]
  if (!voci.length) return null
  return (
    <ul className={`canali ${className}`}>
      {voci.map((v) => (
        <li key={v.label}>
          <a href={v.href} {...(v.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
            {icone[v.label] && (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                {icone[v.label]}
              </svg>
            )}
            <span>{v.label}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <Orizzonte />
      <div className="footer__corpo">
        <div className="container footer__riga">
          <img src={url('/grafica/stemma.webp')} alt="" width="586" height="640" loading="lazy" />
          <p>
            <strong>{site.name}</strong>
            <br />
            Associazione sportiva dilettantistica affiliata UISP
          </p>
          <nav aria-label="Link principali">
            <Link to="/contatti">Contatti</Link>
            <Link to="/calendario">Calendario</Link>
            <a href={site.partner.url} target="_blank" rel="noreferrer">
              Apuane Libere ODV
            </a>
          </nav>
        </div>
        <nav className="container footer__canali" aria-label="Seguici">
          <Canali />
        </nav>
        <nav className="container footer__legale" aria-label="Informazioni legali">
          <Link to="/privacy">Privacy</Link>
          <Link to="/cookie">Cookie</Link>
          <Link to="/note-legali">Note legali</Link>
        </nav>
        <p className="container footer__fonti">
          © {new Date().getFullYear()} {site.legalName}
          {site.codiceFiscale && <>, C.F. {site.codiceFiscale}</>}. Foto: {site.fotografo ? `© ${site.fotografo}` : 'archivio dei soci'}. Mappe e
          profili: INGV, Copernicus, © OpenStreetMap contributors. <Link to="/contatti#crediti">Crediti</Link>
        </p>
      </div>
    </footer>
  )
}
