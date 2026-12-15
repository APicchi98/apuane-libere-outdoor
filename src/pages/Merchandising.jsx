import { Link } from 'react-router-dom'
import Tabella from '../components/Tabella.jsx'
import { orizzonte } from '../data/rilievi.js'
import { inVendita, prodotti } from '../data/info.js'
import { site } from '../data/site.js'
import { url } from '../url.js'
import usePageTitle from '../usePageTitle.js'

// Skyline della catena adattata a un riquadro, per le stampe.
function skyline(x0, larghezza, y0, altezza) {
  const q = orizzonte.map((p) => p[1])
  const alto = Math.max(...q)
  const basso = Math.min(...q)
  return orizzonte
    .map(([x, v], i) => `${i ? 'L' : 'M'}${(x0 + (x / 1000) * larghezza).toFixed(1)} ${(y0 + ((alto - v) / (alto - basso)) * altezza).toFixed(1)}`)
    .join('')
}

const corpoMaglia = 'M112 52 60 78 22 150 68 176 88 146V350H272V146L292 176 338 150 300 78 248 52C236 80 124 80 112 52Z'
const corpoCanotta = 'M116 46C118 96 108 132 82 150V350H278V150C252 132 242 96 244 46H216C214 96 146 96 144 46Z'

const disegni = {
  maglia: (
    <>
      <path d={corpoMaglia} fill="#342414" />
      <path d="M112 52C124 80 236 80 248 52" fill="none" stroke="#66574a" strokeWidth="5" />
      <path d={`${skyline(104, 152, 150, 40)}V206H104Z`} fill="#3abfc3" />
      <text x="180" y="232" textAnchor="middle" fill="#f7f8f5" fontSize="15" fontWeight="800">
        Apuane Libere Outdoor
      </text>
    </>
  ),
  canotta: (
    <>
      <clipPath id="canotta">
        <path d={corpoCanotta} />
      </clipPath>
      <g clipPath="url(#canotta)">
        <path d="M0 0H360V380H0Z" fill="#3abfc3" />
        <path d={`${skyline(70, 220, 226, 46)}V380H70Z`} fill="#342414" />
        <path d={skyline(70, 220, 218, 46)} fill="none" stroke="#ffde1f" strokeWidth="5" />
      </g>
      <image href={url('/grafica/stemma.webp')} x="152" y="132" width="56" height="62" />
    </>
  ),
  foulard: (
    <>
      <clipPath id="foulard">
        <path d="M86 60C130 46 230 46 274 60L290 330C240 350 120 350 70 330Z" />
      </clipPath>
      <g clipPath="url(#foulard)">
        <path d="M0 0H360V380H0Z" fill="#ffde1f" />
        <image href={url('/grafica/percorsi/forato.svg')} x="20" y="30" width="330" height="330" />
      </g>
      <ellipse cx="180" cy="60" rx="94" ry="13" fill="#342414" />
    </>
  ),
  adesivo: <image href={url('/grafica/stemma.webp')} x="62" y="55" width="236" height="260" />,
}

export default function Merchandising() {
  usePageTitle('Merchandising', 'Maglie, canotta da gara, scaldacollo e adesivi di Apuane Libere Outdoor ASD.')
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1>Merchandising</h1>
          <p>Maglie e accessori disegnati con il profilo e le curve di livello delle Apuane.</p>
        </div>
      </section>
      {!inVendita && (
        <p className="avviso">
          <strong>Proposte grafiche.</strong> Gli articoli non sono ancora in vendita.
        </p>
      )}

      <section className="blocco">
        <div className="container">
          <ul className="vetrina">
            {prodotti.map((p) => (
              <li key={p.id}>
                <svg viewBox="0 0 360 380" role="img" aria-label={`Disegno: ${p.nome}`}>
                  {disegni[p.id]}
                </svg>
                <h2>{p.nome}</h2>
                <p>{p.testo}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="blocco blocco--ghiaia">
        <div className="container">
          <h2>Listino</h2>
          <Tabella
            titolo="Listino del merchandising"
            colonne={['Articolo', 'Taglie', 'Prezzo']}
            righe={prodotti.map((p) => ({ id: p.id, celle: [p.nome, p.taglie, p.prezzo ? `${p.prezzo} €` : 'Da definire'] }))}
          />
          <p className="postilla">
            {inVendita && site.email ? (
              <>
                Per ordinare scrivi a <a href={`mailto:${site.email}?subject=Ordine merchandising`}>{site.email}</a>.
              </>
            ) : (
              <>
                Le modalità d’ordine saranno indicate qui e nella pagina <Link to="/contatti">Contatti</Link>.
              </>
            )}
          </p>
        </div>
      </section>
    </>
  )
}
