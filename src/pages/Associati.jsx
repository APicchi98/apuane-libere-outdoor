import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Img from '../components/Img.jsx'
import { socialLinks } from '../components/Footer.jsx'
import { adesioni, causale, quota, site } from '../data/site.js'
import { Comprende, Copia } from '../components/Tesseramento.jsx'
import { discipline } from '../data/disciplines.js'
import { convenzioni } from '../data/info.js'
import { anni, codiceFiscaleValido, compilaModulo, moduloVuoto } from '../modulo.js'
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
  { title: 'Manda la richiesta', text: 'Compila il modulo qui sotto, scaricalo, firmalo e mandacelo via email. Ti rispondiamo per confermare il tipo di tessera.' },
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

const vuoto = {
  nome: '',
  cognome: '',
  nascita: '',
  nascitaLuogo: '',
  nascitaProvincia: '',
  cf: '',
  via: '',
  civico: '',
  localita: '',
  cap: '',
  comune: '',
  provincia: '',
  telefono: '',
  email: '',
  messaggio: '',
}
const oggi = () => new Date().toLocaleDateString('sv-SE') // aaaa-mm-gg

// Compila il modulo ufficiale in PDF con i dati della persona e lo fa scaricare. Tutto avviene nel browser.
function Modulo() {
  const [data, setData] = useState(vuoto)
  const [adesione, setAdesione] = useState(adesioni[0].id)
  const [scelte, setScelte] = useState([])
  const [stato, setStato] = useState('') // '', 'creo', 'pronto', 'errore'
  const [pdf, setPdf] = useState(null) // { indirizzo, nome, cambiati, oggetto, corpo }
  const [copiato, setCopiato] = useState(false)
  const esito = useRef(null)

  useEffect(() => () => pdf && URL.revokeObjectURL(pdf.indirizzo), [pdf])
  useEffect(() => {
    if (stato === 'pronto' || stato === 'errore') esito.current?.focus()
  }, [stato])

  // Se si corregge un dato, il PDF già pronto non vale più.
  const cambiaDato = (k, v) => {
    setData((d) => ({ ...d, [k]: v }))
    if (stato !== 'creo') setStato('')
  }
  const campo = (k) => ({ name: k, value: data[k], onChange: (e) => cambiaDato(k, e.target.value) })
  const sigla = (k) => ({
    ...campo(k),
    maxLength: 2,
    pattern: '[A-Za-z]{2}',
    title: 'Due lettere, per esempio LU. Per l’estero scrivi EE.',
    autoCapitalize: 'characters',
    className: 'modulo__maiuscolo',
  })
  const cambia = (n) => setScelte((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]))
  const minorenne = data.nascita && anni(data.nascita) >= 0 && anni(data.nascita) < 18

  const cf = (e) => {
    const v = e.target.value.toUpperCase().replace(/\s/g, '')
    e.target.setCustomValidity(!v || codiceFiscaleValido(v) ? '' : 'Il codice fiscale non torna: ricontrolla lettere e numeri.')
    cambiaDato('cf', v)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStato('creo')
    setCopiato(false)
    try {
      const { file, cambiati } = await compilaModulo(data)
      const persona = `${data.nome.trim()} ${data.cognome.trim()}`
      const nuovo = {
        indirizzo: URL.createObjectURL(file),
        nome: `Richiesta ammissione ${persona}.pdf`.replace(/[\\/:*?"<>|]/g, ''),
        cambiati,
        oggetto: `Richiesta di adesione: ${persona}`,
        // Nell'email solo il necessario: gli altri dati sono nel modulo allegato.
        corpo: [
          'Ciao, vi mando in allegato la richiesta di ammissione firmata.',
          '',
          `Nome: ${persona}`,
          `Telefono: ${data.telefono}`,
          `Adesione: ${adesioni.find((a) => a.id === adesione).nome}`,
          `Discipline: ${scelte.join(', ') || '-'}`,
          ...(data.messaggio.trim() ? ['', data.messaggio.trim()] : []),
        ].join('\n'),
      }
      setPdf(nuovo)
      setStato('pronto')
      const a = document.createElement('a')
      a.href = nuovo.indirizzo
      a.download = nuovo.nome
      document.body.append(a)
      a.click()
      a.remove()
    } catch {
      setStato('errore')
    }
  }

  // Per chi non ha un programma di posta: il testo si incolla nella webmail.
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(`${pdf.oggetto}\n\n${pdf.corpo}`)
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
            <input
              type="radio"
              name="adesione"
              checked={adesione === a.id}
              onChange={() => {
                setAdesione(a.id)
                setStato('')
              }}
            />
            <span>
              <b>{a.nome}</b>
              {a.testo}
            </span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Chi sei</legend>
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
            Data di nascita
            <input required type="date" min="1900-01-01" max={oggi()} autoComplete="bday" {...campo('nascita')} />
          </label>
          <label>
            Codice fiscale
            <input
              required
              name="cf"
              value={data.cf}
              onChange={cf}
              maxLength="16"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck="false"
              className="modulo__maiuscolo"
            />
          </label>
          <label>
            Luogo di nascita
            <input required autoComplete="off" {...campo('nascitaLuogo')} />
          </label>
          <label>
            Provincia di nascita (sigla)
            <input required autoComplete="off" {...sigla('nascitaProvincia')} />
          </label>
        </div>
        {minorenne && (
          <p className="modulo__avviso">
            Hai meno di 18 anni: serve anche la firma di un genitore o di chi ne fa le veci. Prima di mandare il modulo
            scrivici a <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend>Dove abiti</legend>
        <div className="modulo__coppia">
          <label>
            Via o piazza
            <input required autoComplete="address-line1" {...campo('via')} />
          </label>
          <label>
            Numero civico
            <input required autoComplete="off" maxLength="8" {...campo('civico')} />
          </label>
          <label>
            Comune
            <input required autoComplete="address-level2" {...campo('comune')} />
          </label>
          <label>
            Provincia (sigla)
            <input required autoComplete="address-level1" {...sigla('provincia')} />
          </label>
          <label>
            CAP
            <input required inputMode="numeric" pattern="[0-9]{5}" maxLength="5" title="Cinque cifre" autoComplete="postal-code" {...campo('cap')} />
          </label>
          <label>
            Località (facoltativa)
            <input autoComplete="off" {...campo('localita')} />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Come ti troviamo</legend>
        <div className="modulo__coppia">
          <label>
            Telefono
            <input required type="tel" autoComplete="tel" {...campo('telefono')} />
          </label>
          <label>
            Email
            <input required type="email" autoComplete="email" {...campo('email')} />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Discipline che ti interessano</legend>
        <div className="modulo__coppia modulo__coppia--fitta">
          {Object.entries(discipline)
            .filter(([slug]) => !['vie-lunghe', 'alpinismo'].includes(slug))
            .map(([, nome]) => (
              <label key={nome} className="scelta">
                <input
                  type="checkbox"
                  checked={scelte.includes(nome)}
                  onChange={() => {
                    cambia(nome)
                    setStato('')
                  }}
                />
                <span>{nome}</span>
              </label>
            ))}
        </div>
      </fieldset>

      <label>
        Messaggio (facoltativo)
        <textarea rows="3" {...campo('messaggio')} />
      </label>

      <p>
        I dati restano nel tuo browser: servono solo a compilare il PDF. Ci arrivano quando ci mandi il modulo. Leggi l’
        <Link to="/privacy" target="_blank">
          informativa privacy
        </Link>
        .
      </p>

      <div className="modulo__azioni">
        <button type="submit" className="btn" disabled={stato === 'creo'}>
          {stato === 'creo' ? 'Preparo il modulo…' : 'Scarica il modulo compilato'}
        </button>
        <a href={moduloVuoto} download="Richiesta ammissione Apuane Libere Outdoor.pdf">
          Scarica il modulo vuoto
        </a>
      </div>

      <div ref={esito} tabIndex={-1} role="status" className={stato === 'pronto' || stato === 'errore' ? 'modulo__avviso' : 'visually-hidden'}>
        {stato === 'errore' && (
          <p>
            Non sono riuscito a creare il PDF. Riprova, oppure{' '}
            <a href={moduloVuoto} download>
              scarica il modulo vuoto
            </a>{' '}
            e compilalo a mano.
          </p>
        )}
        {stato === 'pronto' && (
          <>
            <p>
              <b>Il modulo è pronto, con la data di oggi.</b> Se non si è scaricato,{' '}
              <a href={pdf.indirizzo} target="_blank" rel="noreferrer">
                aprilo da qui
              </a>
              .
            </p>
            {pdf.cambiati && <p>Alcune lettere speciali sono state semplificate: controlla che i tuoi dati siano giusti.</p>}
            <ol>
              <li>Rileggilo e firmalo nella seconda pagina, sotto “Firma per presa visione”.</li>
              <li>L’altra firma riguarda le tue foto: mettila solo se acconsenti alla pubblicazione.</li>
              <li>
                Mandalo a <a href={`mailto:${site.email}`}>{site.email}</a>, allegando il PDF o una foto leggibile delle due
                pagine.
              </li>
            </ol>
            <div className="modulo__azioni">
              <a className="btn btn--piccolo" href={`mailto:${site.email}?subject=${encodeURIComponent(pdf.oggetto)}&body=${encodeURIComponent(pdf.corpo)}`}>
                Prepara l’email
              </a>
              <button type="button" className="btn btn--piccolo btn--bordo" onClick={copia}>
                {copiato ? 'Copiato' : 'Copia il testo'}
              </button>
            </div>
          </>
        )}
      </div>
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
            <p>Scrivi i tuoi dati e scarichi il modulo già compilato. Lo firmi e ce lo mandi tu: il sito non conserva nulla.</p>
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
