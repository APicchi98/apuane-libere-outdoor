// ─────────────────────────────────────────────────────────────
//  ATTIVITÀ
//  Tre sezioni (Corriamo, Camminiamo, Saliamo). Ognuna raccoglie più discipline.
//  Testi e foto si modificano qui.
// ─────────────────────────────────────────────────────────────

// Discipline usate da gare e uscite (campo `disciplina` in eventi.js e gare.js).
export const discipline = {
  strada: 'Corsa su strada',
  'trail-running': 'Trail running',
  skyrunning: 'Skyrunning',
  trekking: 'Trekking',
  arrampicata: 'Arrampicata',
  'vie-lunghe': 'Vie lunghe',
  alpinismo: 'Alpinismo invernale',
}

// `discipline`: gli slug sopra che appartengono alla sezione (servono per il calendario).
// `attivita`: i riquadri "Cosa facciamo" della pagina.
// `profilo`: percorso tipo con il profilo altimetrico (`rilievo` = chiave in rilievi.js). `proposta`: solo titolo e testo.
// `profilo.punti`: toponimi sul profilo (km lungo il tracciato, quota ufficiale; alto = etichetta più in alto).
// `vecchi`: indirizzi delle vecchie pagine che portano qui.
export const sezioni = [
  {
    slug: 'corriamo',
    name: 'Corriamo',
    famiglia: 'Corsa in montagna',
    claim: 'Strada, trail e skyrunning. Con la tessera UISP, anche in gara.',
    short: 'Dall’asfalto alle creste. Uscite per ritmi diversi e gare con i colori dell’associazione.',
    elenco: ['Strada', 'Trail running', 'Skyrunning', 'Gare'],
    discipline: ['strada', 'trail-running', 'skyrunning'],
    vecchi: ['trail-running', 'skyrunning'],
    cover: 'sky-sella-cresta',
    photo: { name: 'trail-sella-traverso', caption: 'Il traverso sotto il Passo Sella' },
    profilo: {
      rilievo: 'trail-running',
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
      'Sulle Apuane il dislivello arriva subito: dalla costa alle prime vette ci sono circa dieci chilometri in linea d’aria. Si parte dal mare e si arriva in cresta.',
      'Organizziamo uscite per ritmi diversi, così chi comincia non resta indietro e chi è allenato può spingere. Studiamo i percorsi prima di partire e torniamo indietro quando le condizioni non sono buone.',
    ],
    attivita: [
      {
        nome: 'Strada',
        testo: 'Gare e allenamenti su asfalto, tra la costa e i paesi ai piedi delle Apuane. Tengono il ritmo anche quando in quota c’è neve.',
      },
      {
        nome: 'Trail running',
        testo: 'Castagneti, mulattiere, vie di lizza, crinali erbosi. Il modo più semplice per cominciare a correre fuori dall’asfalto.',
      },
      {
        nome: 'Skyrunning',
        testo: 'Salite ripide, creste strette e tratti in cui servono anche le mani. Per chi corre già in montagna.',
      },
    ],
    gare: {
      titolo: 'Le gare',
      testo: 'Siamo affiliati UISP. Con la tessera agonistica e il certificato medico puoi correre le gare con i colori dell’associazione: su strada, trail e skyrunning. Le gare a cui partecipiamo sono in calendario.',
    },
    gallery: ['sky-tambura-neve', 'trail-arnetola-sentiero', 'sky-carchio-cresta', 'trail-sella-prati', 'sky-pania-cresta', 'trail-carchio-luce', 'sky-sagro-alba'],
  },
  {
    slug: 'camminiamo',
    name: 'Camminiamo',
    famiglia: 'Trekking',
    claim: 'Escursioni, traversate e notti in rifugio.',
    short: 'Dalla gita di un giorno alla traversata in quota con notte in bivacco.',
    elenco: ['Escursioni', 'Traversate', 'Rifugi e bivacchi'],
    discipline: ['trekking'],
    vecchi: ['trekking'],
    cover: 'trek-bivacco-aronte',
    photo: { name: 'trek-sella-panorama', caption: 'Le Apuane dal Passo Sella' },
    profilo: {
      rilievo: 'trekking',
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
      'Camminare è il modo migliore per conoscere queste montagne: i boschi bassi, gli alpeggi, poi la roccia. Dai sentieri facili del versante sud alle traversate con notte in rifugio.',
      'In ogni uscita ci prendiamo il tempo di guardare com’è messo il territorio e di raccontarlo a chi viene per la prima volta.',
    ],
    attivita: [
      {
        nome: 'Escursioni',
        testo: 'Uscite in giornata, su sentieri adatti anche a chi comincia. Si parte insieme e si torna insieme.',
      },
      {
        nome: 'Traversate',
        testo: 'Da una valle all’altra lungo i crinali, con il mare da una parte e la Garfagnana dall’altra.',
      },
      {
        nome: 'Rifugi e bivacchi',
        testo: 'Due giorni in quota, con la notte in rifugio o in bivacco. Per vedere il tramonto e l’alba da lassù.',
      },
    ],
    gallery: ['trek-bivacco-aronte', 'trek-porta-aronte', 'trek-rifugio-sella', 'trek-cancello', 'trek-capre', 'trek-altissimo-alba'],
  },
  {
    slug: 'saliamo',
    name: 'Saliamo',
    famiglia: 'Roccia e alpinismo',
    claim: 'Arrampicata, vie lunghe e alpinismo, anche d’inverno.',
    short: 'Dalla falesia alle vie di più tiri, fino ai canali innevati d’inverno.',
    elenco: ['Arrampicata', 'Vie lunghe', 'Alpinismo invernale'],
    discipline: ['arrampicata', 'vie-lunghe', 'alpinismo'],
    vecchi: ['arrampicata'],
    cover: 'climb-altissimo-vette',
    photo: { name: 'climb-tizzano', caption: 'Pareti e guglie delle Apuane meridionali' },
    proposta: {
      titolo: 'Giornata in falesia sotto il Procinto',
      testo: 'Il Procinto è una torre isolata sopra Stazzema, con pareti quasi verticali su ogni lato. È un bel posto per arrampicare in giornata.',
    },
    intro: [
      'Placche, spigoli e guglie su calcare e marmo, spesso a pochi chilometri dal mare. D’inverno le stesse montagne cambiano: canali e creste con neve e ghiaccio, con il mare sullo sfondo.',
      'Proponiamo giornate in falesia, vie lunghe e salite invernali con soci esperti per chi è già autonomo, e con professionisti abilitati per la formazione. In inverno si parte solo con l’attrezzatura giusta e con condizioni buone.',
    ],
    attivita: [
      {
        nome: 'Arrampicata',
        testo: 'Giornate in falesia su calcare e marmo, dalle prime vie a quelle più impegnative.',
      },
      {
        nome: 'Vie lunghe',
        testo: 'Vie di più tiri su pareti e torri, come il Procinto e le pareti del Monte Altissimo.',
      },
      {
        nome: 'Alpinismo invernale',
        testo: 'Canali e creste con neve e ghiaccio, con piccozza e ramponi. Se le condizioni non vanno, si torna indietro.',
      },
    ],
    gallery: ['climb-altissimo-pareti', 'climb-tambura-guglie', 'climb-grondilice-enrosadira', 'climb-altissimo-vette', 'climb-cervaiole-blocchi'],
  },
]

export const getSezione = (slug) => sezioni.find((s) => s.slug === slug)
// Sezione a cui appartiene una disciplina (es. 'skyrunning' → Corriamo).
export const sezioneDi = (disciplina) => sezioni.find((s) => s.discipline.includes(disciplina))
