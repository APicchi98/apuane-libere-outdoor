import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import Gallery from '../components/Gallery.jsx'
import Invito from '../components/Invito.jsx'
import { Avviso, ListaEventi } from '../components/Calendario.jsx'
import { prossimi } from '../data/eventi.js'
import { getSezione, sezioni } from '../data/disciplines.js'
import usePageTitle from '../usePageTitle.js'

const captions = {
  'sky-tambura-neve': 'Prima neve sulle creste della Tambura',
  'sky-carchio-cresta': 'Cresta del Monte Carchio',
  'sky-pania-cresta': 'Verso la Pania della Croce',
  'sky-sella-cresta': 'Creste sopra il Passo Sella',
  'sky-sagro-alba': 'Alba sul Monte Sagro',
  'trail-arnetola-sentiero': 'Sentiero sopra la Valle di Arnetola',
  'trail-matanna': 'Apuane meridionali, verso il Matanna',
  'trail-sella-prati': 'Crinale erboso al Passo Sella',
  'trail-carchio-prati': 'Prati in quota sul Carchio',
  'trail-carchio-luce': 'Controluce dal Carchio',
  'climb-altissimo-pareti': 'La parete sud del Monte Altissimo',
  'climb-tambura-guglie': 'Lame di roccia sulla Tambura',
  'climb-grondilice-enrosadira': 'Il Grondilice al tramonto',
  'climb-altissimo-vette': 'Le pareti del Monte Altissimo',
  'climb-cervaiole-blocchi': 'Blocchi di marmo sul Carchio',
  'trek-bivacco-aronte': 'Bivacco Aronte, 1642 m',
  'trek-porta-aronte': 'La porta del Bivacco Aronte',
  'trek-rifugio-sella': 'Ricovero in pietra sotto la vetta',
  'trek-cancello': 'Creste oltre il cancello',
  'trek-capre': 'Capre sulle placche di marmo',
  'trek-altissimo-alba': 'Alba dal Monte Altissimo',
}

export default function Sezione({ slug }) {
  const d = getSezione(slug)
  const lista = prossimi().filter((e) => d.discipline.includes(e.disciplina))
  usePageTitle(`${d.name}: ${d.elenco.join(', ').toLowerCase()}`, `${d.famiglia} sulle Alpi Apuane con Apuane Libere Outdoor ASD. ${d.short}`)

  return (
    <>
      <figure className="fotona fotona--titolo curve-foto">
        <Img name={d.photo.name} alt={d.photo.caption} priority />
        <div className="fotona__sopra">
          <div className="container">
            <h1 className="in-linea">
              {d.name}. <span>{d.claim}</span>
            </h1>
            <figcaption>{d.photo.caption}</figcaption>
          </div>
        </div>
      </figure>

      <section className="sezione">
        <div className="container testo testo--grande">
          {d.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="sezione sezione--attaccata curve">
        <div className="container">
          <h2 className="attivita__titolo">Cosa facciamo</h2>
          <ul className="attivita">
            {d.attivita.map((a) => (
              <li key={a.nome}>
                <h3>
                  {a.nome}
                  {a.presto && <span className="presto">Coming soon</span>}
                </h3>
                <p>{a.testo}</p>
              </li>
            ))}
          </ul>
          {d.gare && (
            <div className="gare-uisp">
              <div>
                <h3>{d.gare.titolo}</h3>
                <p>{d.gare.testo}</p>
              </div>
              <p className="gare-uisp__azioni">
                <Link to="/calendario" className="btn">
                  Gare in calendario
                </Link>
                {d.record && (
                  <Link to="/record" className="btn btn--chiaro">
                    FKT e record
                  </Link>
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      {lista.length > 0 && (
        <section className="sezione sezione--attaccata">
          {lista.some((e) => e.tipo === 'evento') && <Avviso />}
          <div className="container appuntamenti">
            <h2>In calendario</h2>
            <ListaEventi lista={lista} filtro={false} />
          </div>
        </section>
      )}

      <section className="sezione sezione--attaccata curve">
        <div className="container">
          <Gallery items={d.gallery.map((name) => ({ name, caption: captions[name] }))} />
        </div>
      </section>

      <nav className="container altre altre--due" aria-label="Le altre attività">
        {sezioni
          .filter((x) => x.slug !== slug)
          .map((x) => (
            <Link key={x.slug} to={`/${x.slug}`}>
              {x.name}
              <small>{x.elenco.join('\u00a0· ')}</small>
            </Link>
          ))}
      </nav>

      <Invito />
    </>
  )
}
