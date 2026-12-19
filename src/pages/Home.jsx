import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import Altimetro from '../components/Altimetro.jsx'
import { Catena, quotaM } from '../components/Graphics.jsx'
import { Striscia } from '../components/Tesseramento.jsx'
import { Avviso, LogoGara, ProfiloPiccolo, Vuoto, km, metri, presenze } from '../components/Calendario.jsx'
import { Difficolta } from '../components/Uscire.jsx'
import { giorno, mese, prossimi, settimana } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { vette } from '../data/rilievi.js'
import { quota, site } from '../data/site.js'
import { sezioni } from '../data/disciplines.js'
import usePageTitle from '../usePageTitle.js'

const cima = vette.reduce((a, v) => (v.quota > a.quota ? v : a))
const sezioneDi = (e) => sezioni.find((s) => s.discipline.includes(e.disciplina))
const parete = (e) => e.disciplina === 'arrampicata'

// Giorni che mancano a una data (AAAA-MM-GG), a mezzanotte.
function mancano(data) {
  const oggi = new Date()
  oggi.setHours(0, 0, 0, 0)
  const n = Math.round((new Date(`${data}T00:00:00`) - oggi) / 864e5)
  return n <= 0 ? 'oggi' : n === 1 ? 'domani' : `tra ${n} giorni`
}

// Numero che conta da zero quando entra nello schermo.
function Contatore({ a, dopo = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(a)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    setN(0)
    let giro = 0
    const oss = new IntersectionObserver(
      ([v]) => {
        if (!v.isIntersecting) return
        oss.disconnect()
        const t0 = performance.now()
        const passo = (t) => {
          const k = Math.min(1, (t - t0) / 1200)
          setN(Math.round(a * (1 - Math.pow(1 - k, 3))))
          if (k < 1) giro = requestAnimationFrame(passo)
          else el.classList.add('contatore--fine')
        }
        giro = requestAnimationFrame(passo)
      },
      { threshold: 0.6 },
    )
    oss.observe(el)
    return () => {
      oss.disconnect()
      cancelAnimationFrame(giro)
    }
  }, [a])
  return (
    <b ref={ref} className="contatore">
      {metri(n)}
      {dopo}
    </b>
  )
}

function Dati({ e }) {
  const p = percorsi[e.percorso]
  return (
    <dl className="scheda__dati">
      {parete(e) ? (
        <div>
          <dt>quota</dt>
          <dd>fino a {quotaM(p.max)}</dd>
        </div>
      ) : (
        <>
          <div>
            <dt>distanza</dt>
            <dd>{km(p.km)} km</dd>
          </div>
          <div>
            <dt>salita</dt>
            <dd>+{metri(p.su)} m</dd>
          </div>
        </>
      )}
      <div>
        <dt>posti</dt>
        <dd>{e.posti}</dd>
      </div>
    </dl>
  )
}

// Riquadro della prossima uscita sociale, nella prima schermata.
function Prossima({ e }) {
  const s = sezioneDi(e)
  return (
    <Link to={`/calendario/${e.slug}`} className="prossima scheda">
      <span className="scheda__foto">
        <Img name={e.foto} alt="" sizes="420px" />
        <span className="scheda__tag">Prossima uscita</span>
        <span className="scheda__conto">{mancano(e.data)}</span>
      </span>
      <span className="scheda__corpo">
        <span className="prossima__occhiello">
          Prossima uscita{s ? `, ${s.famiglia.toLowerCase()}` : ''} · {mancano(e.data)}
        </span>
        <span className="scheda__testa">
          <span className="giorno">
            <b>{giorno(e)}</b>
            {mese(e).slice(0, 3)}
          </span>
          <span>
            <strong className="scheda__titolo">{e.titolo}</strong>
            <span className="scheda__dove">
              {e.luogo}, {settimana(e)}
            </span>
          </span>
        </span>
        <ProfiloPiccolo nome={e.percorso} />
        <Dati e={e} />
      </span>
    </Link>
  )
}

// Scheda di un appuntamento: uscita sociale o gara.
function Scheda({ e }) {
  const s = sezioneDi(e)
  const gara = e.tipo === 'gara'
  return (
    <li>
      <Link to={`/calendario/${e.slug}`} className={`scheda scheda--${gara ? 'gara' : 'uscita'}`}>
        <span className="scheda__foto">
          {gara ? <LogoGara e={e} className="scheda__logo" /> : <Img name={e.foto} alt="" sizes="(max-width: 800px) 100vw, 33vw" />}
          <span className="scheda__tag">{gara ? 'Gara' : s ? s.famiglia : 'Uscita'}</span>
          <span className="giorno">
            <b>{giorno(e)}</b>
            {mese(e).slice(0, 3)}
          </span>
        </span>
        <span className="scheda__corpo">
          <strong className="scheda__titolo">{e.titolo}</strong>
          <span className="scheda__dove">
            {e.luogo}, {settimana(e)}
            {e.daConfermare && ', data da confermare'}
          </span>
          {gara ? (
            <>
              <span className="distanze">
                {e.distanze.map((d) => (
                  <span key={d.nome} className={typeof d.squadra === 'number' && d.squadra ? 'distanze--noi' : ''}>
                    {km(d.km)} km
                    <small>{typeof d.squadra === 'number' ? `${d.squadra} ${d.squadra === 1 ? 'socio' : 'soci'}` : d.nome}</small>
                  </span>
                ))}
              </span>
              <span className="scheda__piede">Soci al via: {presenze(e).toLowerCase()}</span>
            </>
          ) : (
            <>
              <Difficolta e={e} p={percorsi[e.percorso]} breve />
              <ProfiloPiccolo nome={e.percorso} />
              <Dati e={e} />
            </>
          )}
        </span>
      </Link>
    </li>
  )
}

