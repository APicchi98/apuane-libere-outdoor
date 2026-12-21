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

// Logo di WhatsApp, pieno, nel colore del testo.
export function IconaWhatsApp({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className="icona-wa">
      <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.76 4.88-1.28A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.25l-.3-.18-2.9.76.78-2.83-.2-.32A8.2 8.2 0 0 1 12 3.8z" />
      <path d="M8.6 7.2c-.2 0-.5.07-.75.35-.26.28-1 .97-1 2.37s1.02 2.75 1.16 2.94c.14.19 2 3.06 4.86 4.29 2.38 1.03 2.87.82 3.38.77.52-.05 1.67-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.26-.19-.54-.33-.28-.14-1.67-.82-1.93-.92-.26-.09-.45-.14-.64.14-.19.28-.73.92-.9 1.11-.16.19-.33.21-.61.07-.28-.14-1.19-.44-2.26-1.4-.84-.75-1.4-1.67-1.57-1.95-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.13-.62-1.53-.87-2.09-.22-.53-.45-.46-.62-.47h-.53z" />
    </svg>
  )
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
  Newsletter: <path d="M4 4h16v16H4zM8 9h8M8 13h8M8 17h5" />,
}

// Email, social e newsletter: compaiono solo i canali compilati in site.js.
export function Canali({ className = '' }) {
  const voci = [
    ...(site.email ? [{ label: 'Email', href: `mailto:${site.email}` }] : []),
    ...(site.gruppoWhatsapp ? [{ label: 'WhatsApp', testo: 'Gruppo WhatsApp', href: site.gruppoWhatsapp }] : []),
    ...socialLinks(),
    ...(site.newsletter ? [{ label: 'Newsletter', href: site.newsletter }] : []),
  ]
  if (!voci.length) return null
  return (
    <ul className={`canali ${className}`}>
      {voci.map((v) => (
        <li key={v.label}>
          <a href={v.href} {...(v.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
            {v.label === 'WhatsApp' ? (
              <IconaWhatsApp />
            ) : icone[v.label] && (
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                {icone[v.label]}
              </svg>
            )}
            <span>{v.testo || v.label}</span>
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
        <div className="container footer__canali">
          <nav aria-label="Seguici">
            <Canali />
          </nav>
          {site.gruppoWhatsapp && (
            <a className="footer__qr" href={site.gruppoWhatsapp} target="_blank" rel="noreferrer">
              <img src={url('/grafica/qr-whatsapp.svg')} alt="Codice QR per entrare nel gruppo WhatsApp" width="88" height="88" loading="lazy" />
              <span>Inquadra ed entra nel gruppo</span>
            </a>
          )}
        </div>
        <nav className="container footer__legale" aria-label="Informazioni legali">
          <Link to="/privacy">Privacy</Link>
          <Link to="/cookie">Cookie</Link>
          <Link to="/note-legali">Note legali</Link>
        </nav>
        <p className="container footer__fonti">
          <span>
            © {new Date().getFullYear()} {site.legalName}
            {site.codiceFiscale && <> · C.F. {site.codiceFiscale}</>}
          </span>
          <Link to="/contatti#crediti">Crediti foto e mappe</Link>
        </p>
      </div>
    </footer>
  )
}
