import { useState } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import { socialLinks } from '../components/Footer.jsx'
import { adesioni, causale, quota, site } from '../data/site.js'
import { Comprende, Copia } from '../components/Tesseramento.jsx'
import { discipline } from '../data/disciplines.js'
import { convenzioni } from '../data/info.js'
import usePageTitle from '../usePageTitle.js'

// Coordinate per il bonifico. Senza IBAN rimanda all'email.
function Bonifico({ causaleTesto, etichettaCausale = 'causale' }) {
  return (
    <dl className="dati dati--tab bonifico">
      <div>
        <dt>Intestato a</dt>
        <dd>{site.legalName}</dd>
      </div>
      <div>
        <dt>IBAN</dt>
        <dd>
          {site.iban ? (
            <Copia testo={site.iban} etichetta="IBAN" />
          ) : (
            <>
              in arrivo. Nel frattempo scrivici a <a href={`mailto:${site.email}`}>{site.email}</a>.
            </>
          )}
        </dd>
      </div>
      <div>
        <dt>Causale</dt>
        <dd>
          <Copia testo={causaleTesto} etichetta={etichettaCausale} />
        </dd>
      </div>
    </dl>
  )
}

const passi = [
  { title: 'Manda la richiesta', text: 'Compila il modulo qui sotto. Ti rispondiamo per confermare il tipo di tessera.' },
  {
    title: 'Versa la quota',
    text: `${quota.importo} euro con bonifico. Nella causale scrivi “${causale}” seguito da nome e cognome.`,
    bonifico: true,
  },
  {
    title: 'Mandaci ricevuta e certificato',
    text: `Via email a ${site.email}: la ricevuta del bonifico e il certificato medico. Per le gare serve quello agonistico; per le altre attività ti diciamo noi quale.`,
  },
]

const domande = [
  {
    q: 'Fino a quando vale la tessera?',
    a: `Fino al ${quota.fino}. La stagione UISP va da settembre ad agosto: chi si iscrive adesso è coperto per inverno, primavera ed estate. A settembre si rinnova.`,
  },
  {
    q: 'Devo essere già allenato?',
    a: 'No. Le attività sono pensate per livelli diversi, e per ogni uscita indicheremo distanza, dislivello e difficoltà.',
  },
  {
    q: 'Sono obbligato a fare gare?',
    a: 'No. Puoi scegliere l’adesione non agonistica e partecipare solo alle uscite.',
  },
  {
    q: 'Che assicurazione ho?',
    a: 'La tessera UISP comprende l’assicurazione infortuni e la responsabilità civile, per uscite e gare. I dettagli sono nelle condizioni di polizza della UISP, che trovi nella pagina Contatti.',
  },
  {
    q: 'Iscrivendomi divento socio anche di Apuane Libere?',
    a: 'No, sono due associazioni separate. Per iscriverti ad Apuane Libere, o sostenerla, scrivi direttamente a loro.',
  },
]

