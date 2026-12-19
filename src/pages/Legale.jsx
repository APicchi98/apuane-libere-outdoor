import { Link } from 'react-router-dom'
import { site } from '../data/site.js'
import { useEsclusione } from '../components/Statistiche.jsx'
import usePageTitle from '../usePageTitle.js'

function Pagina({ titolo, children }) {
  return (
    <>
      <section className="testa testa--soci">
        <div className="container testa__testo">
          <h1>{titolo}</h1>
        </div>
      </section>
      <section className="blocco">
        <div className="container legale">
          {children}
          <p className="postilla">Ultimo aggiornamento: {site.aggiornamentoLegale}.</p>
        </div>
      </section>
    </>
  )
}

const Contatto = () =>
  site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <>l’indirizzo email pubblicato nella pagina <Link to="/contatti">Contatti</Link></>

const Titolare = () => (
  <p>
    <strong>{site.legalName}</strong>, associazione sportiva dilettantistica
    {site.codiceFiscale && <>, codice fiscale {site.codiceFiscale}</>}
    {site.sede && <>, sede in {site.sede}</>}. Contatto per la privacy: <Contatto />.
  </p>
)

export function Privacy() {
  usePageTitle('Informativa privacy', 'Come Apuane Libere Outdoor ASD tratta i dati personali (Reg. UE 2016/679).')
  const [escluso, cambia] = useEsclusione()
  return (
    <Pagina titolo="Informativa privacy">
      <p>
        Informativa ai sensi degli artt. 13 e 14 del Regolamento UE 2016/679 (GDPR) per chi visita questo sito e per chi
        ci scrive o chiede di associarsi.
      </p>

      <h2>1. Titolare del trattamento</h2>
      <Titolare />

      <h2>2. Quali dati trattiamo e perché</h2>
      <h3>Navigazione e statistiche (Umami)</h3>
      <p>
        Per capire quante persone visitano il sito e quali pagine servono usiamo <strong>Umami</strong>, un servizio di
        statistiche pensato per la privacy. Non usa cookie, non salva l’indirizzo IP, non crea profili e non segue le
        persone da un sito all’altro. Registra solo dati aggregati e anonimi: pagina visitata, sito di provenienza, tipo di
        browser e di dispositivo, paese. Rispetta l’impostazione «Do Not Track» del browser. Base giuridica: legittimo
        interesse a migliorare il sito (art. 6.1.f GDPR); i dati non permettono di identificarti.
      </p>
      <p>
        Puoi escludere il tuo browser dal conteggio:{' '}
        <button type="button" className="btn btn--piccolo" onClick={cambia} aria-pressed={escluso}>
          {escluso ? 'Conteggio disattivato: riattiva' : 'Disattiva il conteggio'}
        </button>
      </p>
      <h3>Richiesta di adesione e messaggi</h3>
      <p>
        Il modulo della pagina <Link to="/associati">Diventa socio</Link> non invia nulla ai nostri server: prepara un’email
        nel tuo programma di posta, che la invii tu. Se la invii riceviamo nome, cognome, email, eventuale telefono e
        messaggio, e li usiamo solo per rispondere e gestire l’iscrizione (art. 6.1.b GDPR, misure precontrattuali). Per
        completare il tesseramento UISP potremo chiederti altri dati (data e luogo di nascita, codice fiscale, certificato
        medico): saranno trattati per obbligo di legge e per il tesseramento sportivo. I dati sulla salute (certificato
        medico) sono visti solo da chi gestisce il tesseramento.
      </p>
      {site.newsletter && (
        <>
          <h3>Newsletter</h3>
          <p>
            Se ti iscrivi alla newsletter trattiamo il tuo indirizzo email (ed eventualmente il nome) solo per mandarti
            notizie su uscite, gare e iscrizioni. Base giuridica: il tuo consenso (art. 6.1.a GDPR), che puoi ritirare in
            qualunque momento con il link di disiscrizione presente in ogni email. L’elenco degli iscritti è gestito dal
            servizio {site.newsletterServizio ? <strong>{site.newsletterServizio}</strong> : 'di invio newsletter'}, come
            responsabile del trattamento. Conserviamo l’indirizzo finché non ti cancelli.
          </p>
        </>
      )}
      <h3>Dati tecnici</h3>
      <p>
        Il sito è ospitato da un fornitore di hosting che, per sicurezza e funzionamento, può conservare per breve tempo i
        log tecnici di accesso (indirizzo IP, data, pagina richiesta). Noi non li consultiamo se non per risolvere problemi
        o abusi.
      </p>

      <h2>3. Con chi li condividiamo</h2>
      <p>
        Non vendiamo i dati e non li usiamo per pubblicità. Possono essere trattati dai fornitori che ci servono per
        far funzionare il sito (hosting, statistiche Umami{site.newsletter && ', invio della newsletter'}), come responsabili del trattamento, e, per gli iscritti, dalla
        UISP per il tesseramento e l’assicurazione. Il sito contiene link a siti di altri (UISP, organizzatori delle gare,
        social, Apuane Libere ODV): quando li apri valgono le loro informative.
      </p>

      <h2>4. Trasferimenti fuori dall’UE</h2>
      <p>
        Se il fornitore dei servizi si trova fuori dallo Spazio economico europeo, il trasferimento avviene con le garanzie
        previste dal GDPR (decisione di adeguatezza o clausole contrattuali standard).
      </p>

      <h2>5. Per quanto tempo</h2>
      <p>
        Le statistiche Umami sono anonime e aggregate. Le email e le richieste di adesione si conservano per il tempo
        necessario a rispondere e, per i soci, finché dura l’iscrizione e per i termini previsti dalla legge per gli
        obblighi amministrativi e fiscali; poi si cancellano.
      </p>

      <h2>6. I tuoi diritti</h2>
      <p>
        Puoi chiederci in ogni momento accesso, rettifica, cancellazione, limitazione, portabilità, e opporti al
        trattamento (artt. 15–22 GDPR) scrivendo a <Contatto />. Se ritieni che i tuoi dati siano trattati in modo non
        corretto puoi presentare reclamo al{' '}
        <a href="https://www.garanteprivacy.it/" target="_blank" rel="noreferrer">
          Garante per la protezione dei dati personali
        </a>
        . Conferire i dati è facoltativo, ma senza quelli necessari non possiamo gestire l’iscrizione.
      </p>

      <h2>7. Minori</h2>
      <p>
        L’iscrizione di minorenni deve essere richiesta da chi ne esercita la responsabilità genitoriale.
      </p>

      <p>
        Vedi anche: <Link to="/cookie">Cookie</Link> · <Link to="/note-legali">Note legali</Link>
      </p>
    </Pagina>
  )
}

