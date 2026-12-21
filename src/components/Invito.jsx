import { Link } from 'react-router-dom'

// Fascia finale con l'invito ad associarsi.
export default function Invito({ titolo = 'Vieni in montagna con noi.' }) {
  return (
    <section className="invito">
      <div className="container invito__riga">
        <div>
          <h2>{titolo}</h2>
          <p>Puoi iscriverti per fare gare oppure solo per uscire insieme.</p>
        </div>
        <Link to="/associati" className="btn">
          Diventa socio
        </Link>
      </div>
    </section>
  )
}
