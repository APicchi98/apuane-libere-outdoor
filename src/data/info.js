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
  ['Morte', 'Tessere A e G: 80.000 €. In caso di evento grave (infarto, ictus, trombosi, embolia, rottura di aneurisma): 40.000 €.'],
  ['Invalidità permanente', 'Fino a 80.000 € secondo la Tabella Lesioni UISP-Unipol. Sotto la franchigia non c’è indennizzo, sopra si paga solo la parte eccedente.'],
  ['Franchigia', 'Montagna e neve: 8%. Altri sport: 6%. Con lesioni dal 3% alla franchigia c’è un forfait di 100 € (150 € dal 6%). Oltre il 65% niente franchigia: si paga il 100% della somma assicurata.'],
  ['Ricovero', '26 € al giorno, fino a 60 giorni, esclusi i primi tre.'],
  ['Responsabilità civile', 'Tessere A e G: 400.000 €, con franchigia di 1.000 € a sinistro (3.000 € per lesioni tra atleti in allenamento o gara). Il certificato di affiliazione dell’associazione copre la RC fino a 5.000.000 €.'],
  ['Integrative', 'Chi vuole più copertura può attivare le integrative UISP (B1, B3), con spese mediche e di cura, trasporto di primo soccorso e indennità di ingessatura.'],
  ['Da quando vale', 'Dalle ore 24 del giorno riportato sulla tessera.'],
  ['Durata della tessera', 'Stagione sportiva UISP, dal 1° settembre al 31 agosto.'],
  ['Denuncia di un infortunio', 'Con l’app UISP (Android e iOS) o dal portale marshaffinity.it/uisp, nella sezione sinistri.'],
  ['Limiti', 'Franchigie ed esclusioni dipendono dall’attività. Questo è un estratto dell’Allegato C della convenzione UISP-Unipol: per i casi dubbi, chiedi conferma prima di iniziare.'],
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
  { id: 'canotta', nome: 'Canotta da gara', testo: 'Leggera, per trail e corsa in montagna, con i colori dello stemma.', taglie: 'Uomo e donna', prezzo: null },
  { id: 'foulard', nome: 'Scaldacollo', testo: 'Le curve di livello attorno al Monte Forato.', taglie: 'Taglia unica', prezzo: null },
  { id: 'adesivo', nome: 'Adesivo', testo: 'Lo stemma dell’associazione, per casco, borraccia o auto.', taglie: 'Formato unico', prezzo: null },
  { id: 'magnesite', nome: 'Portamagnesite', testo: 'Sacchetto da arrampicata con la skyline della catena e cintura.', taglie: 'Taglia unica', prezzo: null },
  { id: 'moschettone', nome: 'Moschettone personalizzato', testo: 'Portachiavi con il nome dell’associazione. Non è adatto per arrampicare.', taglie: 'Formato unico', prezzo: null },
  { id: 'borraccia', nome: 'Borraccia', testo: 'Con la skyline delle Apuane, per uscite e trekking.', taglie: 'Formato unico', prezzo: null },
  { id: 'cappellino', nome: 'Cappellino', testo: 'Leggero, con visiera e stemma, per correre e camminare.', taglie: 'Taglia unica', prezzo: null },
]
