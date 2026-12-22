import { Link } from 'react-router-dom'
import { ListaEventi, LogoGara, SalvaCalendario, km, nomeDisciplina, presenze, quanti, squadra } from '../components/Calendario.jsx'
import { dataEstesa, prossimi } from '../data/eventi.js'
import { site } from '../data/site.js'
import usePageTitle from '../usePageTitle.js'

const fuori = { target: '_blank', rel: 'noopener noreferrer' }

export default function Gara({ e }) {
  const altre = prossimi().filter((x) => x.tipo === 'gara' && x.slug !== e.slug)
  usePageTitle()

  const totale = e.distanze.reduce((n, d) => n + quanti(d), 0)
  const frase = totale
    ? `${presenze(e)} in gara con i nostri colori.`
    : e.distanze.some((d) => d.squadra === true)
      ? 'Ci siamo anche noi.'
      : e.distanze.some((d) => d.squadra == null)
        ? 'Ancora da comunicare. Se corri questa gara, faccelo sapere.'
        : 'Per ora nessuno dei nostri.'

  return (
    <article className="evento evento--gara">
      <section className="testa testa--evento">
        <div className="container evento__testa">
          <div>
            <p className="evento__tipo">Gara, {nomeDisciplina(e.disciplina).toLowerCase()}</p>
            <h1>{e.titolo}</h1>
            <p className="evento__data">
              {dataEstesa(e)}, {e.luogo}
            </p>
            {e.daConfermare && <p>Data da confermare.</p>}
            <p>{e.sommario}</p>
            <p className="azioni">
              <SalvaCalendario e={e} />
            </p>
          </div>
          <LogoGara e={e} className="logogara--grande" />
        </div>
      </section>

      <section className="sezione sezione--stretta">
        <div className="container">
          <h2>Soci al via</h2>
          <p className="partenti__frase">{frase}</p>
          <ul className="partenti">
            {e.distanze.map((d) => (
              <li key={d.nome} className={quanti(d) || d.squadra === true ? 'partenti--noi' : ''}>
                <b>{d.km === 21.097 ? '21,097' : km(d.km)} km</b>
                <span>{d.nome}</span>
                <strong>{squadra(d)}</strong>
                {Array.isArray(d.squadra) && d.squadra.length > 0 && <small>{d.squadra.join(', ')}</small>}
              </li>
            ))}
          </ul>
          <div className="partenti__sito">
            <p>
              Percorso, orari, regolamento e iscrizioni sono sul sito della gara. Organizza {e.organizza}.
              {e.scontoSoci && (
                <>
                  {' '}
                  <b>Sconto soci:</b> {e.scontoSoci}.
                </>
              )}
            </p>
            <a className="btn" href={e.sito} {...fuori}>
              Vai al sito della gara <span aria-hidden="true">→</span>
            </a>
          </div>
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
