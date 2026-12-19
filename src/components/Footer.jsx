import { Link } from 'react-router-dom'
import { Orizzonte } from './Graphics.jsx'
import { site } from '../data/site.js'
import { url } from '../url.js'

export function socialLinks() {
  return [
    { label: 'Instagram', href: site.instagram },
    { label: 'Facebook', href: site.facebook },
    { label: 'YouTube', href: site.youtube },
    { label: 'Strava', href: site.strava },
    { label: 'WhatsApp', href: site.whatsapp ? `https://wa.me/${site.whatsapp}` : '' },
  ].filter((s) => s.href)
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
