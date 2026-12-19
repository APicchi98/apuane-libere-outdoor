import { useEffect, useState } from 'react'
import { vette } from '../data/rilievi.js'
import { quotaM } from './Graphics.jsx'

const cima = Math.max(...vette.map((v) => v.quota))

// Asta sul bordo destro: scorrendo la pagina si sale da 0 m alla vetta più alta.
// In fondo diventa un pulsante per tornare su.
export default function Altimetro() {
  const [k, setK] = useState(0)

  useEffect(() => {
    let attesa = 0
    const misura = () => {
      attesa = 0
      const corsa = document.documentElement.scrollHeight - innerHeight
      setK(corsa > 0 ? Math.min(1, Math.max(0, scrollY / corsa)) : 0)
    }
    const suScroll = () => attesa || (attesa = requestAnimationFrame(misura))
    misura()
    addEventListener('scroll', suScroll, { passive: true })
    addEventListener('resize', suScroll)
    return () => {
      removeEventListener('scroll', suScroll)
      removeEventListener('resize', suScroll)
      cancelAnimationFrame(attesa)
    }
  }, [])

  const vetta = k > 0.985
  const su = () => {
    const piano = matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollTo({ top: 0, behavior: piano ? 'auto' : 'smooth' })
    document.getElementById('contenuto')?.focus({ preventScroll: true })
  }

  return (
    <div className={`altimetro ${vetta ? 'altimetro--vetta' : ''}`} style={{ '--k': k }}>
      <span className="altimetro__asta" aria-hidden="true" />
      {vetta ? (
        <button type="button" className="altimetro__segno" onClick={su}>
          Vetta. {quotaM(cima)} <span aria-hidden="true">↑</span>
          <span className="visually-hidden">Torna all’inizio della pagina</span>
        </button>
      ) : (
        <span className="altimetro__segno" aria-hidden="true">
          {quotaM(Math.round((k * cima) / 10) * 10)}
        </span>
      )}
    </div>
  )
}
