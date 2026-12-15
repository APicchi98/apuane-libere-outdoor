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
//  disciplina: uno slug di disciplines.js, oppure 'strada'
//  logo: file in public/grafica/gare/. `logoScuro: true` se è chiaro e va su fondo scuro.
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
    testo: [
      'La tredicesima edizione ha percorsi nuovi. Long e Short partono insieme da Molina di Quosa e salgono entrambi in vetta al Moriglion di Penna, a 539 metri, da dove si vede la piana di Lucca.',
      'Negli ultimi tre chilometri si scende di 430 metri per via dei Molini. Nel 2027 c’è per la prima volta anche una non competitiva.',
    ],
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
    testo: [
      'L’appuntamento su strada del nostro calendario. Si parte dal Baluardo San Paolino e si arriva in Piazza Napoleone, passando due volte sulle Mura e due volte sulla ciclabile esterna.',
      'Il percorso è omologato e quasi tutto in piano, adatto a chi cerca il tempo.',
    ],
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
    testo: [
      'Si parte e si arriva a Mercatale in Val di Pesa. Lungo i percorsi si incontrano Badia a Passignano, Greve in Chianti, Montefioralle e i castelli di Verrazzano e Gabbiano.',
      'La 10 km si corre il sabato sera ed è una novità del 2027. Ultra e Trail sono la domenica mattina.',
    ],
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
    testo: [
      'La VUT segue l’Alta Via della Valmalenco, tra Bernina e Disgrazia. La 90K parte di notte da Chiesa in Valmalenco e arriva a Caspoggio, superando due volte i 2.800 metri.',
      'Ci sono anche una 35K da Lanzada e una 13K da Torre di Santa Maria, più la Mini VUT per i ragazzi.',
    ],
    distanze: [
      { nome: 'VUT 90K', km: 90, su: 6000, squadra: null },
      { nome: 'VUT 35K', km: 35, su: 2450, squadra: null },
      { nome: 'VUT 13K', km: 13, su: 1000, squadra: null },
    ],
  },
  {
    slug: 'lunigiana-skyrace',
    disciplina: 'skyrunning',
    titolo: 'Lunigiana Skyrace',
    data: '2027-10-09',
    daConfermare: true,
    luogo: 'Fivizzano (MS)',
    organizza: 'ASD Lunigiana Outdoor',
    sito: 'https://lunigianaskyrace.it/',
    logo: 'lunigiana.webp',
    logoScuro: true,
    sommario: 'Blitz Apuano: ventun chilometri tecnici per i cento anni della nord del Pizzo d’Uccello.',
    testo: [
      'Nel 2027 la gara cambia formula. Il Blitz Apuano è una prova corta e tecnica, pensata per il centenario della salita alla parete nord del Pizzo d’Uccello.',
      'È una tappa del Tuscany Skytrail Tour, che la mette in calendario il 9 ottobre. Sul sito della gara compare ancora il periodo dal 23 al 25 settembre.',
    ],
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
    testo: [
      'Si corre nelle Apuane meridionali. Si parte e si arriva al campo sportivo di San Rocco in Turrite, nel comune di Pescaglia, e tutte e tre le distanze passano dalla vetta del Piglione.',
      'L’Ultra sale prima sul Monte Prana e poi attraversa 14 paesi. La Long segue il percorso della prima edizione.',
    ],
    distanze: [
      { nome: 'Ultra', km: 56, su: 3200, squadra: null },
      { nome: 'Long', km: 36, su: 2000, squadra: null },
      { nome: 'Short', km: 19, su: 1100, squadra: null },
    ],
  },
]
