import { useEffect } from 'react'

// Titolo e descrizione scritti in index.html: valgono per la home e per le pagine senza descrizione propria.
const titoloBase = document.title
const descrizioneBase = document.querySelector('meta[name="description"]')?.getAttribute('content') || ''

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · Apuane Libere Outdoor ASD` : titoloBase
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description || descrizioneBase)
  }, [title, description])
}