function Modulo() {
  const [data, setData] = useState({ nome: '', cognome: '', email: '', telefono: '', messaggio: '' })
  const [adesione, setAdesione] = useState(adesioni[0].id)
  const [scelte, setScelte] = useState([])
  const [inviato, setInviato] = useState('') // testo della richiesta già preparata
  const [copiato, setCopiato] = useState(false)

  const campo = (k) => ({ name: k, value: data[k], onChange: (e) => setData((d) => ({ ...d, [k]: e.target.value })) })
  const cambia = (n) => setScelte((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!site.email) return
    const corpo = [
      'Richiesta di adesione ad Apuane Libere Outdoor ASD',
      '',
      `Nome: ${data.nome} ${data.cognome}`,
      `Email: ${data.email}`,
      `Telefono: ${data.telefono || '-'}`,
      `Adesione: ${adesioni.find((a) => a.id === adesione).nome}`,
      `Discipline: ${scelte.join(', ') || '-'}`,
      '',
      `Messaggio: ${data.messaggio || '-'}`,
      '',
      'Acconsento al trattamento dei miei dati per gestire la richiesta di adesione (Reg. UE 2016/679).',
    ].join('\n')
    const oggetto = `Richiesta di adesione: ${data.nome} ${data.cognome}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(corpo)}`
    setInviato(`${oggetto}\n\n${corpo}`)
    setCopiato(false)
  }

  // Per chi non ha un programma di posta: il testo si incolla nella webmail.
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(inviato)
      setCopiato(true)
    } catch {
      // Browser senza appunti: resta l'indirizzo email.
    }
  }

  return (
    <form className="modulo" onSubmit={onSubmit}>
      <fieldset>
        <legend>Tipo di adesione</legend>
        {adesioni.map((a) => (
          <label key={a.id} className="scelta">
            <input type="radio" name="adesione" checked={adesione === a.id} onChange={() => setAdesione(a.id)} />
            <span>
              <b>{a.nome}</b>
              {a.testo}
            </span>
          </label>
        ))}
      </fieldset>

      <div className="modulo__coppia">
        <label>
          Nome
          <input required autoComplete="given-name" {...campo('nome')} />
        </label>
        <label>
          Cognome
          <input required autoComplete="family-name" {...campo('cognome')} />
        </label>
        <label>
          Email
          <input required type="email" autoComplete="email" {...campo('email')} />
        </label>
        <label>
          Telefono (facoltativo)
          <input type="tel" autoComplete="tel" {...campo('telefono')} />
        </label>
      </div>

      <fieldset>
        <legend>Discipline che ti interessano</legend>
        <div className="modulo__coppia modulo__coppia--fitta">
          {Object.entries(discipline)
            .filter(([slug]) => !['vie-lunghe', 'alpinismo'].includes(slug))
            .map(([, nome]) => (
            <label key={nome} className="scelta">
              <input type="checkbox" checked={scelte.includes(nome)} onChange={() => cambia(nome)} />
              <span>{nome}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        Messaggio (facoltativo)
        <textarea rows="4" {...campo('messaggio')} />
      </label>

      <label className="scelta">
        <input type="checkbox" required />
        <span>
          Acconsento al trattamento dei miei dati per gestire la richiesta di adesione (Reg. UE 2016/679). Leggi l’
          <Link to="/privacy" target="_blank">
            informativa privacy
          </Link>
          .
        </span>
      </label>

      <button type="submit" className="btn" disabled={!site.email}>
        Prepara l’email
      </button>
      {!site.email && <p className="modulo__avviso">Le iscrizioni dal sito non sono ancora aperte.</p>}
      {inviato && (
        <div className="modulo__avviso" role="status">
          <p>
            Si è aperto il tuo programma di posta con la richiesta già scritta: controllala e inviala. Se non si è aperto,
            copia il testo e mandacelo a <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <button type="button" className="btn btn--piccolo" onClick={copia}>
            {copiato ? 'Copiato' : 'Copia il testo'}
          </button>
        </div>
      )}
    </form>
  )
}

export default function Associati() {
  usePageTitle()
  const contatti = [...(site.email ? [{ label: site.email, href: `mailto:${site.email}` }] : []), ...socialLinks()]

  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1>Diventa socio</h1>
          {quota.aperto && <p className="testa__nota">Tesseramento 2027 aperto.</p>}
        </div>
      </section>

      <section className="sezione">
        <div className="container due">
          <div>
            <h2>Come funziona</h2>
            <ol className="passi">
              {passi.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.bonifico && <Bonifico causaleTesto={`${causale} Nome Cognome`} />}
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <Img name="trail-sella-traverso" alt="Sentiero in quota sotto il Passo Sella" sizes="(max-width: 900px) 100vw, 45vw" />
            <figcaption>Il traverso sotto il Passo Sella</figcaption>
          </figure>
        </div>
      </section>

      <section className="sezione sezione--ghiaia" id="quota">
        <div className="container due">
          <div className="testo">
            <h2 className="in-linea">
              Cosa comprende la quota. <span>Per tutti, agonisti e non. Prima volta o centesima. Stessa partenza.</span>
            </h2>
          </div>
          <Comprende />
        </div>
      </section>

      {convenzioni.length > 0 && (
        <section className="sezione" id="convenzioni">
          <div className="container due">
            <h2>Convenzioni</h2>
            <dl className="elenco">
              {convenzioni.map((c) => (
                <div key={c.nome}>
                  <dt>{c.url ? <a href={c.url} target="_blank" rel="noopener noreferrer">{c.nome}</a> : c.nome}</dt>
                  <dd>
                    {c.vantaggio}
                    {c.dove && `, ${c.dove}`}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="sezione" id="modulo">
        <div className="container due">
          <div className="testo">
            <h2>Richiesta di adesione</h2>
            <p>Il modulo prepara un’email con i tuoi dati. La controlli e la invii tu: il sito non conserva nulla.</p>
            {contatti.length > 0 && (
              <p>
                Puoi anche contattarci direttamente:{' '}
                {contatti.map((s, i) => (
                  <span key={s.label}>
                    {i > 0 && ', '}
                    <a href={s.href}>{s.label}</a>
                  </span>
                ))}
                .
              </p>
            )}
          </div>
          <Modulo />
        </div>
      </section>

      <section className="sezione sezione--ghiaia" id="sostienici">
        <div className="container due">
          <h2>Sostienici</h2>
          <div className="testo">
            <p>
              Non vuoi iscriverti ma vuoi darci una mano? Puoi fare una donazione libera all’associazione. Anche 10 € ci
              aiutano a pagare tessere, materiale e uscite.
            </p>
            <Bonifico causaleTesto="Donazione liberale" />
          </div>
        </div>
      </section>

      <section className="sezione">
        <div className="container due">
          <h2>Domande frequenti</h2>
          <div className="domande">
            {domande.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
