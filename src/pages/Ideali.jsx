import Img from '../components/Img.jsx'
import Gallery from '../components/Gallery.jsx'
import Invito from '../components/Invito.jsx'
import { site } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

const impegni = [
  { title: 'Lasciare pulito', text: 'I rifiuti tornano a valle con noi, anche quelli che troviamo. Restiamo sui sentieri e non tagliamo i versanti.' },
  { title: 'Documentare', text: 'Foto, tracce e segnalazioni di frane, sentieri danneggiati e abusi che incontriamo durante le uscite.' },
  { title: 'Esporsi', text: 'Sosteniamo le iniziative di Apuane Libere per la tutela della catena e partecipiamo alle mobilitazioni.' },
  { title: 'Aspettare tutti', text: 'Si sale insieme e si torna insieme. Le uscite sono pensate per livelli diversi, senza selezione.' },
  { title: 'Rispettare chi ci vive', text: 'Paesi, alpeggi, fauna, chi lavora la terra. Quando possiamo, ci fermiamo a mangiare e dormire lì.' },
  { title: 'Saper rinunciare', text: 'Se il meteo o le condizioni non vanno, si torna indietro.' },
]

const cave = [
  { name: 'env-sagro-cave', caption: 'Bacini estrattivi visti dal Monte Sagro' },
  { name: 'env-altissimo-gradoni', caption: 'Gradoni di cava sul Monte Altissimo' },
  { name: 'env-cervaiole-colata', caption: 'Ravaneto sotto la cresta delle Cervaiole' },
  { name: 'env-corchia', caption: 'Cave sul Monte Corchia' },
  { name: 'env-cava-sotterranea', caption: 'Dentro una cava in galleria' },
  { name: 'env-val-serenaia', caption: 'Val Serenaia, sotto le creste' },
]

const mobilitazioni = [
  { name: 'man-striscione-2', caption: 'Lo striscione steso lungo la via di cava' },
  { name: 'man-corteo', caption: 'Corteo tra i ravaneti' },
  { name: 'man-megafono', caption: 'Un intervento al megafono' },
  { name: 'man-cava-dall-alto', caption: 'Il presidio dall’alto' },
  { name: 'man-raduno', caption: 'Il raduno al termine della marcia' },
  { name: 'man-fila', caption: 'In fila sulla strada di cava' },
]

export default function Ideali() {
  usePageTitle('Ideali', 'Sport in montagna e tutela delle Alpi Apuane: in cosa crede Apuane Libere Outdoor.')

  return (
    <>
      <section className="cave cave--testa">
        <div className="container cave__testo">
          <h1>Facciamo sport su montagne che vengono scavate</h1>
          <div className="testo">
            <p>
              Le Apuane sono Parco Regionale dal 1985 e Geoparco mondiale UNESCO dal 2011. Dentro il Parco, secondo Apuane
              Libere, ci sono 39 bacini estrattivi e circa 70 cave attive.
            </p>
          </div>
        </div>
        <Img name="env-sagro-ferite" alt="Versanti scavati dalle cave di marmo, visti dal Monte Sagro" priority />
      </section>

      <section className="sezione">
        <div className="container due">
          <div className="testo testo--grande">
            <p>
              Chi corre, arrampica o cammina qui conosce le creste una per una, e vede quando cambiano. Le strade di
              arroccamento, i ravaneti, le cime abbassate si notano meglio dall’alto che da valle.
            </p>
            <p>
              Per questo teniamo insieme le due cose: portare più gente possibile in montagna, e fare la nostra parte
              perché la montagna resti.
            </p>
          </div>
          <blockquote className="nota">
            <p>«Senza impegno non ci sarà futuro per le Alpi Apuane!»</p>
            <cite>Apuane Libere</cite>
          </blockquote>
        </div>
      </section>

      <section className="sezione sezione--ghiaia">
        <div className="container due">
          <h2>I nostri impegni</h2>
          <dl className="elenco">
            {impegni.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sezione">
        <div className="container">
          <div className="titolo">
            <h2>Quello che si vede dall’alto</h2>
            <p>Cave, ravaneti e strade di arroccamento fotografati dai soci.</p>
          </div>
          <Gallery items={cave} />
        </div>
      </section>

      <section className="sezione sezione--attaccata">
        <div className="container">
          <div className="titolo">
            <h2>Le mobilitazioni</h2>
            <p>Momenti delle manifestazioni per la difesa delle Apuane.</p>
          </div>
          <Gallery items={mobilitazioni} />
        </div>
      </section>

      <section className="sezione sezione--ghiaia">
        <div className="container due">
          <h2>Il rapporto con Apuane Libere</h2>
          <div className="testo">
            <p>
              Apuane Libere è un’organizzazione di volontariato nata il 25 aprile 2021. Si occupa di tutela: monitoraggio,
              esposti, ricorsi, incontri nelle scuole. È apartitica e aconfessionale e segue i principi della non violenza.
            </p>
            <p>
              Apuane Libere Outdoor è un ente separato, con soci e attività proprie, che ne condivide finalità e scopi. Noi
              ci occupiamo della parte sportiva.
            </p>
            <p>
              <a href={site.partner.url} target="_blank" rel="noreferrer">
                Vai al sito di Apuane Libere
              </a>
            </p>
          </div>
        </div>
      </section>

      <Invito titolo="Se la pensi come noi, iscriviti." />
    </>
  )
}
