import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { titoloPagina, trovaPagina } from './data/pagine.js'

// Aggiorna titolo, descrizione e indicazioni per i motori di ricerca quando si cambia pagina.
// I testi stanno in data/pagine.js.
export default function usePageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    const p = trovaPagina(pathname)
    document.title = titoloPagina(p)
    document.querySelector('meta[name="description"]')?.setAttribute('content', p.descrizione)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', location.origin + import.meta.env.BASE_URL + (p.percorso ? `${p.percorso}/` : ''))

    let robots = document.querySelector('meta[name="robots"]')
    if (!p.nascosta) robots?.remove()
    else if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.append(robots)
    }
  }, [pathname])
}
