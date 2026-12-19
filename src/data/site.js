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
  gruppoWhatsapp: '', // link di invito, es. 'https://chat.whatsapp.com/...'
  instagram: '', // es. 'https://www.instagram.com/...'
  facebook: '',
  youtube: '',
  strava: '',
  codiceFiscale: '91068080463',
  // Autore delle foto del sito, mostrato nel piè di pagina e nei crediti. Vuoto = "archivio dei soci".
  fotografo: 'Andrea Picchi',
  // ⚠️ DA AGGIUNGERE: IBAN dell'associazione per quote e donazioni. Finché è vuoto il sito scrive "IBAN da aggiungere".
  iban: '',
  sede: '', // es. 'Via ..., 54100 Massa (MS)'

  // Statistiche anonime con Umami (gratuito, senza cookie). Finché websiteId è vuoto lo script NON viene caricato.
  // Cloud: scriptUrl 'https://cloud.umami.is/script.js' e websiteId = ID del sito che trovi su umami.is.
  umami: { scriptUrl: 'https://cloud.umami.is/script.js', websiteId: '57ed73fa-3d3c-4f8c-b505-65ee370dd703' },

  // Ultimo aggiornamento delle pagine legali.
  aggiornamentoLegale: '17 dicembre 2026',

  partner: { name: 'Apuane Libere', url: 'https://apuanelibere.org/' },
}

// Quota associativa.
export const quota = { importo: 35 }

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
    breve: 'Gare di trail e skyrunning',
    certificato: 'Agonistico, in corso di validità',
    testo: 'Per chi vuole gareggiare nel trail running e nello skyrunning con i colori dell’associazione.',
  },
]
