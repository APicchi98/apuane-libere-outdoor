// Contenuti delle quattro discipline. Testi e foto si modificano qui.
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
      titolo: 'La cresta dalla Tambura al Sumbra',
      testo: 'Circa 5,5 km sullo spartiacque, quasi sempre sopra i 1.500 metri. È terreno esposto e in parte alpinistico: il profilo serve a capire la montagna, non è un itinerario consigliato.',
      min: 1400, max: 2080, passo: 200,
      punti: [
        { nome: 'Tambura', km: 0, quota: 1890 },
        { nome: 'Passo della Tambura', km: 0.775, quota: 1622, alto: true },
        { nome: 'Alto di Sella', km: 1.675, quota: 1725 },
        { nome: 'Sella', km: 2.2, quota: 1736, alto: true },
        { nome: 'Passo Sella', km: 3.0, quota: 1498 },
        { nome: 'Fiocca', km: 4.3, quota: 1714 },
        { nome: 'Sumbra', km: 5.5, quota: 1765 },
      ],
    },
    intro: [
      'Sulle Apuane il dislivello arriva subito: dalla costa alle prime vette ci sono circa dieci chilometri in linea d’aria. Per chi fa skyrunning vuol dire salite lunghe e dirette, e creste da cui si vede il mare.',
      'Vogliamo allenarci insieme su questo terreno, studiare i percorsi prima di partire e tornare indietro quando le condizioni non sono buone.',
    ],
    level: 'Serve esperienza di corsa in montagna e passo sicuro sui tratti esposti.',
    activities: [
      { title: 'Allenamenti in salita', text: 'Ripetute e lunghi con dislivello, tecnica di discesa su ghiaione e su prato.' },
      { title: 'Creste in gruppo', text: 'Uscite su percorsi studiati prima, con le vie di fuga già individuate.' },
      { title: 'Gare', text: 'Sky e vertical, sulle Apuane e fuori, dividendo viaggio e preparazione.' },
    ],
    gear: ['Scarpe da trail con suola scolpita', 'Zaino o gilet da corsa', 'Giacca antivento e impermeabile', 'Telo termico e fischietto', 'Bastoncini pieghevoli', 'Telefono carico con la traccia'],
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
      titolo: 'La Via Vandelli da Resceto ad Arnetola',
      testo: 'Un tratto della strada settecentesca che univa Modena a Massa, oggi sentiero CAI 135. Circa 10,5 km e 1.100 metri di salita, stimati dal modello del terreno.',
      min: 200, max: 2350, passo: 500,
      punti: [
        { nome: 'Resceto', km: 0 },
        { nome: 'Finestra Vandelli', km: 4.65, quota: 1404 },
        { nome: 'Passo della Tambura', km: 5.625, quota: 1622, alto: true },
        { nome: 'Arnetola', km: 10.5 },
      ],
    },
    intro: [
      'Le Apuane sono piene di strade costruite per lavorare: mulattiere tra i paesi, vie di lizza per calare il marmo, la Via Vandelli tagliata nella roccia. Oggi molte sono sentieri su cui si corre bene.',
      'Vogliamo organizzare uscite per ritmi diversi, così chi comincia non resta indietro e chi è allenato può spingere.',
    ],
    level: 'Per cominciare basta correre 30–40 minuti di fila su strada.',
    activities: [
      { title: 'Uscite di gruppo', text: 'Giri ad anello sui sentieri CAI, partendo ogni volta da un paese diverso.' },
      { title: 'Prime corse in sentiero', text: 'Tecnica di salita e discesa, materiale, alimentazione, gestione dello sforzo.' },
      { title: 'Preparazione alle gare', text: 'Allenamenti condivisi verso gli obiettivi della stagione, dal corto all’ultra.' },
    ],
    gear: ['Scarpe da trail', 'Borraccia morbida', 'Giacca leggera', 'Frontale per le uscite serali', 'Qualcosa da mangiare', 'Piccolo kit di primo soccorso'],
    gallery: ['trail-arnetola-sentiero', 'trail-matanna', 'trail-sella-prati', 'trail-carchio-prati', 'trail-carchio-luce'],
  },
  {
    slug: 'arrampicata',
    name: 'Arrampicata',
    claim: 'Falesia e vie lunghe, su calcare e marmo.',
    cover: 'climb-altissimo-vette',
    photo: { name: 'climb-altissimo-pareti', caption: 'Le pareti del Monte Altissimo' },
    short: 'Dalle prime giornate in falesia alle vie di più tiri, su pareti che guardano il mare.',
    profilo: {
      titolo: 'Dalla costa alla cima dell’Altissimo',
      testo: 'Una sezione dritta di circa 10 km tra la pianura e la vetta, che poi scende sul versante di Arni. Si vede quanto è ripida la parete sud rispetto a tutto quello che le sta davanti.',
      min: 0, max: 1900, passo: 500,
      punti: [
        { nome: 'Pianura costiera', km: 0 },
        { nome: 'Carchio', km: 6.525, quota: 1082 },
        { nome: 'Altissimo', km: 9.8, quota: 1589 },
      ],
    },
    intro: [
      'Placche, spigoli e guglie su calcare e marmo, spesso a pochi chilometri dal mare. Molte pareti apuane stanno accanto alle cave, e chi ci arrampica le vede cambiare di anno in anno.',
      'Vogliamo proporre giornate in falesia e vie lunghe, con soci esperti per chi è già autonomo e con professionisti abilitati per la formazione.',
    ],
    level: 'Si può partire da zero. Per le vie lunghe serve essere autonomi nelle manovre.',
    activities: [
      { title: 'Giornate in falesia', text: 'Monotiri di ogni difficoltà, alternando le cordate.' },
      { title: 'Vie lunghe', text: 'Salite classiche e moderne sulle Apuane, per chi sa già muoversi in cordata.' },
      { title: 'Primi passi', text: 'Nodi, assicurazione e calata con istruttori o guide alpine.' },
      { title: 'Cura delle falesie', text: 'Pulizia e manutenzione, d’accordo con chi attrezza e gestisce i siti.' },
    ],
    gear: ['Casco, anche in falesia', 'Imbrago, assicuratore e discensore', 'Scarpette', 'Corda e rinvii', 'Materiale da sosta per le vie lunghe'],
    gallery: ['climb-tizzano', 'climb-tambura-guglie', 'climb-grondilice-enrosadira', 'climb-altissimo-vette', 'climb-cervaiole-blocchi'],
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
    level: 'Da facile a escursionisti esperti. Ogni uscita avrà la sua difficoltà indicata.',
    activities: [
      { title: 'Escursioni di giornata', text: 'Itinerari di varia difficoltà, con tempi e dislivelli indicati prima.' },
      { title: 'Traversate', text: 'Due giorni in quota, con notte in rifugio o in bivacco.' },
      { title: 'Uscite fotografiche', text: 'All’alba e al tramonto, per chi vuole imparare a fotografare la montagna.' },
      { title: 'Sentieri', text: 'Segnalazione dei tratti rovinati e piccola manutenzione, insieme a chi li cura.' },
    ],
    gear: ['Scarponi o scarpe da escursionismo', 'Zaino da 20–35 litri', 'Strati caldi e guscio impermeabile', 'Acqua: in quota le sorgenti sono rare', 'Carta o traccia sul telefono', 'Frontale'],
    gallery: ['trek-bivacco-aronte', 'trek-porta-aronte', 'trek-rifugio-sella', 'trek-cancello', 'trek-capre', 'trek-altissimo-alba'],
  },
]

export const getDiscipline = (slug) => disciplines.find((d) => d.slug === slug)
