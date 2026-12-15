import { useEffect } from 'react'

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · Apuane Libere Outdoor ASD` : 'Apuane Libere Outdoor ASD'
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, description])
}
