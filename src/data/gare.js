// ─────────────────────────────────────────────────────────────
//  GARE A CUI PARTECIPIAMO
//  Dati presi dai siti ufficiali (controllati il giorno indicato in `controllo`).
//
//  squadra (per ogni distanza): quanti dei nostri partecipano.
//    squadra: 7      → "Sì, 7 iscritti"
//    squadra: true   → "Sì"
//    squadra: false  → "No"
//    squadra: null   → "Da comunicare"
//  Il totale delle presenze si calcola da solo.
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
    testo: ['Long e Short salgono entrambi in vetta al Moriglion di Penna, da dove si vede la piana di Lucca. Nel 2027 i percorsi sono nuovi e c’è anche una non competitiva.'],
    distanze: [
      { nome: 'Long Trail', km: 34, su: 2100, squadra: null },
      { nome: 'Short Trail', km: 21, su: 1250, squadra: null },
      { nome: 'Non competitiva', km: 14, su: 550, squadra: null },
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
    testo: ['Si parte dal Baluardo San Paolino e si arriva in Piazza Napoleone, passando due volte sulle Mura. Il percorso è omologato e quasi tutto in piano.'],
    distanze: [{ nome: 'Mezza maratona', km: 21.097, salita: 'Quasi in piano', squadra: null }],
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
    testo: ['Si parte e si arriva a Mercatale in Val di Pesa. Lo Short Trail si corre il sabato sera, Ultra e Trail la domenica mattina.'],
    distanze: [
      { nome: 'Ultra Trail', km: 47, su: 1700, squadra: null },
      { nome: 'Trail', km: 22, su: 650, squadra: null },
      { nome: 'Short Trail', km: 10, su: 250, squadra: null },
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
    testo: ['La 90K parte di notte da Chiesa in Valmalenco e arriva a Caspoggio, superando due volte i 2.800 metri. Ci sono anche una 35K e una 13K.'],
    distanze: [
      { nome: 'VUT 90K', km: 90, su: 6000, squadra: null },
      { nome: 'VUT 35K', km: 35, su: 2450, squadra: null },
      { nome: 'VUT 13K', km: 13, su: 1000, squadra: null },
    ],
  },
  {
    slug: 'lunigiana-skyrace',
    disciplina: 'trail-running',
    titolo: 'Lunigiana Skyrace',
    data: '2027-10-09',
    daConfermare: true,
    luogo: 'Fivizzano (MS)',
    organizza: 'ASD Lunigiana Outdoor',
    sito: 'https://lunigianaskyrace.it/',
    logo: 'lunigiana.webp',
    logoScuro: true,
    sommario: 'Blitz Apuano: ventun chilometri tecnici per i cento anni della nord del Pizzo d’Uccello.',
    testo: ['Nel 2027 la gara cambia formula, con una prova corta e tecnica. Il circuito Tuscany Skytrail Tour la indica il 9 ottobre, il sito della gara tra il 23 e il 25 settembre.'],
    distanze: [{ nome: 'Blitz Apuano', km: 21, su: 2000, squadra: null }],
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
    testo: ['Si parte e si arriva al campo sportivo di San Rocco in Turrite. L’Ultra sale anche sul Monte Prana e attraversa 14 paesi.'],
    distanze: [
      { nome: 'Ultra', km: 56, su: 3200, squadra: null },
      { nome: 'Long', km: 36, su: 2000, squadra: null },
      { nome: 'Short', km: 19, su: 1100, squadra: null },
    ],
  },
]
