import { useState } from 'react'
import { Link } from 'react-router-dom'
import { discipline } from '../data/disciplines.js'
import { esempio, giorno, mese, anno, settimana, svolta } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { controllo } from '../data/gare.js'
import { linkGoogle, salvabile } from '../data/ics.js'
import Tabella from './Tabella.jsx'
import { Difficolta } from './Uscire.jsx'
import { site } from '../data/site.js'
import { url } from '../url.js'

export const km = (n) => n.toLocaleString('it-IT', { maximumFractionDigits: 1 })
export const metri = (n) => n.toLocaleString('it-IT', { useGrouping: 'always' })
export const nomeDisciplina = (slug) => discipline[slug]
const soci = (n) => `${n} ${n === 1 ? 'socio' : 'soci'}`
// Quanti soci corrono una distanza. `squadra` è un numero, un elenco di nomi, true, false o null.
export const quanti = ({ squadra: s }) => (Array.isArray(s) ? s.length : typeof s === 'number' ? s : 0)
export const squadra = (d) => (d.squadra == null ? 'Da comunicare' : d.squadra === true ? 'Ci siamo' : quanti(d) ? soci(quanti(d)) : 'Nessuno')
// Totale della gara, sommando le distanze.
export const presenze = (e) => {
  const valori = e.distanze.map((x) => x.squadra)
  const totale = e.distanze.reduce((n, d) => n + quanti(d), 0)
  if (totale) return soci(totale)
  if (valori.includes(true)) return 'Ci siamo'
  return valori.some((s) => s == null) ? 'Da comunicare' : 'Nessuno'
}

export function Avviso() {
  if (!esempio) return null
  return (
    <p className="avviso">
      <strong>Le uscite sociali sono esempi.</strong> Date, orari e posti sono inventati, i percorsi sono su sentieri veri.
    </p>
  )
}

// Carta locale con la traccia del percorso.
// Con `cima` (0-1 lungo la linea) segna solo la montagna: serve per le pareti, dove la linea è una sezione.
export function CartaPercorso({ nome, cima }) {
  const p = percorsi[nome]
  const inizio = p.traccia.match(/^M([\d.]+) ([\d.]+)/)
  const fine = p.traccia.match(/([\d.]+) ([\d.]+)$/)
  const vetta = [1, 2].map((i) => +inizio[i] + (fine[i] - inizio[i]) * (cima || 0))
  return (
    <svg className="cartina" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <image href={url(`/grafica/percorsi/${nome}.svg`)} width="600" height="600" />
      {cima === undefined ? (
        <>
          <path d={p.traccia} pathLength="1" className="cartina__bordo" />
          <path d={p.traccia} pathLength="1" className="cartina__traccia" />
          <circle cx={inizio[1]} cy={inizio[2]} r="9" className="cartina__inizio" />
        </>
      ) : (
        <path d={`M${vetta[0]} ${vetta[1] - 20}l22 36h-44z`} className="cartina__cima" />
      )}
    </svg>
  )
}

