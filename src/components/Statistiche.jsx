import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

const CHIAVE = 'avviso-statistiche'
const attivo = () => Boolean(site.umami.websiteId)

// Carica Umami solo se è configurato e solo sul sito vero (non in locale).
function caricaUmami() {
  if (!attivo() || document.querySelector('script[data-umami]')) return
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return
  const s = document.createElement('script')
  s.defer = true
  s.src = site.umami.scriptUrl
  s.dataset.websiteId = site.umami.websiteId
  s.dataset.doNotTrack = 'true' // rispetta "Do Not Track" del browser
  s.dataset.domains = location.hostname
  s.dataset.umami = '1'
  document.head.appendChild(s)
}

export default function Statistiche() {
  const [visibile, setVisibile] = useState(false)

  useEffect(() => {
    caricaUmami()
    try {
      setVisibile(attivo() && !localStorage.getItem(CHIAVE))
    } catch {
      setVisibile(attivo())
    }
  }, [])

  if (!visibile) return null
  const chiudi = () => {
    try {
      localStorage.setItem(CHIAVE, '1')
    } catch {
      /* il browser blocca la memoria locale: l'avviso tornerà */
    }
    setVisibile(false)
  }

  return (
    <aside className="avviso-stat" role="region" aria-label="Informativa sulle statistiche">
      <p>
        Questo sito conta le visite con <strong>Umami</strong>, in forma anonima: <strong>nessun cookie</strong>, nessun
        profilo, nessuna pubblicità. Dettagli nella <Link to="/privacy">informativa privacy</Link>, dove puoi anche
        disattivare il conteggio.
      </p>
      <button type="button" className="btn" onClick={chiudi}>
        Ho capito
      </button>
    </aside>
  )
}

// Interruttore di esclusione, usato nella pagina Privacy (sistema ufficiale di Umami).
export function useEsclusione() {
  const leggi = () => {
    try {
      return localStorage.getItem('umami.disabled') === '1'
    } catch {
      return false
    }
  }
  const [escluso, setEscluso] = useState(leggi)
  const cambia = () => {
    try {
      if (escluso) localStorage.removeItem('umami.disabled')
      else localStorage.setItem('umami.disabled', '1')
    } catch {
      /* ignorato */
    }
    setEscluso(leggi())
  }
  return [escluso, cambia]
}
