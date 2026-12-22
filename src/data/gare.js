// ─────────────────────────────────────────────────────────────
//  GARE A CUI PARTECIPIAMO
//  Dati presi dai siti ufficiali (controllati il giorno indicato in `controllo`).
//
//  squadra (per ogni distanza): i soci che la corrono.
//    squadra: 7                    → "7 soci"
//    squadra: ['Nome C.', 'Nome']  → "2 soci" e i nomi. Solo con il consenso di ognuno: il sito è pubblico.
//    squadra: true                 → "Ci siamo"
//    squadra: false                → "Nessuno"
//    squadra: null                 → "Da comunicare"
//  Il totale si calcola da solo.
//
//  Qui solo l'essenziale: percorsi, dislivelli, orari e iscrizioni stanno sul sito della gara (`sito`).
//
//  daConfermare: true se l'organizzatore non ha ancora confermato la data.
//  disciplina: uno slug di `discipline` in disciplines.js (strada, trail-running…)
//  logo: file in public/grafica/gare/. `logoScuro: true` se è chiaro e va su fondo scuro.
//  scontoSoci: facoltativo, testo della convenzione (es. '−20% con il codice chiesto via email').
//    Mostra l'etichetta "Sconto soci" in calendario e la riga nella pagina della gara.
// ─────────────────────────────────────────────────────────────

export const controllo = '15 dicembre 2026'

export const gare = [
  {
    slug: 'penna-trail-run',
    disciplina: 'trail-running',
    titolo: 'Penna Trail Run',
    data: '2027-02-07',
    daConfermare: true,
    luogo: 'Molina di Quosa (PI)',
    organizza: 'Gruppo Podistico Rossini',
    sito: 'https://www.pennatrailrun.com/',
    logo: 'penna.webp',
    sommario: 'Trail sui Monti Pisani, fino in vetta al Moriglion di Penna.',
    distanze: [
      { nome: 'Long Trail', km: 34, squadra: null },
      { nome: 'Short Trail', km: 21, squadra: null },
      { nome: 'Non competitiva', km: 14, squadra: null },
    ],
  },
  {
    slug: 'lucca-half-marathon',
    disciplina: 'strada',
    titolo: 'Lucca Half Marathon',
    data: '2027-05-02',
    luogo: 'Lucca',
    organizza: 'ASD Lucca Marathon',
    sito: 'https://www.luccamarathon.it/lucca-half-marathon/',
    logo: 'lucca.webp',
    sommario: 'Mezza maratona FIDAL sulle Mura e nel centro di Lucca.',
    distanze: [{ nome: 'Mezza maratona', km: 21.097, squadra: null }],
  },
  {
    slug: 'chianti-classico-marathon',
    disciplina: 'trail-running',
    titolo: 'Chianti Classico Marathon',
    data: '2027-05-08',
    fine: '2027-05-09',
    luogo: 'Mercatale in Val di Pesa (FI)',
    organizza: 'ASD Podistica Valdipesa',
    sito: 'https://www.chianticlassicomarathon.com/',
    logo: 'chianti.webp',
    sommario: 'Trail tra vigne, borghi e castelli del Chianti fiorentino.',
    distanze: [
      { nome: 'Ultra Trail', km: 47, squadra: null },
      { nome: 'Trail', km: 22, squadra: null },
      { nome: 'Short Trail', km: 10, squadra: null },
    ],
  },
  {
    slug: 'valmalenco-ultradistance-trail',
    disciplina: 'trail-running',
    titolo: 'Valmalenco Ultradistance Trail',
    data: '2027-07-23',
    fine: '2027-07-24',
    luogo: 'Chiesa in Valmalenco (SO)',
    organizza: 'VUT ASD',
    sito: 'https://www.ultravalmalenco.com/',
    logo: 'valmalenco.svg',
    sommario: 'Novanta chilometri in quota lungo l’Alta Via della Valmalenco.',
    distanze: [
      { nome: 'VUT 90K', km: 90, squadra: null },
      { nome: 'VUT 35K', km: 35, squadra: null },
      { nome: 'VUT 13K', km: 13, squadra: null },
    ],
  },
  {
    slug: 'lunigiana-skyrace',
    disciplina: 'trail-running',
    titolo: 'Lunigiana Skyrace',
    data: '2027-10-09', // dal Tuscany Skytrail Tour; il sito della gara dice tra il 23 e il 25 settembre
    daConfermare: true,
    luogo: 'Fivizzano (MS)',
    organizza: 'ASD Lunigiana Outdoor',
    sito: 'https://lunigianaskyrace.it/',
    logo: 'lunigiana.webp',
    logoScuro: true,
    sommario: 'Blitz Apuano: ventun chilometri tecnici per i cento anni della nord del Pizzo d’Uccello.',
    distanze: [{ nome: 'Blitz Apuano', km: 21, squadra: null }],
  },
  {
    slug: 'piglione-trail',
    disciplina: 'trail-running',
    titolo: 'Piglione Trail',
    data: '2027-10-24',
    luogo: 'San Rocco in Turrite (LU)',
    organizza: 'Piglione Trail',
    sito: 'https://www.piglionetrail.it/',
    logo: 'piglione.webp',
    sommario: 'Tre distanze nelle Apuane meridionali, tutte in vetta al Monte Piglione.',
    distanze: [
      { nome: 'Ultra', km: 56, squadra: null },
      { nome: 'Long', km: 36, squadra: null },
      { nome: 'Short', km: 19, squadra: null },
    ],
  },
]
