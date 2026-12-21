import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import { Profilo } from '../components/Graphics.jsx'
import { Avviso, CartaPercorso, ListaEventi, km, metri, nomeDisciplina } from '../components/Calendario.jsx'
import { Azioni, Difficolta, PrimaDiPartire } from '../components/Uscire.jsx'
import { fatica } from '../data/uscire.js'
import { dataEstesa, esempio, prossimi, svolta } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { site } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

// Scala del profilo: spazio sopra la cima per i nomi, base sotto il punto più basso.
export function scala(pts) {
  const q = pts.map((p) => p[1])
  const alto = Math.max(...q)
  const basso = Math.min(...q)
  const salto = alto - basso
  return { min: Math.max(0, Math.round(basso - salto * 0.22)), max: Math.round(alto + salto * 0.42), passo: salto > 900 ? 500 : 250 }
}

export default function Uscita({ e }) {
  const p = percorsi[e.percorso]
  const parete = e.disciplina === 'arrampicata'
  const fatta = svolta(e)
  const nome = nomeDisciplina(e.disciplina)
  usePageTitle(e.titolo, `${e.titolo}, ${dataEstesa(e)}, ${e.luogo}. ${e.sommario}`)

  // Finché le uscite sono inventate, queste pagine restano fuori dai motori di ricerca.
  useEffect(() => {
    if (!esempio) return
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.append(meta)
    return () => meta.remove()
  }, [])

  const cima = p.pts.reduce((a, b) => (b[1] > a[1] ? b : a))
  const punti = e.punti.map((x) => ({ ...x, km: x.meta ? cima[0] : x.fine ? p.km : Math.min(x.km, p.km) }))
  const altri = prossimi().filter((x) => x.slug !== e.slug && x.tipo === 'evento').slice(0, 4)

  const dati = [
    ['Quando', dataEstesa(e)],
    ['Dove', e.luogo],
    ['Ritrovo', e.ritrovo],
    ...(parete ? [['Quota massima', `${metri(p.max)} m`]] : [['Percorso', `${km(p.km)} km, ${metri(p.su)} m di salita`]]),
    ['Livello', e.livello],
    ...(e.tecnica || e.grado || fatica(e, p) ? [['Difficoltà', <Difficolta key="d" e={e} p={p} />]] : []),
    ...(fatta ? (e.racconto?.partecipanti ? [['Partecipanti', e.racconto.partecipanti]] : []) : [['Posti', e.posti], ['Partecipazione', 'Riservata ai soci']]),
  ]

  return (
    <article className={`evento evento--${e.tipo}`}>
      <section className="testa testa--evento">
        <div className="container evento__testa">
          <div>
            <p className="evento__tipo">
              {fatta ? 'Uscita sociale svolta' : 'Uscita sociale'}, {nome.toLowerCase()}
            </p>
            <h1>{e.titolo}</h1>
            <p className="evento__data">{dataEstesa(e)}</p>
            <p>{e.sommario}</p>
            {!fatta && <Azioni e={e} />}
          </div>
          <CartaPercorso nome={e.percorso} cima={parete ? e.punti[0].km / p.km : undefined} />
        </div>
      </section>
      <Avviso />

      <section className="sezione sezione--stretta">
        <div className="container due">
          <div className="testo testo--grande">
            {e.testo.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <dl className="dati">
            {dati.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="evento__profilo">
        <div className="container titolo">
          <h2>{parete ? 'La montagna in sezione' : 'Profilo altimetrico'}</h2>
          <p>
            {parete
              ? `Un taglio di ${km(p.km)} km attraverso la cima, dal modello del terreno.`
              : `${km(p.km)} km e ${metri(p.su)} metri di salita, stimati dal modello del terreno.`}
          </p>
        </div>
        <Profilo percorso={p} titolo={`Profilo di ${e.titolo}`} punti={punti} {...scala(p.pts)} />
      </section>

      <figure className="fotona curve-foto">
        <Img name={e.foto} alt={`${nome} sulle Alpi Apuane`} />
      </figure>

      <section className="sezione">
        <div className="container due">
          <div>
            <h2>Programma</h2>
            <ol className="orari">
              {e.programma.map(([ora, cosa]) => (
                <li key={ora + cosa}>
                  <b>{ora}</b>
                  <span>{cosa}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>Cosa portare</h2>
            <ul className="zaino">
              {e.portare.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {fatta && e.racconto && (
        <section className="sezione">
          <div className="container due">
            <h2>Com’è andata</h2>
            <div className="testo testo--grande">
              {e.racconto.testo.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          {e.racconto.foto?.length > 0 && (
            <div className="container racconto__foto">
              {e.racconto.foto.map((f) => (
                <Img key={f} name={f} alt={`${e.titolo}, foto dell’uscita`} sizes="(max-width: 800px) 100vw, 33vw" />
              ))}
            </div>
          )}
        </section>
      )}

      {!fatta && <PrimaDiPartire e={e} />}

      {!fatta && (
      <section className="invito">
        <div className="container invito__riga">
          <div>
            <h2>Vuoi venire?</h2>
            <p>
              {esempio
                ? 'Questa uscita è un esempio, quindi non ci si può ancora iscrivere. Le uscite vere saranno riservate ai soci.'
                : 'Le uscite sono per i soci. Scrivici per prenotare il posto, o iscriviti all’associazione.'}
            </p>
          </div>
          {!esempio && site.email ? (
            <a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent(`Iscrizione: ${e.titolo}`)}`}>
              Scrivici per iscriverti
            </a>
          ) : (
            <Link to="/associati" className="btn">
              Diventa socio
            </Link>
          )}
        </div>
      </section>
      )}

      <section className="sezione sezione--bassa">
        <div className="container">
          <div className="titolo">
            <h2>Altre uscite sociali</h2>
            <Link to="/calendario">Tutto il calendario</Link>
          </div>
          <ListaEventi lista={altri} filtro={false} />
        </div>
      </section>
    </article>
  )
}
