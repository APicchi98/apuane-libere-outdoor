import { Link } from 'react-router-dom'
import { Catena } from '../components/Graphics.jsx'
import usePageTitle from '../usePageTitle.js'

export default function NotFound() {
  usePageTitle('Pagina non trovata')
  return (
    <section className="testa testa--home">
      <div className="container testa__testo">
        <h1>Questa pagina non esiste</h1>
        <div>
          <p>L’indirizzo potrebbe essere cambiato o contenere un errore.</p>
          <Link to="/" className="btn">
            Torna alla pagina iniziale
          </Link>
        </div>
      </div>
      <Catena />
    </section>
  )
}
