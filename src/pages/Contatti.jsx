import { Link } from 'react-router-dom'
import Tabella from '../components/Tabella.jsx'
import { socialLinks } from '../components/Footer.jsx'
import { adesioni, quota, site } from '../data/site.js'
import { assicurazione, linkUisp, tessereUisp } from '../data/info.js'
import { url } from '../url.js'
import usePageTitle from '../usePageTitle.js'

const Esterno = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
)

export default function Contatti() {
  usePageTitle('Contatti', 'Contatti, dati dell’associazione, tessere e assicurazione di Apuane Libere Outdoor ASD.')

  const recapiti = [
    ...(site.email ? [['Email', <a key="e" href={`mailto:${site.email}`}>{site.email}</a>]] : []),
    ...socialLinks().map((s) => [s.label, <Esterno key={s.label} href={s.href}>Apri {s.label}</Esterno>]),
    ...(site.gruppoWhatsapp ? [['Gruppo', <Esterno key="g" href={site.gruppoWhatsapp}>Entra nel gruppo WhatsApp</Esterno>]] : []),
    ...(site.newsletter ? [['Newsletter', <Esterno key="n" href={site.newsletter}>Iscriviti: uscite, gare e iscrizioni via email</Esterno>]] : []),
  ]
  const dati = [
    ['Nome', site.legalName],
    ['Forma', 'Associazione sportiva dilettantistica'],
    ['Fondazione', '13 dicembre 2026, nove soci fondatori'],
    ['Affiliazione', 'UISP, Unione Italiana Sport Per tutti'],
    ...(site.sede ? [['Sede', site.sede]] : []),
    ...(site.codiceFiscale ? [['Codice fiscale', site.codiceFiscale]] : []),
    ...(site.statuto ? [['Statuto', <a key="st" href={url(`/documenti/${site.statuto}`)} target="_blank" rel="noreferrer">Scarica lo statuto (PDF)</a>]] : []),
    [
      'Apuane Libere ODV',
      <span key="p">
        Associazione separata, con cui condividiamo finalità e scopi. <Esterno href={site.partner.url}>Vai al sito</Esterno>
      </span>,
    ],
  ]

  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1>Contatti</h1>
          <nav className="indice" aria-label="In questa pagina">
            <Link to="#associazione">Associazione</Link>
            <Link to="#tessere">Tessere</Link>
            <Link to="#assicurazione">Assicurazione</Link>
          </nav>
        </div>
      </section>

      <section className="blocco" id="associazione">
        <div className="container blocco__due">
          <div>
            <h2>Scrivici</h2>
            {recapiti.length ? (
              <dl className="dati dati--tab">
                {recapiti.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="postilla">L’associazione è appena nata: email e canali social saranno pubblicati qui.</p>
            )}
          </div>
          <div>
            <h2>L’associazione</h2>
            <dl className="dati dati--tab">
              {dati.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {site.direttivo.length > 0 && (
        <section className="blocco" id="direttivo">
          <div className="container">
            <h2>Consiglio direttivo</h2>
            <Tabella
              titolo="Consiglio direttivo"
              colonne={['Ruolo', 'Nome', 'Di cosa si occupa']}
              righe={site.direttivo.map((d) => ({ id: d.ruolo + d.nome, celle: [d.ruolo, d.nome, d.cura || ''] }))}
            />
            <p className="postilla">Il Consiglio direttivo approva le richieste di adesione. Se una richiesta è respinta, la quota viene restituita.</p>
          </div>
        </section>
      )}

      <section className="blocco blocco--ghiaia" id="tessere">
        <div className="container">
          <div className="titolo">
            <h2>Tessere</h2>
            <Link to="/associati">Come iscriversi</Link>
          </div>
          <h3>Adesione all’associazione</h3>
          <Tabella
            titolo="Modalità di adesione all’associazione"
            colonne={['Adesione', 'Per chi', 'Certificato medico', 'Quota']}
            righe={adesioni.map((a) => ({ id: a.id, celle: [a.nome, a.testo, a.certificato, `${quota.importo} €`] }))}
          />
          <h3>Tessere UISP</h3>
          <Tabella
            titolo="Tipi di tessera UISP"
            colonne={['Tessera', 'Nome', 'A chi spetta']}
            righe={tessereUisp.map((t) => ({ id: t.sigla, celle: [t.sigla, t.nome, t.chi] }))}
          />
          <p className="postilla">Il tipo di tessera UISP dipende dall’età e dal ruolo. Te lo indichiamo noi al momento dell’iscrizione.</p>
        </div>
      </section>

      <section className="blocco" id="assicurazione">
        <div className="container">
          <h2 className="in-linea titolo">
            Assicurazione. <span>Norme UISP, stagione 2026-2027.</span>
          </h2>
          <dl className="dati dati--tab dati--larga">
            {assicurazione.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Documenti</dt>
              <dd>
                {linkUisp.map((l, i) => (
                  <span key={l.url}>
                    {i > 0 && ', '}
                    <Esterno href={l.url}>{l.nome}</Esterno>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <p className="postilla">Questa è una sintesi. Valgono sempre le condizioni di polizza pubblicate dalla UISP.</p>
        </div>
      </section>

      <section className="blocco blocco--crediti" id="crediti">
        <div className="container">
          <h2>Crediti</h2>
          <p>
            Foto: {site.fotografo ? `© ${site.fotografo}, tutti i diritti riservati` : 'archivio dei soci di Apuane Libere Outdoor'}.
            Non si possono riprodurre senza autorizzazione.
          </p>
          <p>
            Panorama, carte e profili sono elaborati dal modello altimetrico{' '}
            <Esterno href="https://tinitaly.pi.ingv.it/">TINITALY 1.1</Esterno> (INGV, CC BY 4.0) e da Copernicus GLO-30 (©
            DLR e.V. 2010–2014, © Airbus Defence and Space GmbH 2014–2018, forniti nell’ambito di Copernicus da Unione
            Europea ed ESA). Vette e sentieri: ©{' '}
            <Esterno href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</Esterno>, licenza ODbL.
          </p>
        </div>
      </section>
    </>
  )
}