export function ProfiloPiccolo({ nome, max = 1950 }) {
  const { pts, km: lunghezza } = percorsi[nome]
  const d = pts.map(([k, q], i) => `${i ? 'L' : 'M'}${((k / lunghezza) * 300).toFixed(1)} ${(80 - (q / max) * 78).toFixed(1)}`).join('')
  return (
    <svg className="profilino" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d}V80H0Z`} />
      <path d={d} className="profilino__linea" />
    </svg>
  )
}

// Pulsanti "Salva in calendario". Senza `download`: così l'iPhone apre subito il Calendario.
export function SalvaCalendario({ e }) {
  if (!salvabile(e) || svolta(e)) return null
  return (
    <>
      <a className="btn btn--piccolo" href={url(`/calendario/${e.slug}.ics`)}>
        Salva in calendario
      </a>
      <a className="btn btn--piccolo btn--chiaro" href={linkGoogle(e, window.location.origin + window.location.pathname)} target="_blank" rel="noopener noreferrer">
        Google Calendar
      </a>
    </>
  )
}

export function LogoGara({ e, className = '' }) {
  return (
    <span className={`logogara ${e.logoScuro ? 'logogara--scuro' : ''} ${className}`}>
      <img src={url(`/grafica/gare/${e.logo}`)} alt={`Logo ${e.titolo}`} loading="lazy" />
    </span>
  )
}

// Tabella delle gare con logo, data, soci al via e sito ufficiale.
export function TabellaGare({ lista }) {
  return (
    <>
      <Tabella
        titolo="Gare a cui partecipiamo"
        className="tab--gare"
        colonne={['Gara', 'Data', 'Soci al via', 'Dettagli']}
        righe={lista.map((e) => ({
          id: e.slug,
          celle: [
            <Link key="l" to={`/calendario/${e.slug}`} className="tab__gara">
              <LogoGara e={e} />
              {e.titolo}
            </Link>,
            <span key="d">
              {giorno(e)} {mese(e)} {anno(e)}
              {e.daConfermare && <small>da confermare</small>}
            </span>,
            <strong key="p">{presenze(e)}</strong>,
            <a key="s" href={e.sito} target="_blank" rel="noopener noreferrer">
              {new URL(e.sito).hostname.replace('www.', '')}
            </a>,
          ],
        }))}
      />
      <p className="postilla">
        Le gare sono organizzate da altre società. Dati dai siti ufficiali, controllati il {controllo}. Prima di iscriverti verifica sempre lì.
      </p>
    </>
  )
}

// Locandina di un'uscita sociale: carta, traccia, data e profilo.
export function Locandina({ e }) {
  const p = percorsi[e.percorso]
  const parete = e.disciplina === 'arrampicata'
  return (
    <Link to={`/calendario/${e.slug}`} className="locandina locandina--uscita">
      <CartaPercorso nome={e.percorso} cima={parete ? e.punti[0].km / p.km : undefined} />
      <span className="locandina__data">
        <b>{giorno(e)}</b>
        {mese(e)}
      </span>
      <span className="locandina__piede">
        <ProfiloPiccolo nome={e.percorso} />
        <span className="locandina__testo">
          <strong>{e.titolo}</strong>
          <span>
            {nomeDisciplina(e.disciplina)}, {parete ? `fino a ${metri(p.max)} m` : `${km(p.km)} km, ${metri(p.su)} m di salita`}
          </span>
        </span>
      </span>
    </Link>
  )
}

// Calendario vuoto: invece di "nessun appuntamento", l'invito a proporne uno.
export function Vuoto() {
  return (
    <div className="vuoto">
      <p>
        <strong>Per ora nessun appuntamento in programma.</strong> Hai un giro in mente? Proponilo: lo prepariamo insieme.
      </p>
      {site.email && (
        <a className="btn btn--piccolo" href={`mailto:${site.email}?subject=${encodeURIComponent('Proposta di uscita')}`}>
          Proponi un’uscita
        </a>
      )}
    </div>
  )
}

// Elenco in ordine di data, con filtro gare / eventi.
export function ListaEventi({ lista, filtro = true }) {
  const [tipo, setTipo] = useState('tutti')
  const visibili = tipo === 'tutti' ? lista : lista.filter((e) => e.tipo === tipo)
  if (!lista.length) return <Vuoto />
  return (
    <>
      {filtro && (
        <div className="filtro" role="group" aria-label="Filtra il calendario">
          {[
            ['tutti', 'Tutti'],
            ['gara', 'Gare'],
            ['evento', 'Uscite sociali'],
          ].map(([id, nome]) => (
            <button key={id} aria-pressed={tipo === id} onClick={() => setTipo(id)}>
              {nome}
            </button>
          ))}
        </div>
      )}
      <ol className="lista">
        {visibili.map((e) => {
          const gara = e.tipo === 'gara'
          const p = percorsi[e.percorso]
          return (
            <li key={e.slug} className={`voce voce--${e.tipo} ${e.fine ? 'voce--due' : ''}`}>
              <time dateTime={e.data}>
                <b>{giorno(e)}</b>
                {mese(e).slice(0, 3)} {anno(e)}
              </time>
              <div className="voce__testo">
                <h3>
                  <Link to={`/calendario/${e.slug}`}>{e.titolo}</Link>
                </h3>
                <p>{e.sommario}</p>
              </div>
              <p className="voce__dove">
                <b>
                  {gara ? 'Gara' : 'Uscita'}, {nomeDisciplina(e.disciplina).toLowerCase()}
                </b>
                {e.luogo}, {settimana(e)}
                {e.daConfermare && ', data da confermare'}
                {e.scontoSoci && <span className="etichetta">Sconto soci</span>}
              </p>
              <div className="voce__profilo">
                {gara ? <LogoGara e={e} /> : <ProfiloPiccolo nome={e.percorso} />}
                <span>{gara ? `Soci al via: ${presenze(e).toLowerCase()}` : e.disciplina === 'arrampicata' ? `fino a ${metri(p.max)} m` : `${km(p.km)} km, +${metri(p.su)} m`}</span>
                {!gara && <Difficolta e={e} p={p} breve />}
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
