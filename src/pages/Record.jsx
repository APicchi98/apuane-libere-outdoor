import { Link } from 'react-router-dom'
import Tabella from '../components/Tabella.jsx'
import { km, metri } from '../components/Calendario.jsx'
import { categorie, controlloFkt, percorsiRecord, stili } from '../data/record.js'
import usePageTitle from '../usePageTitle.js'

const data = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
const fuori = { target: '_blank', rel: 'noopener noreferrer' }

export default function Record() {
  usePageTitle('Record', 'Gli FKT delle Alpi Apuane, i tempi più veloci conosciuti sulle grandi traversate, e i record dei nostri soci.')
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1 className="in-linea">
            Record. <span>I tempi più veloci conosciuti sulle grandi traversate delle Apuane, e quelli dei nostri soci.</span>
          </h1>
          <nav className="indice" aria-label="In questa pagina">
            {percorsiRecord.map((r) => (
              <Link key={r.id} to={`#${r.id}`}>
                {r.sigla || r.nome}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="sezione sezione--stretta">
        <div className="container due">
          <div className="testo">
            <p>
              Un FKT, <i>Fastest Known Time</i>, è il tempo più veloce conosciuto su un percorso fuori dalle gare. Li raccoglie
              e li verifica il sito <a href="https://fastestknowntime.com/" {...fuori}>fastestknowntime.com</a>, con tre
              stili: con assistenza, in autosufficienza e senza assistenza.
            </p>
          </div>
          <p className="postilla">
            Dati dalle pagine ufficiali, controllati il {controlloFkt}. Prima di provarci leggi lì regole e percorso aggiornati.
          </p>
        </div>
      </section>

      {percorsiRecord.map((r, i) => (
        <section key={r.id} id={r.id} className={`sezione ${i % 2 ? '' : 'sezione--ghiaia'}`}>
          <div className="container">
            <div className="titolo">
              <h2>{r.nome}</h2>
              {r.fkt && (
                <a href={r.fkt.url} {...fuori}>
                  Pagina ufficiale
                </a>
              )}
            </div>
            <div className="due record__testa">
              <p>{r.testo}</p>
              <dl className="dati">
                <div>
                  <dt>Percorso</dt>
                  <dd>
                    {km(r.km)} km, {metri(r.su)} m di salita
                  </dd>
                </div>
                <div>
                  <dt>{r.da === r.a ? 'Anello' : 'Da – a'}</dt>
                  <dd>{r.da === r.a ? `Da ${r.da}` : `${r.da} – ${r.a}`}</dd>
                </div>
              </dl>
            </div>
            {r.fkt && (
              <Tabella
                titolo={`FKT, ${r.nome}`}
                colonne={['Categoria', 'Stile', 'Chi', 'Tempo', 'Data']}
                righe={r.fkt.record.map((x) => ({
                  id: x.chi + x.stile,
                  celle: [categorie[x.chi], stili[x.stile], x.nome, <b key="t">{x.tempo}</b>, data(x.data)],
                }))}
              />
            )}
            <h3 className="record__soci">I nostri soci</h3>
            {r.soci.length ? (
              <Tabella
                titolo={`Tempi dei soci, ${r.nome}`}
                colonne={['Socio', 'Stile', 'Tempo', 'Data', 'Traccia']}
                righe={[...r.soci]
                  .sort((a, b) => a.tempo.localeCompare(b.tempo, 'it', { numeric: true }))
                  .map((x) => ({
                    id: x.nome + x.data,
                    celle: [
                      x.nome,
                      stili[x.stile] || '',
                      <b key="t">{x.tempo}</b>,
                      data(x.data),
                      x.link ? (
                        <a key="l" href={x.link} {...fuori}>
                          Apri
                        </a>
                      ) : (
                        ''
                      ),
                    ],
                  }))}
              />
            ) : (
              <p className="postilla">Ancora nessun socio. Se la fai, mandaci la traccia: il tuo tempo va qui.</p>
            )}
          </div>
        </section>
      ))}
    </>
  )
}
