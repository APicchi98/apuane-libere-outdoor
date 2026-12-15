// ─────────────────────────────────────────────────────────────
//  DATI DELL'ASSOCIAZIONE
//  Si modificano solo qui. Un campo vuoto ('') resta nascosto.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Apuane Libere Outdoor',
  legalName: 'Apuane Libere Outdoor ASD',
  affiliazione: 'Affiliata UISP',

  // ⚠️ DA COMPILARE. Finché `email` è vuota il modulo di iscrizione non si può inviare.
  email: '',
  whatsapp: '', // es. '393331234567' (prefisso internazionale, senza + e spazi)
  gruppoWhatsapp: '', // link di invito, es. 'https://chat.whatsapp.com/...'
  instagram: '', // es. 'https://www.instagram.com/...'
  facebook: '',
  youtube: '',
  strava: '',
  codiceFiscale: '', // es. 'C.F. 9xxxxxxxxxx'
  sede: '', // es. 'Via ..., 54100 Massa (MS)'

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
