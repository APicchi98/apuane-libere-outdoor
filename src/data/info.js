// ─────────────────────────────────────────────────────────────
//  TESSERE, ASSICURAZIONE E MERCHANDISING
//  I dati UISP vengono dalle "Norme di tesseramento 2026-2027" e vanno
//  ricontrollati a ogni nuova stagione (dal 1° settembre).
// ─────────────────────────────────────────────────────────────

export const tessereUisp = [
  { sigla: 'A', nome: 'Atleta / praticante', chi: 'Chi fa attività sportiva e ha compiuto 16 anni' },
  { sigla: 'G', nome: 'Giovane / praticante', chi: 'Chi fa attività sportiva e non ha ancora 16 anni' },
  { sigla: 'D', nome: 'Dirigente / tecnico / giudice', chi: 'Consiglieri, istruttori, allenatori, giudici e medici sportivi' },
]

export const assicurazione = [
  ['Infortuni', 'La polizza è abbinata in automatico alla tessera UISP e cambia in base al tipo di tessera.'],
  ['Danni a terzi', 'L’affiliazione copre la responsabilità civile per le manifestazioni organizzate dall’associazione.'],
  ['Da quando vale', 'Dalle ore 24 del giorno riportato sulla tessera.'],
  ['Durata della tessera', 'Stagione sportiva UISP, dal 1° settembre al 31 agosto.'],
  ['Limiti', 'Franchigie ed esclusioni dipendono dall’attività. Per arrampicata e skyrunning chiedi conferma prima di iniziare.'],
]

export const linkUisp = [
  { nome: 'Polizza e denuncia di infortunio', url: 'https://www.marshaffinity.it/uisp/' },
  { nome: 'Sito UISP', url: 'https://www.uisp.it/' },
]

// Convenzioni per i soci: compaiono in "Diventa socio" solo quando la lista non è vuota.
// { nome: 'Negozio Sport', vantaggio: '−15% su scarpe e abbigliamento', dove: 'Massa', url: 'https://...' }
// Per gli sconti alle gare usa invece `scontoSoci` in gare.js.
export const convenzioni = []

// Finché `inVendita` è false la pagina presenta gli articoli come proposte.
// `prezzo` in euro, oppure null se non è deciso.
export const inVendita = false
export const prodotti = [
  { id: 'maglia', nome: 'T-shirt', testo: 'Il profilo della catena sul petto, dal Pizzo d’Uccello al Matanna.', taglie: 'Uomo e donna', prezzo: null },
  { id: 'canotta', nome: 'Canotta da gara', testo: 'Leggera, per skyrunning e trail, con i colori dello stemma.', taglie: 'Uomo e donna', prezzo: null },
  { id: 'foulard', nome: 'Scaldacollo', testo: 'Le curve di livello attorno al Monte Forato.', taglie: 'Taglia unica', prezzo: null },
  { id: 'adesivo', nome: 'Adesivo', testo: 'Lo stemma dell’associazione, per casco, borraccia o auto.', taglie: 'Formato unico', prezzo: null },
  { id: 'magnesite', nome: 'Portamagnesite', testo: 'Sacchetto da arrampicata con la skyline della catena e cintura.', taglie: 'Taglia unica', prezzo: null },
  { id: 'moschettone', nome: 'Moschettone personalizzato', testo: 'Portachiavi con il nome dell’associazione. Non è adatto per arrampicare.', taglie: 'Formato unico', prezzo: null },
  { id: 'borraccia', nome: 'Borraccia', testo: 'Con la skyline delle Apuane, per uscite e trekking.', taglie: 'Formato unico', prezzo: null },
  { id: 'cappellino', nome: 'Cappellino', testo: 'Leggero, con visiera e stemma, per correre e camminare.', taglie: 'Taglia unica', prezzo: null },
]
