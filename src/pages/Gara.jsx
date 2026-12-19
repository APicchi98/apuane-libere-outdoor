import { Link } from 'react-router-dom'
import { ListaEventi, LogoGara, km, metri, nomeDisciplina, presenze, squadra } from '../components/Calendario.jsx'
import Tabella from '../components/Tabella.jsx'
import { dataEstesa, prossimi } from '../data/eventi.js'
import { site } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

const fuori = { target: '_blank', rel: 'noopener noreferrer' }

export default function Gara({ e }) {
  const altre = prossimi().filter((x) => x.tipo === 'gara' && x.slug !== e.slug)
  usePageTitle(e.titolo, `${e.titolo}, ${dataEstesa(e)}, ${e.luogo}. ${e.sommario}`)

  const dati = [
    ['Quando', `${dataEstesa(e)}${e.daConfermare ? ', da confermare' : ''}`],
    ['Dove', e.luogo],
    ['Tipo di gara', nomeDisciplina(e.disciplina)],
    ['Organizza', e.organizza],
    ['Nostre presenze', presenze(e)],
    ...(e.scontoSoci ? [['Sconto soci', e.scontoSoci]] : []),
    [
      'Per maggiori info',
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

      <section className="gara__distanze">
        <div className="container">
          <h2>{e.distanze.length > 1 ? 'Le distanze' : 'La distanza'}</h2>
          <Tabella
            titolo={`Distanze di ${e.titolo}`}
            className="tab--distanze"
            colonne={['Percorso', 'Lunghezza', 'Salita', 'Squadra Apuane Libere Outdoor']}
            righe={e.distanze.map((x) => ({
              id: x.nome,
              celle: [x.nome, `${x.km === 21.097 ? '21,097' : km(x.km)} km`, x.salita || `${metri(x.su)} m`, squadra(x)],
            }))}
          />
        </div>
      </section>

      <section className="invito">
        <div className="container invito__riga">
          <div>
            <h2>Vuoi correre con noi?</h2>
            <p>
              {site.email && site.gruppoWhatsapp
                ? 'Scrivici alla nostra mail oppure sul gruppo WhatsApp.'
                : site.email
                  ? 'Scrivici alla nostra mail.'
                  : site.gruppoWhatsapp
                    ? 'Scrivici sul gruppo WhatsApp.'
                    : 'Iscriviti all’associazione: ti diremo come partecipare insieme alla squadra.'}
            </p>
          </div>
          {!site.email && !site.gruppoWhatsapp && (
            <Link to="/associati" className="btn">
              Diventa socio
            </Link>
          )}
          {(site.email || site.gruppoWhatsapp) && (
            <div className="invito__contatti">
              {site.email && (
                <a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent(e.titolo)}`}>
                  Scrivi una mail
                </a>
              )}
              {site.gruppoWhatsapp && (
                <a className="btn" href={site.gruppoWhatsapp} {...fuori}>
                  Gruppo WhatsApp
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="sezione sezione--bassa">
        <div className="container">
          <div className="titolo">
            <h2>Altre gare</h2>
            <Link to="/calendario">Tutto il calendario</Link>
          </div>
          <ListaEventi lista={altre} filtro={false} />
        </div>
      </section>
    </article>
  )
}
