// ─────────────────────────────────────────────────────────────
//  DATI DELL'ASSOCIAZIONE
//  Si modificano solo qui. Un campo vuoto ('') resta nascosto.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Apuane Libere Outdoor',
  legalName: 'Apuane Libere Outdoor ASD',
  affiliazione: 'Affiliata UISP',

  // Senza `email` il modulo di iscrizione non si può inviare.
  email: 'apuanelibereoutdoor@gmail.com',
  whatsapp: '', // es. '393331234567' (prefisso internazionale, senza + e spazi)
  gruppoWhatsapp: 'https://chat.whatsapp.com/IIwCQyfmM7S3Hw8gvURuzb', // link di invito al gruppo (QR in public/grafica/qr-whatsapp.svg)
  instagram: '', // es. 'https://www.instagram.com/apuanelibereoutdoor/'
  facebook: '', // es. 'https://www.facebook.com/apuanelibereoutdoor'
  youtube: '',
  strava: '',
  // Newsletter: link alla pagina di iscrizione creata sul servizio (Brevo, MailerLite…).
  // Finché è vuoto il sito non mostra nulla. `newsletterServizio` compare nell'informativa privacy.
  newsletter: '',
  newsletterServizio: '', // es. 'Brevo (Sendinblue SAS, Francia)'
  codiceFiscale: '91068080463',
  // Autore delle foto del sito, mostrato nel piè di pagina e nei crediti. Vuoto = "archivio dei soci".
  fotografo: 'Andrea Picchi',
  // Foto di altri: nome del file e autore, es. { 'climb-tizzano': 'Nome Cognome' }. Le altre sono di `fotografo`.
  autoriFoto: {},
  // ⚠️ DA AGGIUNGERE: IBAN dell'associazione per quote e donazioni. Finché è vuoto il sito scrive "IBAN da aggiungere".
  iban: '',
  sede: '', // es. 'Via ..., 54100 Massa (MS)'
  // Statuto: metti il PDF in public/documenti/ e scrivi qui il nome, es. 'statuto.pdf'. Vuoto = nascosto.
  statuto: '',
  // Consiglio direttivo, mostrato in Contatti. Vuoto = nascosto. Nomi solo con il consenso di ognuno.
  // { ruolo: 'Presidente', nome: 'Nome Cognome', cura: 'Rapporti con UISP e con gli enti' }
  direttivo: [],

  // Statistiche anonime con Umami (gratuito, senza cookie). Finché websiteId è vuoto lo script NON viene caricato.
  // Cloud: scriptUrl 'https://cloud.umami.is/script.js' e websiteId = ID del sito che trovi su umami.is.
  umami: { scriptUrl: 'https://cloud.umami.is/script.js', websiteId: '57ed73fa-3d3c-4f8c-b505-65ee370dd703' },

  // Ultimo aggiornamento delle pagine legali.
  aggiornamentoLegale: '17 dicembre 2026',

  partner: { name: 'Apuane Libere', url: 'https://apuanelibere.org/' },
}

// Quota associativa e tesseramento.
// La tessera UISP vale per la stagione sportiva: dal 1° settembre al 31 agosto.
// A settembre aggiorna `stagione` e `fino`.
export const quota = {
  importo: 35,
  aperto: true, // false = la striscia in home e l'avviso spariscono
  stagione: '2026-2027',
  fino: '31 agosto 2027',
  // ⚠️ DA CONFERMARE con il direttivo: cosa copre esattamente la quota.
  comprende: [
    ['Tessera UISP', 'Una sola tessera per uscite e gare, valida fino a fine stagione.'],
    ['Assicurazione', 'Infortuni e responsabilità civile con la tessera UISP, convenzione UISP-Unipol.'],
    ['Uscite sociali', 'Corsa, trekking e roccia, tutto l’anno.'],
    ['Gare con i nostri colori', 'Con il certificato medico agonistico.'],
  ],
}

// Causale del bonifico per la quota (il sito aggiunge nome e cognome).
export const causale = `Quota associativa ${quota.stagione}`

// Modalità di adesione proposte nel modulo.
export const adesioni = [
  {
    id: 'non-agonistica',
    nome: 'Non agonistica',
    breve: 'Uscite, escursioni e falesia',
    certificato: 'Te lo indichiamo in base all’attività',
    testo: 'Per chi vuole partecipare a uscite, escursioni e giornate in falesia senza fare gare.',
  },
  {
    id: 'agonistica',
    nome: 'Agonistica',
    breve: 'Gare di corsa e trail',
    certificato: 'Agonistico, in corso di validità',
    testo: 'Per chi vuole gareggiare nel trail running e nelle gare di corsa con i colori dell’associazione.',
  },
]
