import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import { Profilo } from '../components/Graphics.jsx'
import { Avviso, CartaPercorso, ListaEventi, km, metri } from '../components/Calendario.jsx'
import { disciplines } from '../data/disciplines.js'
import { dataEstesa, esempio, prossimi } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { site } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

// Scala del profilo: spazio sopra la cima per i nomi, base sotto il punto più basso.
function scala(pts) {
  const q = pts.map((p) => p[1])
  const alto = Math.max(...q)
  const basso = Math.min(...q)
  const salto = alto - basso
  return { min: Math.max(0, Math.round(basso - salto * 0.22)), max: Math.round(alto + salto * 0.42), passo: salto > 900 ? 500 : 250 }
}

export default function Evento({ e }) {
  const p = percorsi[e.percorso]
  const gara = e.tipo === 'gara'
  const parete = e.disciplina === 'arrampicata'
  const d = disciplines.find((x) => x.slug === e.disciplina)
  usePageTitle(e.titolo, `${e.titolo}, ${dataEstesa(e)}, ${e.luogo}. ${e.sommario}`)

  // Finché gli appuntamenti sono inventati, queste pagine restano fuori dai motori di ricerca.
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
  const altri = prossimi().filter((x) => x.slug !== e.slug && (x.disciplina === e.disciplina || x.tipo === e.tipo)).slice(0, 4)

  const dati = [
    ['Quando', dataEstesa(e)],
    ['Dove', e.luogo],
    ['Ritrovo', e.ritrovo],
    ...(parete ? [['Quota massima', `${metri(p.max)} m`]] : gara ? [] : [['Percorso', `${km(p.km)} km, ${metri(p.su)} m di salita`]]),
    ['Livello', e.livello],
    ['Posti', e.posti],
    ...(gara ? [] : [['Partecipazione', 'Riservata ai soci']]),
  ]

  return (
    <article className={`evento evento--${e.tipo}`}>
      <section className="testa testa--evento">
        <div className="container evento__testa">
          <div>
            <p className="evento__tipo">
              {gara ? 'Gara di ' : ''}
              {gara ? d.name.toLowerCase() : d.name}
            </p>
            <h1>{e.titolo}</h1>
            <p className="evento__data">{dataEstesa(e)}</p>
            <p>{e.sommario}</p>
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

      {gara && (
        <section className="sezione sezione--bassa">
          <div className="container">
            <h2>{e.distanze.length > 1 ? 'Le distanze' : 'La gara in breve'}</h2>
            <div className="tabella">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Percorso</th>
                    <th scope="col">Lunghezza</th>
                    <th scope="col">Salita</th>
                    <th scope="col">Partenza</th>
                    <th scope="col">Tempo limite</th>
                    <th scope="col">Iscrizione</th>
                  </tr>
                </thead>
                <tbody>
                  {e.distanze.map((x) => (
                    <tr key={x.nome}>
                      <th scope="row">{x.nome}</th>
                      <td data-nome="Lunghezza">{km(percorsi[x.percorso].km)} km</td>
                      <td data-nome="Salita">{metri(percorsi[x.percorso].su)} m</td>
                      <td data-nome="Partenza">{x.partenza}</td>
                      <td data-nome="Tempo limite">{x.limite}</td>
                      <td data-nome="Iscrizione">{x.quota} €</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <figure className="fotona">
        <Img name={e.foto} alt={`${d.name} sulle Alpi Apuane`} />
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
            <h2>{gara ? 'Materiale obbligatorio' : 'Cosa portare'}</h2>
            <ul className="zaino">
              {e.portare.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            {e.ristori && <p className="evento__ristori">Ristori: {e.ristori.join(', ')}.</p>}
          </div>
        </div>
      </section>

      <section className="invito">
        <div className="container invito__riga">
          <div>
            <h2>{gara ? 'Iscrizione alla gara' : 'Vuoi venire?'}</h2>
            <p>
              {esempio
                ? 'Questo appuntamento è un esempio, quindi non ci si può iscrivere.'
                : gara
                  ? 'Serve il certificato medico agonistico in corso di validità. Scrivici indicando nome, distanza e società.'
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

      <section className="sezione sezione--bassa">
        <div className="container">
          <div className="titolo">
            <h2>Altri appuntamenti</h2>
            <Link to="/calendario">Tutto il calendario</Link>
          </div>
          <ListaEventi lista={altri} filtro={false} />
        </div>
      </section>
    </article>
  )
}
