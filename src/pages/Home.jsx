import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import Tabella from '../components/Tabella.jsx'
import { Catena } from '../components/Graphics.jsx'
import { Striscia } from '../components/Tesseramento.jsx'
import { Avviso, Vuoto, km, lunghezze, metri, nomeDisciplina, presenze } from '../components/Calendario.jsx'
import { anno, giorno, mese, prossimi } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { adesioni, quota } from '../data/site.js'
import { sezioni } from '../data/disciplines.js'
import Invito from '../components/Invito.jsx'
import usePageTitle from '../usePageTitle.js'

export default function Home() {
  usePageTitle('', 'Apuane Libere Outdoor ASD: corsa in montagna, trekking, arrampicata e alpinismo sulle Alpi Apuane. Affiliata UISP, partecipiamo alle gare.')
  const lista = prossimi()

  return (
    <>
      <Striscia />
      <section className="testa testa--home">
        <div className="container testa__testo">
          <h1>
            Corsa, trekking e alpinismo
            <br /> sulle <mark className="evidenzia">Alpi Apuane</mark>.
          </h1>
        </div>
        <Catena />
      </section>

      <section className="apertura">
        <div className="container apertura__testo">
          <p>
            Siamo un gruppo di appassionati di sport e di montagna. Dalle corse su asfalto alle pareti nord e, quando
            capita, una passeggiata fino al rifugio.
          </p>
          <p>
            La nostra casa sono le Alpi Apuane: dal mare alle prime vette c’è una decina di chilometri. Montagne vicine e
            ancora poco conosciute. Organizziamo uscite per ogni passo, per scoprirle insieme.
          </p>
          <p className="testa__azioni">
            <a href="#appuntamenti" className="btn">
              Prossimi appuntamenti
            </a>
            <Link to="/associati" className="btn btn--chiaro">
              Diventa socio
            </Link>
            <span className="firma">Da quota zero.</span>
          </p>
        </div>
      </section>

      <section className="blocco">
        <div className="container">
          <h2 className="visually-hidden">Le attività</h2>
          <ul className="porte">
            {sezioni.map((s) => (
              <li key={s.slug}>
                <Link to={`/${s.slug}`}>
                  <span className="porte__foto">
                    <Img name={s.cover} alt="" sizes="(max-width: 800px) 100vw, 33vw" />
                    <span className="porte__sopra">
                      <span className="porte__famiglia">{s.famiglia}</span>
                      <strong>{s.name}.</strong>
                    </span>
                  </span>
                  <span className="porte__elenco">{s.elenco.join('\u00a0· ')}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="gare-uisp">
            <div className="in-linea">
              <h3>Pettorale o panino in cima?</h3>{' '}
              <p>
                Siamo affiliati UISP. Con la tessera agonistica corri le gare con i colori dell’associazione; con quella non
                agonistica vieni alle uscite. Scegli tu.
              </p>
            </div>
            <Link to="/corriamo" className="btn">
              Corsa e gare
            </Link>
          </div>
        </div>
      </section>

      <section className="blocco">
        <div className="container presenta">
          <h2>L’associazione</h2>
          <div>
            <p>
              Siamo nati il 13 dicembre 2026, in nove. C’è chi le Apuane le corre tutte in gare di ultra endurance, chi
              ci cammina da una vita, chi le sale in parete. Vogliamo portare più gente possibile in montagna: gare,
              uscite sociali, giornate in falesia, vie lunghe e salite invernali. Condividiamo le finalità di Apuane Libere: chi frequenta queste cime vede come cambiano, e vuole
              difenderle.
            </p>
            <p className="presenta__link">
              <Link to="/ideali#fondatori" className="btn">
                Chi siamo
              </Link>
              <Link to="/contatti" className="btn">
                Informazioni
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Avviso />
      <section className="blocco" id="appuntamenti">
        <div className="container">
          <div className="titolo">
            <h2>Gare e uscite in programma</h2>
            <Link to="/calendario">Tutto il calendario</Link>
          </div>
          {lista.length ? (
            <Tabella
              titolo="Gare e uscite sociali in ordine di data"
              className="tab--link tab--date"
              colonne={['Data', 'Appuntamento', 'Tipo', 'Dove', 'Percorso', 'Soci']}
              righe={lista.map((e) => {
                const p = percorsi[e.percorso]
                return {
                  id: e.slug,
                  celle: [
                    <span key="d" className="data-cella">
                      <span className={`data data--${e.tipo}`}>
                      {giorno(e)} {mese(e).slice(0, 3)} {anno(e)}
                      </span>
                      {e.daConfermare && <small>da confermare</small>}
                    </span>,
                    <Link key="l" to={`/calendario/${e.slug}`}>
                      {e.titolo}
                    </Link>,
                    `${e.tipo === 'gara' ? 'Gara' : 'Uscita'}, ${nomeDisciplina(e.disciplina).toLowerCase()}`,
                    e.luogo,
                    e.tipo === 'gara' ? lunghezze(e) : e.disciplina === 'arrampicata' ? `fino a ${metri(p.max)} m` : `${km(p.km)} km, +${metri(p.su)} m`,
                    e.tipo === 'gara' ? presenze(e) : `${e.posti} posti`,
                  ],
                }
              })}
            />
          ) : (
            <Vuoto />
          )}
        </div>
      </section>

      <figure className="fotona fotona--bassa fotona--titolo">
        <Img name="hero-carchio-tramonto" alt="Cresta delle Apuane al tramonto, con il mare sullo sfondo" />
        <div className="fotona__sopra">
          <div className="container">
            <p className="in-linea fotona__motto">
              <strong>La vetta è di tutti.</strong> <span>Una quota, {quota.importo} €, per gare e uscite.</span>
            </p>
          </div>
        </div>
      </figure>

      <section className="blocco">
        <div className="container">
          <h2>Associarsi.</h2>
          <Tabella
            titolo="Modalità di adesione"
            className="tab--stretta"
            colonne={['Adesione', 'Per chi', 'Quota']}
            righe={adesioni.map((a) => ({ id: a.id, celle: [a.nome, a.breve, `${quota.importo} €`] }))}
          />
          <p className="postilla">
            <Link to="/contatti#tessere">Tutte le tessere</Link>
          </p>
        </div>
      </section>
      <Invito titolo="Si sale insieme e si torna insieme." />
    </>
  )
}
