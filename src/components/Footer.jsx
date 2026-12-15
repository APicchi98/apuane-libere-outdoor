import { Link } from 'react-router-dom'
import { Orizzonte } from './Graphics.jsx'
import { site } from '../data/site.js'
import { disciplines } from '../data/disciplines.js'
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
  const contatti = [...(site.email ? [{ label: site.email, href: `mailto:${site.email}` }] : []), ...socialLinks()]
  return (
    <footer className="footer">
      <Orizzonte />
      <div className="footer__corpo">
        <div className="container footer__griglia">
          <div>
            <img src={url('/grafica/stemma.webp')} alt="Stemma di Apuane Libere Outdoor" width="435" height="480" loading="lazy" />
            <p>
              {site.legalName}
              <br />
              {site.affiliazione}
              {site.sede && (
                <>
                  <br />
                  {site.sede}
                </>
              )}
              {site.codiceFiscale && (
                <>
                  <br />
                  {site.codiceFiscale}
                </>
              )}
            </p>
          </div>
          <nav aria-label="Attività">
            <h2>Attività</h2>
            {disciplines.map((d) => (
              <Link key={d.slug} to={`/${d.slug}`}>
                {d.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Associazione">
            <h2>Associazione</h2>
            <Link to="/calendario">Calendario</Link>
            <Link to="/merchandising">Merchandising</Link>
            <Link to="/contatti">Contatti</Link>
            <Link to="/ideali">Ideali</Link>
            <Link to="/associati">Diventa socio</Link>
            <a href={site.partner.url} target="_blank" rel="noreferrer">
              Apuane Libere ODV
            </a>
          </nav>
          {contatti.length > 0 && (
            <div>
              <h2>Contatti</h2>
              {contatti.map((c) => (
                <a key={c.label} href={c.href}>
                  {c.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <p className="container footer__fonti">
          Panorama, carta e profili sono elaborati dal modello altimetrico{' '}
          <a href="https://tinitaly.pi.ingv.it/" target="_blank" rel="noreferrer">
            TINITALY 1.1
          </a>{' '}
          (INGV, CC BY 4.0) e da Copernicus GLO-30 (© DLR e.V. 2010–2014, © Airbus Defence and Space GmbH 2014–2018,
          forniti nell’ambito di Copernicus da Unione Europea ed ESA). Vette e sentieri: ©{' '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            OpenStreetMap contributors
          </a>
          . Foto: archivio soci. © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  )
}
