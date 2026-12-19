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
      <path d={corpoMaglia} fill="#37290c" />
      <path d="M112 52C124 80 236 80 248 52" fill="none" stroke="#66574a" strokeWidth="5" />
      <path d={`${skyline(104, 152, 150, 40)}V206H104Z`} fill="#11c5c6" />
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
        <path d="M0 0H360V380H0Z" fill="#11c5c6" />
        <path d={`${skyline(70, 220, 226, 46)}V380H70Z`} fill="#37290c" />
        <path d={skyline(70, 220, 218, 46)} fill="none" stroke="#f7d608" strokeWidth="5" />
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
        <path d="M0 0H360V380H0Z" fill="#f7d608" />
        <image href={url('/grafica/percorsi/forato.svg')} x="20" y="30" width="330" height="330" />
      </g>
      <ellipse cx="180" cy="60" rx="94" ry="13" fill="#37290c" />
    </>
  ),
  adesivo: <image href={url('/grafica/stemma.webp')} x="62" y="55" width="236" height="260" />,
  magnesite: (
    <>
      <clipPath id="magnesite">
        <path d="M98 112H262L274 300Q274 338 236 338H124Q86 338 86 300Z" />
      </clipPath>
      <path d="M92 124C20 110 20 66 92 78M268 124C340 110 340 66 268 78" fill="none" stroke="#66574a" strokeWidth="9" />
      <g clipPath="url(#magnesite)">
        <path d="M0 0H360V380H0Z" fill="#11c5c6" />
        <path d={`${skyline(80, 200, 222, 44)}V380H80Z`} fill="#37290c" />
      </g>
      <path d="M94 84H266V132H94Z" fill="#f7d608" />
      <ellipse cx="180" cy="84" rx="86" ry="17" fill="#f7f8f5" stroke="#37290c" strokeWidth="7" />
    </>
  ),
  moschettone: (
    <>
      <path d="M140 66H214Q262 66 254 116L228 270Q220 318 176 318Q126 318 126 268V112Q126 66 140 66Z" fill="none" stroke="#11c5c6" strokeWidth="27" strokeLinejoin="round" />
      <path d="M249 146 233 240" stroke="#f7f8f5" strokeWidth="31" />
      <path d="M249 142 233 244" stroke="#37290c" strokeWidth="15" strokeLinecap="round" />
      <text transform="translate(131 290) rotate(-90)" fill="#37290c" fontSize="14.5" fontWeight="800">
        Apuane Libere Outdoor
      </text>
    </>
  ),
  borraccia: (
    <>
      <clipPath id="borraccia">
        <path d="M148 98H212Q242 112 242 148V318Q242 340 220 340H140Q118 340 118 318V148Q118 112 148 98Z" />
      </clipPath>
      <g clipPath="url(#borraccia)">
        <path d="M0 0H360V380H0Z" fill="#f7d608" />
        <path d={`${skyline(112, 136, 262, 32)}V380H112Z`} fill="#37290c" />
      </g>
      <path d="M146 56H214V98H146Z" fill="#37290c" />
      <path d="M160 56V42H200V56" fill="none" stroke="#37290c" strokeWidth="9" />
      <image href={url('/grafica/stemma.webp')} x="148" y="160" width="64" height="71" />
    </>
  ),
  cappellino: (
    <>
      <path d="M72 226C70 128 122 92 182 92S290 132 288 226Z" fill="#11c5c6" />
      <path d="M72 226C116 206 244 206 288 226C326 240 338 262 330 274C268 246 138 244 72 252Z" fill="#37290c" />
      <path d="M128 212C126 152 148 112 182 92C216 112 234 152 232 212" fill="none" stroke="#37290c" strokeWidth="2.5" opacity="0.45" />
      <circle cx="182" cy="90" r="7" fill="#37290c" />
      <image href={url('/grafica/stemma.webp')} x="149" y="124" width="66" height="73" />
    </>
  ),
}

export default function Merchandising() {
  usePageTitle('Merchandising', 'Maglie, accessori da arrampicata, borraccia e adesivi di Apuane Libere Outdoor ASD.')
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1 className="in-linea">
            Merchandising. <span>Maglie e accessori disegnati con il profilo e le curve di livello delle Apuane.</span>
          </h1>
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
