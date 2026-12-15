import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import Gallery from '../components/Gallery.jsx'
import Invito from '../components/Invito.jsx'
import { Carta, MiniProfilo } from '../components/Graphics.jsx'
import { disciplines } from '../data/disciplines.js'
import usePageTitle from '../usePageTitle.js'

const foto = [
  { name: 'gal-enrosadira', caption: 'Ultima luce sulle creste, dal Monte Carchio' },
  { name: 'sky-sagro-alba', caption: 'Alba sul Monte Sagro' },
  { name: 'trek-bivacco-aronte', caption: 'Bivacco Aronte, 1642 m' },
  { name: 'gal-pania-tramonto', caption: 'Tramonto d’inverno dalla Pania della Croce' },
  { name: 'gal-arnetola-autunno', caption: 'Autunno in Valle di Arnetola' },
  { name: 'gal-carchio-panorama', caption: 'Le Apuane al tramonto, dal Carchio' },
]

export default function Attivita() {
  usePageTitle('Attività', 'Skyrunning, trail running, arrampicata e trekking sulle Alpi Apuane con Apuane Libere Outdoor ASD.')
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1>Attività</h1>
          <p>Quattro discipline. Accanto a ognuna c’è il profilo reale di un suo terreno, tutti alla stessa scala.</p>
        </div>
      </section>

      <section className="sezione sezione--stretta">
        <div className="container">
          <ul className="righe">
            {disciplines.map((d) => (
              <li key={d.slug} className="riga">
                <Img name={d.cover} alt="" sizes="(max-width: 800px) 100vw, 34vw" />
                <div className="riga__testo">
                  <h2>
                    <Link to={`/${d.slug}`}>{d.name}</Link>
                  </h2>
                  <p>{d.short}</p>
                </div>
                <div className="riga__profilo">
                  <MiniProfilo slug={d.slug} />
                  <p>{d.profilo.titolo}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sezione sezione--ghiaia">
        <div className="container terreno">
          <div className="testo">
            <h2>Il terreno</h2>
            <p>
              In bianco le zone sopra i 1.500 metri, in rosso i percorsi dei quattro profili. Le curve di livello sono ogni
              100 metri.
            </p>
            <p>
              Tra Pizzo d’Uccello e l’Altissimo ci sono poco più di dieci chilometri in linea d’aria: si può correre in
              cresta al mattino ed essere in falesia il pomeriggio.
            </p>
          </div>
          <Carta />
        </div>
      </section>

      <section className="sezione">
        <div className="container">
          <div className="titolo">
            <h2>Le Apuane fotografate dai soci</h2>
          </div>
          <Gallery items={foto} />
        </div>
      </section>

      <Invito />
    </>
  )
}
