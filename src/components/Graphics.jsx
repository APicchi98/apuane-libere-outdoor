import { url } from '../url.js'
import { useEffect, useRef } from 'react'
import { orizzonte, profili, vette } from '../data/rilievi.js'

// Quota nel formato dell'identità verbale: punto delle migliaia e spazio prima di "m".
export const quotaM = (n) => `${n.toLocaleString('it-IT', { useGrouping: 'always' })}\u00a0m`

export function Logo() {
  return (
    <span className="logo">
      <img src={url('/grafica/stemma.webp')} alt="" width="586" height="640" />
      <span>Apuane Libere Outdoor</span>
    </span>
  )
}

// La catena vista dal mare, da Pizzo d'Uccello al Matanna. Il disegno è in /grafica/catena.svg.
const cima = Math.max(...vette.map((v) => v.quota))
export function Catena() {
  const ref = useRef(null)
  // Sugli schermi stretti il panorama si scorre: si parte dal gruppo centrale.
  useEffect(() => {
    const el = ref.current
    if (!el || el.scrollWidth <= el.clientWidth) return
    // Si parte con la vetta più alta vicino al bordo sinistro, così la sua etichetta si legge intera.
    const vetta = el.querySelector('.vetta--cima')
    el.scrollLeft = vetta ? vetta.getBoundingClientRect().left - el.getBoundingClientRect().left - 110 : (el.scrollWidth - el.clientWidth) * 0.16
  }, [])
  return (
    <div className="catena" ref={ref} tabIndex={0} role="region" aria-label="Panorama delle Alpi Apuane viste dal mare">
      <div className="catena__foglio">
        <img
          className="catena__disegno"
          src={url('/grafica/catena.svg')}
          width="2400"
          height="408"
          alt="Disegno al tratto della catena delle Alpi Apuane, ricavato dal modello altimetrico"
        />
        <ul className="catena__vette">
          {vette.map((v) => (
            <li
              key={v.nome}
              className={`vetta vetta--${v.lato}${v.quota === cima ? ' vetta--cima' : ''}`}
              style={{ left: `${(v.x / 2400) * 100}%`, '--y': v.y / 408, '--fila': v.fila }}
            >
              <span>
                {v.nome} <b>{quotaM(v.quota)}</b>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// Linea dell'orizzonte apuano, per chiudere le pagine.
export function Orizzonte({ className = '' }) {
  const cima = Math.max(...orizzonte.map(([, q]) => q))
  const d = orizzonte.map(([x, q], i) => `${i ? 'L' : 'M'}${x} ${(cima - q) / 10}`).join('')
  return (
    <svg className={`orizzonte ${className}`} viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d}V150H0Z`} fill="currentColor" />
    </svg>
  )
}

const tracciato = (pts, x, y) => pts.map(([k, q], i) => `${i ? 'L' : 'M'}${x(k).toFixed(1)} ${y(q).toFixed(1)}`).join('')

const quotaA = (pts, km) => {
  const i = pts.findIndex(([k]) => k >= km)
  if (i < 0) return pts[pts.length - 1][1]
  if (i === 0) return pts[0][1]
  const [a, qa] = pts[i - 1]
  const [b, qb] = pts[i]
  return qa + ((km - a) / (b - a)) * (qb - qa)
}

// Profilo completo con toponimi, usato in testa alle pagine delle discipline.
export function Profilo({ slug, percorso, punti, min, max, passo, titolo }) {
  const { pts, km } = percorso || profili[slug]
  const x = (k) => (k / km) * 1000
  const y = (q) => ((max - q) / (max - min)) * 300
  const d = tracciato(pts, x, y)
  // partenza e arrivo hanno il nome sotto la linea: conta il punto più basso in quel tratto
  const bordo = (p) => p.km < km * 0.06 || p.km > km * 0.94
  const base = (p) =>
    bordo(p) ? Math.min(quotaA(pts, p.km), ...pts.filter(([k]) => Math.abs(k - p.km) < km * 0.17).map(([, q]) => q)) : quotaA(pts, p.km)
  const livelli = []
  for (let q = Math.max(passo, Math.ceil((min + (max - min) * 0.08) / passo) * passo); q < max; q += passo) {
    // salta le quote che coprirebbero il nome del punto di partenza
    const salto = q - pts[0][1]
    if (salto < (min - max) * 0.2 || salto > (max - min) * 0.16) livelli.push(q)
  }
  return (
    <div className="profilo-scroll" tabIndex={0} role="region" aria-label={titolo}>
      <div className="profilo">
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
          <path d={`${d}V300H0Z`} className="profilo__area" />
          {livelli.map((q) => (
            <path key={q} d={`M0 ${y(q)}H1000`} className="profilo__livello" />
          ))}
          <path d={d} className="profilo__linea" />
        </svg>
        {livelli.map((q) => (
          <span key={q} className="profilo__quota" style={{ top: `${(y(q) / 300) * 100}%` }}>
            {quotaM(q)}
          </span>
        ))}
        <ul>
          {punti.map((p) => (
            <li
              key={p.nome + p.km}
              className={`punto ${p.destra ? 'punto--destra' : ''} ${p.km < km * 0.06 ? 'punto--inizio' : ''} ${p.km > km * 0.94 ? 'punto--fine' : ''}`}
              style={{ left: `${(p.km / km) * 100}%`, top: `${(y(base(p)) / 300) * 100}%`, '--alto': p.alto ? 1 : 0, '--k': p.km / km }}
            >
              <span>
                {p.nome}
                {p.quota && <b>{quotaM(p.quota)}</b>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const toponimi = [
  ['Pizzo d’Uccello', 1781, 230, 121, 'start'],
  ['Pisanino', 1946, 429, 162, 'start'],
  ['Cavallo', 1888, 438, 311, 'end'],
  ['Tambura', 1890, 558, 394, 'start'],
  ['Sella', 1736, 608, 560, 'end'],
  ['Sumbra', 1765, 829, 655, 'start'],
  ['Altissimo', 1589, 572, 886, 'start'],
  ['Freddone', 1479, 889, 885, 'start'],
  ['Roccandagia', 1717, 616, 329, 'start'],
]

const icons = {
  close: <path d="M6 6l12 12M18 6L6 18" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
}

export function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}
