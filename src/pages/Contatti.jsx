import { Link } from 'react-router-dom'
import { IconaWhatsApp, socialLinks } from '../components/Footer.jsx'
import { useState } from 'react'
import { quota, site } from '../data/site.js'
import { assicurazione, linkUisp } from '../data/info.js'
import { url } from '../url.js'
import usePageTitle from '../usePageTitle.js'

const Esterno = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
)

function CopiaMail({ mail }) {
  const [fatto, setFatto] = useState(false)
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(mail)
      setFatto(true)
      setTimeout(() => setFatto(false), 2000)
    } catch {
      // Browser senza appunti: l'indirizzo resta selezionabile.
    }
  }
  return (
    <button type="button" className="btn btn--bordo" onClick={copia}>
      {fatto ? 'Copiato' : 'Copia l’indirizzo'}
      <span className="visually-hidden" role="status">
        {fatto ? 'Indirizzo email copiato' : ''}
      </span>
    </button>
  )
}

// Elenco etichetta / valore: due colonne su schermo largo, una sotto l'altra su telefono.
function Voci({ voci }) {
  return (
    <dl className="voci">
      {voci.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Contatti() {
  usePageTitle('Contatti', 'Contatti, dati dell’associazione, tessera e assicurazione di Apuane Libere Outdoor ASD.')

  const canali = [
    ...socialLinks().map((s) => [s.label, <Esterno key={s.label} href={s.href}>Apri {s.label}</Esterno>]),
    ...(site.newsletter ? [['Newsletter', <Esterno key="n" href={site.newsletter}>Uscite, gare e iscrizioni via email</Esterno>]] : []),
  ]
  const dati = [
    ['Nome', site.legalName],
    ['Forma', 'Associazione sportiva dilettantistica'],
    ['Fondata', '13 dicembre 2026, da otto soci'],
    ['Affiliazione', 'UISP, Unione Italiana Sport Per tutti'],
    ...(site.sede ? [['Sede', site.sede]] : []),
    ...(site.codiceFiscale ? [['Codice fiscale', site.codiceFiscale]] : []),
    ...(site.statuto ? [['Statuto', <a key="st" href={url(`/documenti/${site.statuto}`)} target="_blank" rel="noreferrer">Scarica lo statuto (PDF)</a>]] : []),
  ]

  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <div>
            <h1>Contatti.</h1>
            <p>Per uscite, gare e tesseramento scrivici: risponde un socio.</p>
          </div>
          <nav className="indice" aria-label="In questa pagina">
            <a href="#associazione">Associazione</a>
            <a href="#tessera">Tessera</a>
            <a href="#assicurazione">Assicurazione</a>
          </nav>
        </div>
      </section>

      <section className="blocco contatti">
        <div className="container contatti__riga">
          <div className="riquadro riquadro--scrivi">
            <h2>Scrivici</h2>
            {site.email ? (
              <>
                <a className="contatti__mail" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <p className="contatti__azioni">
                  <a className="btn" href={`mailto:${site.email}`}>
                    Scrivi una mail
                  </a>
                  <CopiaMail mail={site.email} />
                </p>
              </>
            ) : (
              <p>L’indirizzo email sarà pubblicato qui.</p>
            )}
            {site.gruppoWhatsapp && (
              <div className="gruppo-wa">
                <img src={url('/grafica/qr-whatsapp.svg')} alt="Codice QR per entrare nel gruppo WhatsApp" width="132" height="132" />
                <div>
                  <h3>
                    <IconaWhatsApp size={24} /> Gruppo WhatsApp
                  </h3>
                  <p>Uscite, gare e avvisi. Inquadra il codice o tocca il pulsante.</p>
                  <a className="btn btn--wa" href={site.gruppoWhatsapp} target="_blank" rel="noreferrer">
                    <IconaWhatsApp size={20} /> Entra nel gruppo
                  </a>
                </div>
              </div>
            )}
            {canali.length > 0 && <Voci voci={canali} />}
          </div>

          <div className="riquadro" id="associazione">
            <h2>L’associazione</h2>
            <Voci voci={dati} />
            <p className="riquadro__nota">
              Siamo un ente separato da <Esterno href={site.partner.url}>Apuane Libere ODV</Esterno>, con cui condividiamo
              finalità e scopi.
            </p>
          </div>
        </div>
      </section>

      <section className="blocco blocco--ghiaia" id="tessera">
        <div className="container tessera">
          <div className="tessera__prezzo">
            <h2>Tessera socio</h2>
            <p className="tessera__cifra">
              <b>Stagione {quota.stagione}</b>
            </p>
            <p>Una sola tessera per tutti, per le uscite e per le gare. Vale fino al {quota.fino}.</p>
            <Link to="/associati" className="btn btn--giallo">
              Diventa socio <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="tessera__dettagli">
            <h3>Cosa comprende</h3>
            <ul className="spunte">
              {quota.comprende.map(([t, d]) => (
                <li key={t}>
                  <strong>{t}.</strong> {d}
                </li>
              ))}
            </ul>
            <h3>Certificato medico</h3>
            <p>Per le gare serve il certificato agonistico. Per le uscite ti diciamo noi quale serve.</p>
          </div>
        </div>
      </section>

      <section className="blocco" id="assicurazione">
        <div className="container">
          <h2 className="in-linea titolo">
            Assicurazione. <span>Norme UISP, stagione {quota.stagione}.</span>
          </h2>
          <ul className="coperture">
            {assicurazione.map(([k, v]) => (
              <li key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </li>
            ))}
          </ul>
          <p className="postilla">
            Importi, franchigie ed esclusioni sono nelle condizioni di polizza della UISP.{' '}
            {linkUisp.map((l, i) => (
              <span key={l.url}>
                {i > 0 && ' · '}
                <Esterno href={l.url}>{l.nome}</Esterno>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="blocco blocco--crediti" id="crediti">
        <div className="container crediti">
          <h2>Crediti</h2>
          <p>
            <strong>Foto.</strong>{' '}
            {site.fotografo ? `© ${site.fotografo}, tutti i diritti riservati` : 'Archivio dei soci di Apuane Libere Outdoor'}. Non
            si possono riprodurre senza autorizzazione.
          </p>
          <p>
            <strong>Mappe e profili.</strong> Elaborati dal modello altimetrico{' '}
            <Esterno href="https://tinitaly.pi.ingv.it/">TINITALY 1.1</Esterno> (INGV, CC BY 4.0) e da Copernicus GLO-30 (© DLR
            e.V. 2010–2014, © Airbus Defence and Space GmbH 2014–2018, forniti nell’ambito di Copernicus da Unione Europea ed
            ESA). Vette e sentieri: © <Esterno href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</Esterno>,
            licenza ODbL.
          </p>
        </div>
      </section>
    </>
  )
}
