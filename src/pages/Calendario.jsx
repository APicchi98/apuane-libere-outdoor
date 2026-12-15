import { Avviso, ListaEventi, Locandina } from '../components/Calendario.jsx'
import { prossimi } from '../data/eventi.js'
import usePageTitle from '../usePageTitle.js'

export default function Calendario() {
  usePageTitle('Calendario', 'Gare di skyrunning e trail running, uscite di arrampicata e trekking sulle Alpi Apuane, in ordine di data.')
  const lista = prossimi()
  const gare = lista.filter((e) => e.tipo === 'gara')
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1>Calendario</h1>
          <p>Gare di skyrunning e trail running, uscite di arrampicata e trekking, in ordine di data.</p>
        </div>
      </section>
      <Avviso />
      <section className="sezione sezione--stretta">
        <div className="container">
          <ListaEventi lista={lista} />
        </div>
      </section>
      {gare.length > 0 && (
        <section className="sezione sezione--ghiaia">
          <div className="container">
            <div className="titolo">
              <h2>Le gare</h2>
            </div>
            <div className="locandine">
              {gare.map((e) => (
                <Locandina key={e.slug} e={e} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
