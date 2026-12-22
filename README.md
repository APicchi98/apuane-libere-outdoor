# Apuane Libere Outdoor ASD – sito vetrina

Sito in **React + Vite**, online su GitHub Pages: https://apicchi98.github.io/apuane-libere-outdoor/
Pagine: Home · Corriamo · Camminiamo · Saliamo · Calendario (con una pagina per ogni gara e uscita) · Record · Ideali · Associati · Contatti · pagine legali · 404. Merchandising esiste ma è nascosta.

## Dati ancora da compilare
In `src/data/site.js` (i campi vuoti restano nascosti):
- `iban`: finché manca, il sito dice che è in arrivo e rimanda all'email
- `sede`, `statuto`, `direttivo`, `instagram`, `facebook`, `newsletter`
- `quota.comprende`: da confermare con il direttivo

Già compilati: email, gruppo WhatsApp, codice fiscale, Umami. A settembre aggiorna `quota.stagione` e `quota.fino`.

Pagine legali già presenti: `/privacy`, `/cookie`, `/note-legali` (testi in `src/pages/Legale.jsx`). Quando compili `sede` in `site.js` compare da sola.
**Statistiche Umami**: attive, con l'ID in `umami.websiteId` di `site.js`. Se lo svuoti lo script non viene caricato e l'avviso non appare. Se usi un altro server Umami cambia anche `scriptUrl` (la politica di sicurezza si aggiorna da sola al build; su Vercel aggiorna anche `vercel.json`).
Non mettere mai password, token o chiavi nel codice o nel repository: il sito è pubblico e tutto ciò che c'è nei file è leggibile da chiunque.
L'immagine che compare quando si condivide il sito è `public/grafica/condivisione.jpg`: se cambiano titolo, stemma o quote si rifà con `node scripts/anteprima.mjs`.

## Pubblicazione automatica
Il sito è su GitHub Pages. A ogni push sul ramo `main` il workflow `.github/workflows/pubblica.yml` lo ricostruisce e lo mette online in un paio di minuti.
Se aggiungi una pagina nuova, scrivi indirizzo, titolo e descrizione in `src/data/pagine.js`: da lì nascono le copie statiche, le anteprime dei link e la sitemap.

## In alternativa: Vercel (non in uso)
Su vercel.com importa il repository: framework Vite, build `npm run build`, output `dist`. Il file `vercel.json` gestisce già i link diretti alle pagine (es. `/arrampicata`) e la cache delle immagini.

## Lavorare in locale
Su Windows basta un doppio clic su `Apri il sito.bat`. Dal terminale:

```
npm install
npm run dev
```
Poi apri http://localhost:5173

## Animazioni
Poche e brevi, spente per chi ha chiesto meno movimento nel sistema. Stili in fondo a `src/styles.css`, attivazione allo scorrimento in `src/useRivela.js` (l'elenco `blocchi` dice cosa si muove).

## Struttura
```
src/
  data/site.js          dati dell'associazione, contatti, quota  ← da modificare
  data/info.js          tessere UISP, assicurazione e merchandising  ← da modificare
  data/disciplines.js   testi, percorso o proposta e foto delle tre sezioni
  data/gare.js          gare a cui partecipiamo, con le presenze  ← da modificare
  data/eventi.js        uscite sociali del calendario  ← da modificare
  data/percorsi.js      tracce e profili usati dalle uscite
  data/uscire.js        difficoltà, regole, materiale e sicurezza delle uscite  ← da confermare
  data/record.js        FKT delle Apuane e record dei soci (pagina /record)
  data/rilievi.js       profili e vette calcolati dal modello del terreno
  data/images.js        elenco immagini (generato dallo script)
  data/ics.js           "Salva in calendario": file .ics e link per Google Calendar
  data/pagine.js        indirizzo, titolo e descrizione di ogni pagina
  pages/                Home, Sezione, Calendario, Gara, Uscita, Record, Ideali, Associati, Contatti, Legale, Merchandising, NotFound
  components/           Navbar, Footer, Gallery, Invito, Img, Graphics (panorama, profili), Altimetro, Uscire, Tesseramento…
  styles.css            tutta la grafica (colori in cima al file)
public/grafica/         stemma, panorama della catena, loghi e carte dei percorsi
public/img/             foto ottimizzate WebP (800/1600/2400 px)
scripts/ottimizza-foto.py   riduce nuove foto HD e aggiorna l'elenco
scripts/modulo-iscrizione.mjs   crea il PDF del modulo dal Word ufficiale
```

## Calendario
Come pubblicare un'uscita (difficoltà, GPX, ritrovo, racconto dopo l'uscita): `0_Contesto/09_pubblicare_uscite.md`.

**Gare** (`src/data/gare.js`): sono vere, con i dati presi dai siti ufficiali alla data scritta in `controllo`.
La pagina mostra solo l'essenziale: soci al via per ogni distanza e link al sito della gara per tutto il resto.
Per ogni distanza `squadra` dice chi corre: un numero (`squadra: 7`), un elenco di nomi (`squadra: ['Nome C.']`, solo con il consenso di ognuno), `true`, `false` oppure `null` ("Da comunicare"). Il totale si calcola da solo.
I pulsanti per scriverci compaiono quando `email` e `gruppoWhatsapp` sono compilati in `site.js`.
Quando una data viene confermata togli `daConfermare`. I loghi sono in `public/grafica/gare/` e appartengono agli organizzatori.

**Uscite sociali** (`src/data/eventi.js`): per ora sono **tutte inventate**.
Quando ci sono quelle vere, sostituiscile e metti `esempio = false`: spariscono gli avvisi e, se `email` è compilata, compare il pulsante per iscriversi.
`percorso` indica uno dei tracciati in `percorsi.js`.

Ogni gara e ogni uscita ha la sua pagina in `/calendario/<slug>`. Il sito ordina tutto per data; le uscite passate vanno da sole in "Già fatte".

## Grafiche altimetriche
- **Panorama** (`catena.svg`): le Apuane viste dal mare, in proiezione parallela verso nord-est. Altezze raddoppiate rispetto alle distanze.
- **Profili**: cresta Tambura-Sumbra (linea di massima quota calcolata), Via Vandelli e sentiero 179 (tracciati OpenStreetMap), sezione rettilinea costa-Altissimo.

Fonti: TINITALY 1.1 (INGV, CC BY 4.0), con Copernicus GLO-30 nella zona del Pizzo d'Uccello e per i profili dei percorsi su sentiero, dove è risultato più vicino alle quote dei passi.
Le cime principali sono state allineate alle quote riportate su OpenStreetMap. Le licenze richiedono di citare le fonti: il testo è in fondo alla pagina Contatti e in breve nel piè di pagina, non va tolto.
I profili sono illustrativi e non vanno usati come tracce.

## Nuove foto
```
python scripts/ottimizza-foto.py "C:/percorso/FotoHD.jpg" nome-breve --grande
```

## Note
- Il modulo "Associati" non ha un server: compila nel browser il modulo ufficiale in PDF (`src/modulo.js`, libreria pdf-lib), che la persona scarica, firma e manda via email.
  Il PDF (`public/documenti/modulo-iscrizione.pdf`) nasce da `Documenti/modulo-iscrizione.docx`: se il Word cambia, `node scripts/modulo-iscrizione.mjs` (serve Word) e poi controllare che i dati cadano sulle righe.
  Se in futuro volete ricevere le iscrizioni senza email, si può collegare un servizio come Formspree o un form Vercel.
- Il font (Overpass) è incluso nel sito: nessuna chiamata a Google Fonts (ok GDPR).