export function Cookie() {
  usePageTitle('Cookie', 'Questo sito non usa cookie di profilazione né di terze parti.')
  return (
    <Pagina titolo="Cookie">
      <p>
        <strong>Questo sito non usa cookie di profilazione, né cookie di terze parti, né strumenti pubblicitari.</strong>{' '}
        Per questo non mostriamo un banner che blocca la navigazione.
      </p>
      <h2>Cosa usiamo</h2>
      <ul>
        <li>
          <strong>Statistiche anonime (Umami):</strong> funzionano senza cookie e senza dati personali. Equivalgono a
          strumenti di sola misurazione aggregata e non richiedono consenso (Linee guida del Garante su cookie e altri
          strumenti di tracciamento, 10 giugno 2021).
        </li>
        <li>
          <strong>Memoria del browser (localStorage):</strong> serve solo a ricordare due scelte tecniche, cioè che hai
          letto l’avviso sulle statistiche e, se la attivi, l’esclusione dal conteggio. Non contiene dati personali e non
          viene mai inviata a nessuno.
        </li>
        <li>
          <strong>Caratteri e immagini:</strong> sono ospitati sul sito stesso, senza chiamate a Google Fonts o ad altri
          servizi esterni.
        </li>
      </ul>
      <p>
        Se in futuro aggiungeremo strumenti diversi (ad esempio video o mappe incorporate di terzi) aggiorneremo questa
        pagina e chiederemo il consenso prima di attivarli. Puoi cancellare i dati salvati dal tuo browser dalle sue
        impostazioni. Maggiori informazioni nell’<Link to="/privacy">informativa privacy</Link>.
      </p>
    </Pagina>
  )
}

export function NoteLegali() {
  usePageTitle('Note legali', 'Titolare del sito, condizioni d’uso, responsabilità, diritti d’autore e crediti.')
  return (
    <Pagina titolo="Note legali">
      <h2>Titolare del sito</h2>
      <Titolare />
      <p>
        Associazione sportiva dilettantistica affiliata UISP, fondata il 13 dicembre 2026. Non è una sezione di Apuane
        Libere ODV: è un’associazione separata che ne condivide finalità e scopi.
      </p>

      <h2>Natura del sito</h2>
      <p>
        Sito informativo senza scopo commerciale e senza vendita online. Le pagine non costituiscono offerta al pubblico:
        l’adesione all’associazione avviene solo dopo l’accettazione della richiesta e il versamento della quota.
      </p>

      <h2>Attività in montagna</h2>
      <p>
        Corsa in montagna, trekking, arrampicata e alpinismo, anche invernale, sono attività con rischi propri. Le informazioni su percorsi,
        distanze, dislivelli, profili e difficoltà sono indicative e non sostituiscono carta, guida, valutazione di
        condizioni meteo e del terreno, preparazione e attrezzatura adeguate. I profili e le mappe non vanno usati come
        tracce di navigazione. Ognuno è responsabile delle proprie scelte; per gli iscritti valgono le condizioni di
        copertura assicurativa UISP.
      </p>

      <h2>Gare e siti di terzi</h2>
      <p>
        Le gare del calendario sono organizzate da altri: date, percorsi, regolamenti e iscrizioni vanno verificati sui
        loro siti ufficiali, che possono cambiare senza preavviso. Nomi e loghi degli eventi appartengono ai rispettivi
        proprietari e sono usati solo per informare. Non siamo responsabili dei contenuti dei siti collegati.
      </p>

      <h2>Diritti d’autore</h2>
      <p>
        Testi, grafica, foto e video del sito sono dell’associazione o dei soci che li hanno concessi, e non si possono
        riprodurre a fini commerciali senza autorizzazione. Per mappe, profili e fonti cartografiche vedi i{' '}
        <Link to="/contatti#crediti">crediti</Link> (INGV TINITALY CC BY 4.0, Copernicus, OpenStreetMap ODbL). Se una
        foto ti ritrae e vuoi che sia rimossa, scrivici e la togliamo.
      </p>

      <h2>Accuratezza</h2>
      <p>
        Cerchiamo di tenere il sito corretto e aggiornato, ma non garantiamo che sia privo di errori. Segnalaci eventuali
        inesattezze.
      </p>

      <h2>Legge applicabile</h2>
      <p>Legge italiana. Per ogni controversia è competente il foro del luogo di sede dell’associazione, salvo diversa norma inderogabile.</p>

      <p>
        Vedi anche: <Link to="/privacy">Informativa privacy</Link> · <Link to="/cookie">Cookie</Link>
      </p>
    </Pagina>
  )
}