const filtri = [
  ['tutto', 'Tutto', () => true],
  ['corriamo', 'Corsa', (e) => sezioneDi(e)?.slug === 'corriamo'],
  ['camminiamo', 'Trekking', (e) => sezioneDi(e)?.slug === 'camminiamo'],
  ['saliamo', 'Roccia', (e) => sezioneDi(e)?.slug === 'saliamo'],
  ['gare', 'Gare', (e) => e.tipo === 'gara'],
]

export default function Home() {
  usePageTitle('', 'Apuane Libere Outdoor ASD: corsa in montagna, trekking, arrampicata e alpinismo sulle Alpi Apuane. Affiliata UISP, partecipiamo alle gare.')
  const lista = prossimi()
  const prossima = lista.find((e) => e.tipo !== 'gara')
  const [filtro, setFiltro] = useState('tutto')
  const visibili = lista.filter(filtri.find(([id]) => id === filtro)[2])
  const scrivici = site.whatsapp ? `https://wa.me/${site.whatsapp}` : site.email ? `mailto:${site.email}` : ''

  return (
    <>
      <Altimetro />
      <Striscia />
      <section className="testa testa--home casa">
        <div className="container casa__testo">
          <p className="casa__occhiello">
            <span>UISP</span> Associazione sportiva dilettantistica
          </p>
          <h1>
            Corsa, trekking e alpinismo sulle <mark className="evidenzia">Alpi Apuane</mark>.
          </h1>
          <p className="casa__frase">Dal mare alla vetta in dieci chilometri. Usciamo insieme tutto l’anno e corriamo le gare con i nostri colori.</p>
          <p className="testa__azioni">
            <a href="#appuntamenti" className="btn">
              Prossime uscite <span aria-hidden="true">→</span>
            </a>
            <Link to="/associati" className="btn btn--bordo">
              Come associarsi
            </Link>
          </p>
        </div>
        <Catena />
        <p className="mare">
          <span className="container">
            <span>0 m · il mare</span>
            <span>Da quota zero.</span>
          </span>
        </p>
        {prossima && (
          <div className="casa__prossima">
            <div className="container">
              <Prossima e={prossima} />
            </div>
          </div>
        )}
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

      <Avviso />
      <section className="blocco" id="appuntamenti">
        <div className="container">
          <div className="sale">
            <div>
              <h2>Si sale.</h2>
              <div className="filtro filtro--pillole" role="group" aria-label="Filtra gli appuntamenti">
                {filtri.map(([id, nome]) => (
                  <button key={id} aria-pressed={filtro === id} onClick={() => setFiltro(id)}>
                    {nome}
                  </button>
                ))}
              </div>
            </div>
            <Link to="/calendario" className="sale__tutto">
              Tutto il calendario · {lista.length} {lista.length === 1 ? 'appuntamento' : 'appuntamenti'} <span aria-hidden="true">→</span>
            </Link>
          </div>
          {!lista.length ? (
            <Vuoto />
          ) : visibili.length ? (
            <ul className="schede">
              {visibili.slice(0, 3).map((e) => (
                <Scheda key={e.slug} e={e} />
              ))}
            </ul>
          ) : (
            <p className="sale__niente">Niente in programma per ora. Guarda il resto del calendario.</p>
          )}
        </div>
      </section>

      <section className="numeri">
        <div className="container numeri__riga">
          <p className="numeri__quota">
            <span className="numeri__salto">
              <b>0 →</b> <Contatore a={cima.quota} dopo={'\u00a0m'} />
            </span>
            <span>Dal mare al {cima.nome}. La salita di casa.</span>
          </p>
          <p>
            <Contatore a={9} />
            <span>soci fondatori, 13 dicembre 2026</span>
          </p>
          <p>
            <Contatore a={sezioni.length} />
            <span>famiglie: corsa, trekking, roccia</span>
          </p>
          <p>
            <Contatore a={lista.length} />
            <span>appuntamenti in calendario</span>
          </p>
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
                Chi siamo <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="blocco prima-volta">
        <div className="container">
          <h2>
            Prima volta? <span>Stessa partenza.</span>
          </h2>
          <ol className="passi-casa">
            <li>
              <h3>Scegli un’uscita</h3>
              <p>Guarda livello e fatica: molte sono pensate per chi comincia.</p>
            </li>
            <li>
              <h3>Scrivici</h3>
              <p>
                Una riga, anche solo per chiedere. Ti diciamo se fa per te. <Link to="/contatti">Contatti</Link>
              </p>
            </li>
            <li>
              <h3>Fai la tessera</h3>
              <p>
                {quota.importo} € per tutta la stagione, assicurazione compresa.
              </p>
            </li>
            <li>
              <h3>Ritrovo e zaino</h3>
              <p>Ti mandiamo ora, posto e cosa portare. Si parte insieme, si torna insieme.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="chiusura">
        <Img name="hero-carchio-tramonto" alt="Cresta delle Apuane al tramonto, con il mare sullo sfondo" className="chiusura__foto" />
        <div className="container chiusura__riga">
          <div>
            <h2>La vetta è di tutti.</h2>
            <p>
              Una quota, {quota.importo} €, per uscite e gare. Tessera UISP e assicurazione comprese.
            </p>
            <p className="testa__azioni">
              <Link to="/associati" className="btn btn--giallo">
                Diventa socio <span aria-hidden="true">→</span>
              </Link>
              {scrivici && (
                <a href={scrivici} className="btn btn--bordo btn--bianco" {...(site.whatsapp ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  {site.whatsapp ? 'Scrivici su WhatsApp' : 'Scrivici'}
                </a>
              )}
            </p>
          </div>
          <ul className="chiusura__comprende">
            {quota.comprende.map(([t]) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
