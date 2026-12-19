import { Avviso, ListaEventi, Locandina, TabellaGare } from '../components/Calendario.jsx'
import { passate, prossimi } from '../data/eventi.js'
import usePageTitle from '../usePageTitle.js'

export default function Calendario() {
  usePageTitle('Calendario', 'Le gare a cui partecipiamo e le uscite sociali sulle Alpi Apuane, in ordine di data.')
  const lista = prossimi()
  const gare = lista.filter((e) => e.tipo === 'gara')
  const uscite = lista.filter((e) => e.tipo === 'evento')
  const fatte = passate()
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1 className="in-linea">
            Calendario. <span>Le gare a cui partecipiamo e le nostre uscite sociali, in ordine di data.</span>
          </h1>
        </div>
      </section>
      <Avviso />
      <section className="sezione sezione--stretta">
        <div className="container">
          <ListaEventi lista={lista} />
        </div>
      </section>
      {gare.length > 0 && (
        <section className="sezione sezione--ghiaia" id="gare">
          <div className="container">
            <div className="titolo">
              <h2>Le gare</h2>
            </div>
            <TabellaGare lista={gare} />
          </div>
        </section>
      )}
      {uscite.length > 0 && (
        <section className="sezione" id="uscite">
          <div className="container">
            <div className="titolo">
              <h2>Le uscite sociali</h2>
            </div>
            <div className="locandine locandine--uscite">
              {uscite.map((e) => (
                <Locandina key={e.slug} e={e} />
              ))}
            </div>
          </div>
        </section>
      )}
      {fatte.length > 0 && (
        <section className="sezione sezione--ghiaia" id="fatte">
          <div className="container">
            <div className="titolo">
              <h2>Già fatte</h2>
              <p>Le uscite sociali passate, con traccia e racconto.</p>
            </div>
            <ListaEventi lista={fatte} filtro={false} />
          </div>
        </section>
      )}
    </>
  )
}
