import { Link } from 'react-router-dom'
import { Profilo } from '../components/Graphics.jsx'
import { ListaEventi, LogoGara, km, metri, nomeDisciplina, presenze } from '../components/Calendario.jsx'
import { dataEstesa, prossimi } from '../data/eventi.js'
import { controllo } from '../data/gare.js'
import { profiliGare } from '../data/profiliGare.js'
import { scala } from './Uscita.jsx'
import usePageTitle from '../usePageTitle.js'

const fuori = { target: '_blank', rel: 'noopener noreferrer' }
const vuoto = 'Da comunicare'

export default function Gara({ e }) {
  const p = profiliGare[e.profilo]
  const quote = e.distanze.some((x) => x.quota)
  const altre = prossimi().filter((x) => x.tipo === 'gara' && x.slug !== e.slug)
  usePageTitle(e.titolo, `${e.titolo}, ${dataEstesa(e)}, ${e.luogo}. ${e.sommario}`)

  const dati = [
    ['Quando', `${dataEstesa(e)}${e.daConfermare ? ', da confermare' : ''}`],
    ['Dove', e.luogo],
    ['Tipo di gara', nomeDisciplina(e.disciplina)],
    ['Organizza', e.organizza],
    ['Nostre presenze', presenze(e)],
    ...(e.requisiti ? [['Per iscriversi', e.requisiti]] : []),
    [
      'Sito ufficiale',
      <a key="s" className="sito" href={e.sito} {...fuori}>
        {new URL(e.sito).hostname.replace('www.', '')}
      </a>,
    ],
  ]

  return (
    <article className="evento evento--gara">
      <section className="testa testa--evento">
        <div className="container evento__testa">
          <div>
            <p className="evento__tipo">Gara, {nomeDisciplina(e.disciplina).toLowerCase()}</p>
            <h1>{e.titolo}</h1>
            <p className="evento__data">{dataEstesa(e)}</p>
            {e.daConfermare && <p>Data da confermare.</p>}
            <p>{e.sommario}</p>
          </div>
          <LogoGara e={e} className="logogara--grande" />
        </div>
      </section>

      <section className="sezione sezione--stretta">
        <div className="container due">
          <div className="testo testo--grande">
            {e.testo.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div>
            <h2 className="nascosto">Dettagli</h2>
            <dl className="dati">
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

      {p && (
        <section className="evento__profilo">
          <div className="container titolo">
            <h2>Profilo altimetrico</h2>
            <p>{e.profiloDi}, {e.tratta}. Dalla traccia GPX pubblicata dagli organizzatori.</p>
          </div>
          <Profilo percorso={p} titolo={`Profilo di ${e.titolo}`} punti={e.punti.map((x) => ({ ...x, km: Math.min(x.km, p.km) }))} {...scala(p.pts)} />
        </section>
      )}

      <section className="sezione sezione--bassa">
        <div className="container">
          <h2>{e.distanze.length > 1 ? 'Le distanze' : 'La distanza'}</h2>
          <div className="tabella">
            <table>
              <thead>
                <tr>
                  <th scope="col">Percorso</th>
                  <th scope="col">Lunghezza</th>
                  <th scope="col">Salita</th>
                  <th scope="col">Partenza</th>
                  <th scope="col">Tempo limite</th>
                  {quote && <th scope="col">Iscrizione</th>}
                </tr>
              </thead>
              <tbody>
                {e.distanze.map((x) => (
                  <tr key={x.nome}>
                    <th scope="row">{x.nome}</th>
                    <td data-nome="Lunghezza">{x.km === 21.097 ? '21,097' : km(x.km)} km</td>
                    <td data-nome="Salita">{x.salita || `${metri(x.su)} m`}</td>
                    <td data-nome="Partenza">{x.partenza || vuoto}</td>
                    <td data-nome="Tempo limite">{x.limite || vuoto}</td>
                    {quote && <td data-nome="Iscrizione">{x.quota || vuoto}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="postilla">{e.note}</p>
          {e.portare && (
            <div className="evento__materiale">
              <h2>Materiale obbligatorio</h2>
              {e.portareDi && <p>{e.portareDi}</p>}
              <ul className="zaino">
                {e.portare.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="invito">
        <div className="container invito__riga">
          <div>
            <h2>Vuoi correre con noi?</h2>
            <p>Ci si iscrive dal sito ufficiale della gara. Per correre con la nostra squadra serve essere soci.</p>
          </div>
          <a className="btn" href={e.iscrizioni || e.sito} {...fuori}>
            {e.iscrizioni ? 'Iscrizioni ufficiali' : 'Sito ufficiale'}
          </a>
        </div>
      </section>

      <section className="sezione sezione--bassa">
        <div className="container">
          <p className="postilla postilla--fonte">
            La gara è organizzata da {e.organizza}, a cui appartiene il logo. Dati da{' '}
            <a href={e.sito} {...fuori}>
              {new URL(e.sito).hostname.replace('www.', '')}
            </a>
            {e.fonte && (
              <>
                {' e dal '}
                <a href={e.fonte.a} {...fuori}>
                  {e.fonte.nome}
                </a>
              </>
            )}
            , controllati il {controllo}. Orari e percorsi possono cambiare: fa fede l’organizzatore.
          </p>
          <div className="titolo">
            <h2>Le altre gare</h2>
            <Link to="/calendario">Tutto il calendario</Link>
          </div>
          <ListaEventi lista={altre} filtro={false} />
        </div>
      </section>
    </article>
  )
}
