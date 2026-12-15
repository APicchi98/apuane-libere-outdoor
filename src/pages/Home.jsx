import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import Tabella from '../components/Tabella.jsx'
import { Catena } from '../components/Graphics.jsx'
import { Avviso, km, lunghezze, metri, nomeDisciplina, presenze } from '../components/Calendario.jsx'
import { anno, giorno, mese, prossimi } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { disciplines } from '../data/disciplines.js'
import { adesioni, quota } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

const sezioni = [
  { a: '/associati', nome: 'Diventa socio', testo: 'Come iscriversi e modulo di adesione' },
  { a: '/contatti', nome: 'Contatti', testo: 'Recapiti e dati dell’associazione' },
  { a: '/contatti#tessere', nome: 'Tessere', testo: 'Agonistica, non agonistica e tipi di tessera UISP' },
  { a: '/contatti#assicurazione', nome: 'Assicurazione', testo: 'Cosa copre la tessera e da quando' },
  { a: '/merchandising', nome: 'Merchandising', testo: 'Maglie, scaldacollo e adesivi' },
  { a: '/ideali', nome: 'Ideali', testo: 'Perché lo sport e la tutela delle Apuane stanno insieme' },
]

export default function Home() {
  usePageTitle('', 'Apuane Libere Outdoor ASD: skyrunning, trail running, arrampicata e trekking sulle Alpi Apuane. Affiliata UISP.')
  const lista = prossimi()

  return (
    <>
      <section className="testa testa--home">
        <div className="container testa__testo">
          <h1>Sport di montagna sulle Alpi Apuane</h1>
          <div>
            <p>Associazione sportiva dilettantistica affiliata UISP. Corriamo, arrampichiamo e camminiamo sulle Apuane.</p>
            <Link to="/associati" className="btn">
              Diventa socio
            </Link>
          </div>
        </div>
        <Catena />
      </section>

      <section className="blocco">
        <div className="container">
          <h2>Attività</h2>
          <Tabella
            titolo="Le attività dell’associazione"
            className="tab--link tab--attivita"
            colonne={['Attività', 'Di cosa si tratta', 'Un percorso tipo']}
            righe={disciplines.map((d, i) => ({
              id: d.slug,
              celle: [
                <Link key="l" to={`/${d.slug}`}>
                  <span className="tab__numero">{i + 1}</span>
                  {d.name}
                </Link>,
                d.short,
                d.profilo.titolo,
              ],
            }))}
          />
        </div>
      </section>

      <Avviso />
      <section className="blocco">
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
            <p>Non ci sono appuntamenti in programma.</p>
          )}
        </div>
      </section>

      <figure className="fotona fotona--bassa">
        <Img name="hero-carchio-tramonto" alt="Cresta delle Apuane al tramonto, con il mare sullo sfondo" />
      </figure>

      <section className="blocco">
        <div className="container blocco__due">
          <div>
            <h2>Associarsi</h2>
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
          <div>
            <h2>Vai a</h2>
            <Tabella
              titolo="Le altre sezioni del sito"
              className="tab--link tab--stretta"
              colonne={['Sezione', 'Cosa trovi']}
              righe={sezioni.map((s) => ({
                id: s.a,
                celle: [
                  <Link key="l" to={s.a}>
                    {s.nome}
                  </Link>,
                  s.testo,
                ],
              }))}
            />
          </div>
        </div>
      </section>
    </>
  )
}
