// Contenuti delle quattro discipline. Testi e foto si modificano qui.
// `profilo`: percorso tipo con il profilo altimetrico. `proposta`: solo titolo e testo, senza profilo.
// `profilo.punti`: toponimi sul profilo (km lungo il tracciato, quota ufficiale; alto = etichetta più in alto).

export const disciplines = [
  {
    slug: 'skyrunning',
    name: 'Skyrunning',
    claim: 'Corsa in quota, su creste e terreno ripido.',
    cover: 'sky-sella-cresta',
    photo: { name: 'sky-cresta-arnetola', caption: 'Creste sopra la Valle di Arnetola' },
    short: 'Salite ripide, creste strette e tratti in cui servono anche le mani. Per chi corre già in montagna.',
    profilo: {
      titolo: 'Il Corchia dal Pirosetto',
      testo: 'Anello da Passo Croce: si sale per il canale del Pirosetto fino alla vetta del Corchia, si scende a Mosceta e si torna dal Retrocorchia. Circa 9,3 km e 790 metri di salita. Il canale è ripido, su roccia.',
      min: 1000, max: 1950, passo: 200,
      punti: [
        { nome: 'Passo Croce', km: 0 },
        { nome: 'Pirosetto', km: 1.07, alto: true },
        { nome: 'Corchia', km: 2.25, quota: 1678 },
        { nome: 'Foce di Mosceta', km: 4.24, quota: 1189 },
        { nome: 'Retrocorchia', km: 6.53 },
        { nome: 'Passo Croce', km: 9.25 },
      ],
    },
    intro: [
      'Sulle Apuane il dislivello arriva subito: dalla costa alle prime vette ci sono circa dieci chilometri in linea d’aria. Per chi fa skyrunning vuol dire salite lunghe e dirette, e creste da cui si vede il mare.',
      'Vogliamo allenarci insieme su questo terreno, studiare i percorsi prima di partire e tornare indietro quando le condizioni non sono buone.',
    ],
    gallery: ['sky-tambura-neve', 'sky-carchio-cresta', 'sky-pania-cresta', 'sky-sella-cresta', 'sky-sagro-alba'],
  },
  {
    slug: 'trail-running',
    name: 'Trail running',
    claim: 'Corsa su sentieri, mulattiere e vecchie vie di lizza.',
    cover: 'trail-arnetola-sentiero',
    photo: { name: 'trail-sella-traverso', caption: 'Il traverso sotto il Passo Sella' },
    short: 'Castagneti, mulattiere, crinali erbosi. Il modo più semplice per cominciare a correre fuori dall’asfalto.',
    profilo: {
      titolo: 'Da Resceto a Campocatino e ritorno',
      testo: 'Si sale per la Via Vandelli fino al Passo della Tambura, si scende a Campocatino e si torna a Resceto per la stessa strada. Circa 22 km e 1.850 metri di salita. Prima di Campocatino c’è un breve tratto attrezzato con cavo.',
      min: 200, max: 2250, passo: 500,
      punti: [
        { nome: 'Resceto', km: 0 },
        { nome: 'Passo della Tambura', km: 5.75, quota: 1622 },
        { nome: 'Campocatino', km: 11.08, alto: true },
        { nome: 'Passo della Tambura', km: 16.41, quota: 1622 },
        { nome: 'Resceto', km: 22.17 },
      ],
    },
    intro: [
      'Le Apuane sono piene di strade costruite per lavorare: mulattiere tra i paesi, vie di lizza per calare il marmo, la Via Vandelli tagliata nella roccia. Oggi molte sono sentieri su cui si corre bene.',
      'Vogliamo organizzare uscite per ritmi diversi, così chi comincia non resta indietro e chi è allenato può spingere.',
    ],
    gallery: ['trail-arnetola-sentiero', 'trail-matanna', 'trail-sella-prati', 'trail-carchio-prati', 'trail-carchio-luce'],
  },
  {
    slug: 'arrampicata',
    name: 'Arrampicata',
    claim: 'Falesia e vie lunghe, su calcare e marmo.',
    cover: 'climb-altissimo-vette',
    photo: { name: 'climb-tizzano', caption: 'Pareti e guglie delle Apuane meridionali' },
    short: 'Dalle prime giornate in falesia alle vie di più tiri, su pareti che guardano il mare.',
    proposta: {
      titolo: 'Giornata in falesia sotto il Procinto',
      testo: 'Il Procinto è una torre isolata sopra Stazzema, con pareti quasi verticali su ogni lato. È un bel posto per arrampicare in giornata.',
    },
    intro: [
      'Placche, spigoli e guglie su calcare e marmo, spesso a pochi chilometri dal mare. Molte pareti apuane stanno accanto alle cave, e chi ci arrampica le vede cambiare di anno in anno.',
      'Vogliamo proporre giornate in falesia e vie lunghe, con soci esperti per chi è già autonomo e con professionisti abilitati per la formazione.',
    ],
    gallery: ['climb-altissimo-pareti', 'climb-tambura-guglie', 'climb-grondilice-enrosadira', 'climb-altissimo-vette', 'climb-cervaiole-blocchi'],
  },
  {
    slug: 'trekking',
    name: 'Trekking',
    claim: 'Escursioni, traversate e notti in rifugio.',
    cover: 'trek-bivacco-aronte',
    photo: { name: 'trek-sella-panorama', caption: 'Le Apuane dal Passo Sella' },
    short: 'Dalla gita di un giorno alla traversata in quota con notte in bivacco.',
    profilo: {
      titolo: 'Il sentiero 179, da Foce di Giovo alla Focolaccia',
      testo: 'Circa 4,7 km in quota sopra Orto di Donna e Val Serenaia, fino al passo dove si trova il Bivacco Aronte, a 1.642 metri.',
      min: 1300, max: 1900, passo: 200,
      punti: [
        { nome: 'Foce di Giovo', km: 0, quota: 1500 },
        { nome: 'Foce di Cardeto', km: 3.25, quota: 1642 },
        { nome: 'Passo della Focolaccia', km: 4.725, quota: 1642 },
      ],
    },
    intro: [
      'Camminare è il modo migliore per conoscere queste montagne: i boschi bassi, gli alpeggi, le cave, poi la roccia. Dai sentieri facili del versante sud alle traversate con notte in rifugio.',
      'In ogni uscita vogliamo prenderci il tempo di guardare com’è messo il territorio e di raccontarlo a chi viene per la prima volta.',
    ],
    gallery: ['trek-bivacco-aronte', 'trek-porta-aronte', 'trek-rifugio-sella', 'trek-cancello', 'trek-capre', 'trek-altissimo-alba'],
  },
]

export const getDiscipline = (slug) => disciplines.find((d) => d.slug === slug)
