// ─────────────────────────────────────────────────────────────
//  USCIRE CON NOI
//  Difficoltà, regole, materiale e sicurezza delle uscite sociali.
//  Il testo sta solo qui e compare, a scomparsa, in ogni pagina uscita.
//  ⚠️ DA CONFERMARE con il direttivo: regole e materiale obbligatorio.
// ─────────────────────────────────────────────────────────────

// Grado tecnico del terreno: scala CAI, vale per trekking, trail e skyrunning.
// In eventi.js: `tecnica: 'E'`. Per l'arrampicata si usa invece `grado`, testo libero (es. '4a–6a' o 'IV–V+').
export const scalaCai = {
  T: { nome: 'Turistico', testo: 'Strade e sentieri larghi ed evidenti, dislivelli contenuti, nessun problema di orientamento.' },
  E: { nome: 'Escursionistico', testo: 'Sentieri segnati su terreno vario, anche ripido o sassoso. Servono passo sicuro e scarpe adatte.' },
  EE: {
    nome: 'Escursionisti esperti',
    testo: 'Tracce non sempre evidenti, pendii ripidi, creste e tratti esposti, brevi passaggi su roccia. Servono esperienza e niente vertigini.',
  },
  EEA: { nome: 'Esperti con attrezzatura', testo: 'Vie ferrate e percorsi attrezzati. Servono casco, imbrago e set da ferrata, e saperli usare.' },
}

export const gradoArrampicata =
  'Per la falesia il grado è nella scala francese (4a, 5c, 6b…), per le vie lunghe nella scala UIAA (IV, V+, VI…). Più alto il numero, più difficile il passaggio.'

// Fatica da 1 a 5, calcolata da sola con i km-sforzo: km + metri di salita / 100.
// Si può sempre scrivere a mano in eventi.js con `fatica: 4`.
export const livelliFatica = [
  { fino: 10, nome: 'Leggera' },
  { fino: 15, nome: 'Moderata' },
  { fino: 22, nome: 'Impegnativa' },
  { fino: 32, nome: 'Dura' },
  { fino: Infinity, nome: 'Molto dura' },
]
export const kmSforzo = (p) => p.km + p.su / 100
export function fatica(e, p) {
  if (e.fatica) return e.fatica
  if (e.disciplina === 'arrampicata' || !p) return null
  return livelliFatica.findIndex((l) => kmSforzo(p) < l.fino) + 1
}
export const nomeFatica = (n) => livelliFatica[n - 1].nome

// Regole di partecipazione: [titolo, testo].
export const regole = [
  ['Solo soci', 'Le uscite sono riservate ai soci con la tessera UISP valida: è la tessera che porta l’assicurazione.'],
  ['Iscrizione entro il giorno prima', 'Scrivi entro le 20 del giorno prima. Serve per l’assicurazione e per i posti, che vanno in ordine di richiesta.'],
  ['Referente e scopa', 'Ogni uscita ha un referente davanti e una scopa dietro. Nessuno supera il primo, nessuno resta dietro all’ultimo.'],
  ['Se ti fermi, lo dici', 'Se rallenti, stai male o cambi percorso, avvisa il referente. Si parte insieme e si torna insieme.'],
  ['Materiale', 'Il referente controlla lo zaino alla partenza e può non far partire chi non ha il materiale obbligatorio.'],
  ['Meteo', 'Il referente può accorciare, cambiare o annullare l’uscita, anche all’ultimo. Se annulliamo lo scriviamo entro la sera prima.'],
  ['Il tuo livello', 'Difficoltà e tempi sono indicativi. Scegli uscite adatte alla tua preparazione; se hai dubbi chiedici prima.'],
  ['Minori', 'Possono partecipare solo con un genitore o con chi ne fa le veci.'],
  ['Foto', 'Durante le uscite facciamo foto per il sito e per i social. Se non vuoi comparire, dillo al referente.'],
  ['Montagna pulita', 'I rifiuti tornano a valle con noi. Niente cuffie sui tratti esposti: bisogna sentire chi chiama.'],
]

// Materiale: `sempre` vale per tutte le uscite, poi una lista per famiglia di discipline.
export const materiale = {
  sempre: [
    ['Telefono carico', 'Con il numero del referente salvato e l’app GeoResQ.'],
    ['Acqua e cibo', 'Sulle creste apuane le fonti sono poche: parti con tutta l’acqua che ti serve.'],
    ['Guscio impermeabile', 'Il tempo cambia in fretta, e la nebbia sale dal mare in poche ore.'],
    ['Strato caldo', 'In cresta fa freddo anche d’estate, soprattutto quando ci si ferma.'],
    ['Telo termico e fischietto', 'Pesano pochi grammi e servono quando qualcuno si fa male.'],
    ['Frontale', 'Nelle giornate corte e ogni volta che il rientro è previsto tardi.'],
    ['Tessera e documento', 'Con la tessera UISP.'],
  ],
  corsa: {
    titolo: 'Corsa in montagna',
    voci: [
      'Scarpe da trail con suola che tiene sulla roccia bagnata',
      'Zaino o gilet con riserva d’acqua',
      'Guanti leggeri e berretto, anche d’estate',
      'Bastoncini, se il percorso li consiglia',
    ],
  },
  trekking: {
    titolo: 'Trekking',
    voci: ['Scarponi o scarpe da escursionismo', 'Bastoncini', 'Zaino da 20-30 litri', 'Cappello e crema solare', 'Carta del percorso'],
  },
  arrampicata: {
    titolo: 'Arrampicata',
    voci: [
      'Casco e imbrago',
      'Scarpette',
      'Assicuratore con moschettone a ghiera',
      'Cordino o longe per la sosta',
      'Per le vie lunghe: materiale da calata e frontale',
    ],
  },
  inverno: {
    titolo: 'D’inverno',
    voci: [
      'Ramponcini o ramponi, come indicato nell’uscita',
      'Piccozza sulle creste innevate',
      'Guanti di ricambio',
      'Bevanda calda',
    ],
  },
}

// Famiglia di materiale per disciplina.
export const famigliaMateriale = (disciplina) =>
  ['arrampicata', 'vie-lunghe', 'alpinismo'].includes(disciplina) ? 'arrampicata' : disciplina === 'trekking' ? 'trekking' : 'corsa'

// Sicurezza: [titolo, testo].
export const sicurezza = [
  ['Emergenza: 112', 'Di’ chi sei, dove sei (sentiero, località, coordinate), cosa è successo e quante persone sono coinvolte. Poi lascia il telefono libero.'],
  ['GeoResQ', 'L’app del Soccorso Alpino e del CAI manda la tua posizione ai soccorsi. Installala e prova a usarla prima di partire.'],
  ['Segnale di soccorso', 'Sei segnali al minuto (fischio, luce, voce), un minuto di pausa, poi da capo. Chi risponde ne fa tre al minuto.'],
  ['All’elicottero', 'Braccia alzate a Y: sì, ci serve aiuto. Un braccio alzato e uno abbassato: no.'],
  ['Prima di partire', 'Lascia a qualcuno a casa il percorso e l’ora prevista di rientro.'],
  ['Sulle Apuane', 'Marmo e paleo bagnati scivolano molto. Nebbia dal mare e temporali d’estate arrivano in poche ore.'],
]

export const meteo = [
  { nome: 'Previsioni LaMMA Toscana', url: 'https://www.lamma.toscana.it/' },
  { nome: 'Allerta meteo, Centro Funzionale Toscana', url: 'https://www.cfr.toscana.it/' },
  { nome: 'Neve e valanghe, Meteomont', url: 'https://meteomont.carabinieri.it/' },
]
