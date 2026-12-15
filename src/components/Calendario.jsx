import { useState } from 'react'
import { Link } from 'react-router-dom'
import { disciplines } from '../data/disciplines.js'
import { esempio, giorno, mese, anno, settimana } from '../data/eventi.js'
import { percorsi } from '../data/percorsi.js'
import { url } from '../url.js'

export const km = (n) => n.toLocaleString('it-IT', { maximumFractionDigits: 1 })
export const metri = (n) => n.toLocaleString('it-IT', { useGrouping: 'always' })
export const nomeDisciplina = (slug) => disciplines.find((d) => d.slug === slug).name

export function Avviso() {
  if (!esempio) return null
  return (
    <p className="avviso">
      <strong>Calendario di esempio.</strong> Gare, date, orari e prezzi sono inventati. I percorsi sono tracciati su sentieri veri.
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
          <path d={p.traccia} className="cartina__bordo" />
          <path d={p.traccia} className="cartina__traccia" />
          <circle cx={inizio[1]} cy={inizio[2]} r="9" className="cartina__inizio" />
        </>
      ) : (
        <path d={`M${vetta[0]} ${vetta[1] - 20}l22 36h-44z`} className="cartina__cima" />
      )}
    </svg>
  )
}

function ProfiloPiccolo({ nome, max = 1950 }) {
  const { pts, km: lunghezza } = percorsi[nome]
  const d = pts.map(([k, q], i) => `${i ? 'L' : 'M'}${((k / lunghezza) * 300).toFixed(1)} ${(80 - (q / max) * 78).toFixed(1)}`).join('')
  return (
    <svg className="profilino" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d}V80H0Z`} />
      <path d={d} className="profilino__linea" />
    </svg>
  )
}

// Locandina di una gara: carta, traccia, data e profilo.
export function Locandina({ e }) {
  const p = percorsi[e.percorso]
  return (
    <Link to={`/calendario/${e.slug}`} className="locandina">
      <CartaPercorso nome={e.percorso} />
      <span className="locandina__data">
        <b>{giorno(e)}</b>
        {mese(e)}
      </span>
      <span className="locandina__piede">
        <ProfiloPiccolo nome={e.percorso} />
        <span className="locandina__testo">
          <strong>{e.titolo}</strong>
          <span>
            {nomeDisciplina(e.disciplina)}, {km(p.km)} km, {metri(p.su)} m di salita
          </span>
        </span>
      </span>
    </Link>
  )
}

// Elenco in ordine di data, con filtro gare / eventi.
export function ListaEventi({ lista, filtro = true }) {
  const [tipo, setTipo] = useState('tutti')
  const visibili = tipo === 'tutti' ? lista : lista.filter((e) => e.tipo === tipo)
  if (!lista.length) return <p>Non ci sono appuntamenti in programma. Il calendario si aggiorna qui.</p>
  return (
    <>
      {filtro && (
        <div className="filtro" role="group" aria-label="Filtra il calendario">
          {[
            ['tutti', 'Tutti'],
            ['gara', 'Gare'],
            ['evento', 'Uscite ed eventi'],
          ].map(([id, nome]) => (
            <button key={id} aria-pressed={tipo === id} onClick={() => setTipo(id)}>
              {nome}
            </button>
          ))}
        </div>
      )}
      <ol className="lista">
        {visibili.map((e) => {
          const p = percorsi[e.percorso]
          return (
            <li key={e.slug} className={`voce voce--${e.tipo}`}>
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
                  {e.tipo === 'gara' ? 'Gara di ' : ''}
                  {e.tipo === 'gara' ? nomeDisciplina(e.disciplina).toLowerCase() : nomeDisciplina(e.disciplina)}
                </b>
                {e.luogo}, {settimana(e)}
              </p>
              <div className="voce__profilo">
                <ProfiloPiccolo nome={e.percorso} />
                <span>{e.disciplina === 'arrampicata' ? `fino a ${metri(p.max)} m` : `${km(p.km)} km, +${metri(p.su)} m`}</span>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
