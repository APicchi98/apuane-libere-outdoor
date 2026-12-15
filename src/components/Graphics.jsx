import { url } from '../url.js'
import { useEffect, useRef } from 'react'
import { carta, orizzonte, profili, vette } from '../data/rilievi.js'

export function Logo() {
  return (
    <span className="logo">
      <img src={url('/grafica/stemma.webp')} alt="" width="435" height="480" />
      <span>
        Apuane Libere
        <br />
        Outdoor
      </span>
    </span>
  )
}

// La catena vista dal mare, da Pizzo d'Uccello al Matanna. Il disegno è in /grafica/catena.svg.
export function Catena() {
  const ref = useRef(null)
  // Sugli schermi stretti il panorama si scorre: si parte dal gruppo centrale.
  useEffect(() => {
    const el = ref.current
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.16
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
              className={`vetta vetta--${v.lato}`}
              style={{ left: `${(v.x / 2400) * 100}%`, '--y': v.y / 408, '--fila': v.fila }}
            >
              <span>
                {v.nome} <b>{v.quota}</b>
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

// Profilo in miniatura: tutte le discipline alla stessa scala (12,4 km x 1900 m).
export function MiniProfilo({ slug }) {
  const { pts, km } = profili[slug]
  const x = (k) => (k / 12.4) * 1000
  const y = (q) => 380 - q / 5
  const d = tracciato(pts, x, y)
  return (
    <svg className="mini" viewBox="0 0 1000 382" aria-hidden="true">
      <path d={`${d}V380H0Z`} className="mini__area" />
      <path d={d} className="mini__linea" />
      <path d="M0 380H1000" className="mini__base" />
      <text x={x(km)} y="364" dx="-14" textAnchor="end">
        {km.toLocaleString('it-IT', { maximumFractionDigits: 1 })} km
      </text>
    </svg>
  )
}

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
  const livelli = []
  for (let q = Math.ceil((min + 1) / passo) * passo; q < max; q += passo) {
    // salta le quote che coprirebbero il nome del punto di partenza
    const salto = q - pts[0][1]
    if (salto < (min - max) * 0.15 || salto > (max - min) * 0.2) livelli.push(q)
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
            {q} m
          </span>
        ))}
        <ul>
          {punti.map((p) => (
            <li
              key={p.nome + p.km}
              className={`punto ${p.destra ? 'punto--destra' : ''} ${p.km < km * 0.06 ? 'punto--inizio' : ''} ${p.km > km * 0.94 ? 'punto--fine' : ''}`}
              style={{ left: `${(p.km / km) * 100}%`, top: `${(y(quotaA(pts, p.km)) / 300) * 100}%`, '--alto': p.alto ? 1 : 0 }}
            >
              <span>
                {p.nome}
                {p.quota && <b>{p.quota}</b>}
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
  ['Pisanino', 1947, 429, 162, 'start'],
  ['Cavallo', 1888, 438, 311, 'end'],
  ['Tambura', 1890, 558, 394, 'start'],
  ['Sella', 1736, 608, 560, 'end'],
  ['Sumbra', 1765, 829, 655, 'start'],
  ['Altissimo', 1589, 572, 886, 'start'],
  ['Freddone', 1479, 889, 885, 'start'],
  ['Roccandagia', 1717, 616, 329, 'start'],
]

// Carta a curve di livello con i terreni delle quattro discipline.
export function Carta() {
  const [ax, ay] = carta.altissimo
  return (
    <svg
      className="carta"
      viewBox="90 40 960 910"
      role="img"
      aria-label="Carta delle Apuane centrali con la cresta Tambura-Sumbra, la Via Vandelli, il sentiero 179 e il Monte Altissimo"
    >
      <image href={url('/grafica/carta.svg')} width={carta.w} height={carta.h} />
      {Object.entries(carta.percorsi).map(([slug, d]) => (
        <g key={slug} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={d} stroke="#fff" strokeWidth="8" />
          <path d={d} className="carta__percorso" />
        </g>
      ))}
      <path className="carta__parete" d={`M${ax - 62} ${ay + 12}L${ax - 18} ${ay + 8}L${ax + 34} ${ay + 16}L${ax + 78} ${ay + 10}`} />
      {toponimi.map(([nome, quota, x, y, lato]) => (
        <g key={nome}>
          <path d={`M${x} ${y - 6}l6 10h-12z`} className="carta__vetta" />
          <text x={x + (lato === 'end' ? -12 : 12)} y={y + 5} textAnchor={lato}>
            {nome} <tspan>{quota}</tspan>
          </text>
        </g>
      ))}
      <g className="carta__nomi">
        <text x="334" y="222" textAnchor="end">Trekking</text>
        <text x="420" y="520" textAnchor="end">Trail running</text>
        <text x="690" y="610">Skyrunning</text>
        <text x="572" y="930" textAnchor="middle">Arrampicata</text>
      </g>
    </svg>
  )
}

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
