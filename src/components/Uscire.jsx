import { dataEstesa } from '../data/eventi.js'
import {
  fatica,
  famigliaMateriale,
  gradoArrampicata,
  livelliFatica,
  materiale,
  meteo,
  nomeFatica,
  regole,
  scalaCai,
  sicurezza,
} from '../data/uscire.js'
import { url } from '../url.js'
import { SalvaCalendario } from './Calendario.jsx'

// Difficoltà di un'uscita: grado tecnico e fatica 1-5. Restituisce null se mancano entrambi.
export function Difficolta({ e, p, breve = false }) {
  const f = fatica(e, p)
  const tecnica = e.tecnica && scalaCai[e.tecnica]
  if (!tecnica && !e.grado && !f) return null
  return (
    <span className="difficolta">
      {tecnica && (
        <span className="grado" title={tecnica.nome}>
          {e.tecnica}
          {!breve && <span> {tecnica.nome.toLowerCase()}</span>}
        </span>
      )}
      {e.grado && <span className="grado">{e.grado}</span>}
      {f && (
        <span className="fatica" title={`Fatica ${f} su 5: ${nomeFatica(f).toLowerCase()}`}>
          <span className="fatica__punti" aria-hidden="true">
            {livelliFatica.map((_, i) => (
              <i key={i} className={i < f ? 'pieno' : ''} />
            ))}
          </span>
          <span className={breve ? 'visually-hidden' : ''}>
            {' '}
            fatica {nomeFatica(f).toLowerCase()}
          </span>
        </span>
      )}
    </span>
  )
}

// Pulsanti per condividere l'uscita, scaricare la traccia e trovare il ritrovo.
export function Azioni({ e }) {
  const testo = `${e.titolo}, ${dataEstesa(e)}. Uscita di Apuane Libere Outdoor: ${window.location.href}`
  return (
    <p className="azioni">
      <a className="btn btn--piccolo" href={`https://wa.me/?text=${encodeURIComponent(testo)}`} target="_blank" rel="noopener noreferrer">
        Invita su WhatsApp
      </a>
      <SalvaCalendario e={e} />
      {e.gpx && (
        <a className="btn btn--piccolo btn--chiaro" href={url(`/gpx/${e.gpx}`)} download>
          Scarica il GPX
        </a>
      )}
      {e.mappa && (
        <a
          className="btn btn--piccolo btn--chiaro"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mappa)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ritrovo su Maps
        </a>
      )}
    </p>
  )
}

// Riquadri a scomparsa: regole, materiale, sicurezza, difficoltà. Uguali per tutte le uscite.
export function PrimaDiPartire({ e }) {
  const fam = materiale[famigliaMateriale(e.disciplina)]
  const parete = famigliaMateriale(e.disciplina) === 'arrampicata'
  return (
    <section className="sezione sezione--ghiaia" id="prima-di-partire">
      <div className="container due">
        <h2>Prima di partire</h2>
        <div className="domande">
          <details>
            <summary>Come funzionano le uscite</summary>
            <dl className="regole">
              {regole.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary>Materiale: {fam.titolo.toLowerCase()}</summary>
            <h3 className="domande__sotto">Sempre nello zaino</h3>
            <dl className="regole">
              {materiale.sempre.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <a className="georesq" href="https://www.georesq.it/" target="_blank" rel="noreferrer">
              <img src={url('/grafica/qr-georesq.svg')} alt="" width="96" height="96" loading="lazy" />
              <span>
                <strong>Scarica GeoResQ</strong>
                Inquadra il codice con il telefono o tocca qui.
              </span>
            </a>
            <h3 className="domande__sotto">{fam.titolo}</h3>
            <ul className="zaino">
              {fam.voci.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <h3 className="domande__sotto">{materiale.inverno.titolo}</h3>
            <ul className="zaino">
              {materiale.inverno.voci.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Sicurezza</summary>
            <dl className="regole">
              {sicurezza.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <h3 className="domande__sotto">Meteo e condizioni</h3>
            <ul className="zaino">
              {meteo.map((m) => (
                <li key={m.url}>
                  <a href={m.url} target="_blank" rel="noopener noreferrer">
                    {m.nome}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Come leggere la difficoltà</summary>
            {parete ? (
              <p>{gradoArrampicata}</p>
            ) : (
              <>
                <p>Ogni uscita ha due indicazioni: il terreno, con la scala del CAI, e la fatica, da 1 a 5.</p>
                <dl className="regole">
                  {Object.entries(scalaCai).map(([k, v]) => (
                    <div key={k}>
                      <dt>
                        <span className="grado">{k}</span> {v.nome}
                      </dt>
                      <dd>{v.testo}</dd>
                    </div>
                  ))}
                </dl>
                <p>
                  La fatica si calcola da chilometri e dislivello: un chilometro in più vale come cento metri di salita. Da 1,
                  leggera, a 5, molto dura.
                </p>
              </>
            )}
          </details>
        </div>
      </div>
    </section>
  )
}
