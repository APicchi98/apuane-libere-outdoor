import { useState } from 'react'
import { Link } from 'react-router-dom'
import { quota } from '../data/site.js'

// Striscia in cima alla home quando il tesseramento è aperto.
export function Striscia() {
  if (!quota.aperto) return null
  return (
    <p className="striscia">
      <strong>Tesseramento {quota.stagione} aperto.</strong> {quota.importo} €, tessera UISP fino al {quota.fino}.{' '}
      <Link to="/associati">Iscriviti</Link>
    </p>
  )
}

// Cosa copre la quota associativa.
export function Comprende() {
  return (
    <dl className="elenco">
      {quota.comprende.map(([t, d]) => (
        <div key={t}>
          <dt>{t}</dt>
          <dd>{d}</dd>
        </div>
      ))}
    </dl>
  )
}

// Testo con pulsante "Copia" (IBAN, causale).
export function Copia({ testo, etichetta }) {
  const [fatto, setFatto] = useState(false)
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(testo)
      setFatto(true)
      setTimeout(() => setFatto(false), 2000)
    } catch {
      // Browser senza appunti: il testo resta selezionabile.
    }
  }
  return (
    <span className="copia">
      <code>{testo}</code>
      <button type="button" onClick={copia} aria-label={`Copia ${etichetta}`}>
        {fatto ? 'Copiato' : 'Copia'}
      </button>
      <span className="visually-hidden" role="status">
        {fatto ? `${etichetta} copiato` : ''}
      </span>
    </span>
  )
}
