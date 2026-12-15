import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import Gallery from '../components/Gallery.jsx'
import Invito from '../components/Invito.jsx'
import { MiniProfilo, Profilo } from '../components/Graphics.jsx'
import { Avviso, ListaEventi } from '../components/Calendario.jsx'
import { prossimi } from '../data/eventi.js'
import { disciplines, getDiscipline } from '../data/disciplines.js'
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
  'climb-tizzano': 'Pareti e guglie delle Apuane meridionali',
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

export default function Discipline({ slug }) {
  const d = getDiscipline(slug)
  const { titolo, testo, ...disegno } = d.profilo
  const lista = prossimi().filter((e) => e.disciplina === slug)
  usePageTitle(d.name, `${d.name} sulle Alpi Apuane con Apuane Libere Outdoor ASD. ${d.short}`)

  return (
    <>
      <section className="testa">
        <div className="container testa__testo">
          <h1>{d.name}</h1>
          <p>{d.claim}</p>
        </div>
        <Profilo slug={slug} titolo={titolo} {...disegno} />
      </section>

      <section className="didascalia container">
        <h2>{titolo}</h2>
        <p>{testo}</p>
      </section>

      <figure className="fotona">
        <Img name={d.photo.name} alt={d.photo.caption} priority />
        <figcaption className="container">{d.photo.caption}</figcaption>
      </figure>

      <section className="sezione">
        <div className="container due">
          <div className="testo testo--grande">
            {d.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="nota">
            <h2>Che livello serve</h2>
            <p>{d.level}</p>
          </div>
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

      <section className="sezione sezione--ghiaia">
        <div className="container due">
          <div className="testo">
            <h2>Cosa vogliamo fare</h2>
            <p>
              L’associazione è appena nata. Queste sono le attività a cui stiamo lavorando.
            </p>
          </div>
          <dl className="elenco">
            {d.activities.map((a) => (
              <div key={a.title}>
                <dt>{a.title}</dt>
                <dd>{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sezione">
        <div className="container due">
          <div>
            <h2>Cosa portare</h2>
            <ul className="zaino">
              {d.gear.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div className="testo">
            <h2>Sicurezza</h2>
            <p>
              Sulle Apuane il meteo cambia in fretta, l’erba ripida è scivolosa e molti sentieri attraversano tratti
              esposti. Controlla le previsioni, lascia detto a qualcuno dove vai e torna indietro se qualcosa non va.
            </p>
            <p>
              Per le emergenze il numero è il <a href="tel:112">112</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="sezione sezione--attaccata">
        <div className="container">
          <Gallery items={d.gallery.map((name) => ({ name, caption: captions[name] }))} />
        </div>
      </section>

      <nav className="container altre" aria-label="Altre discipline">
        {disciplines
          .filter((x) => x.slug !== slug)
          .map((x) => (
            <Link key={x.slug} to={`/${x.slug}`}>
              <MiniProfilo slug={x.slug} />
              {x.name}
            </Link>
          ))}
      </nav>

      <Invito />
    </>
  )
}
