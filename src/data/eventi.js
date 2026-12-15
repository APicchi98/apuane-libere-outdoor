// ─────────────────────────────────────────────────────────────
//  CALENDARIO DI GARE ED EVENTI
//  ⚠️ Gli appuntamenti qui sotto sono INVENTATI, servono da esempio.
//  Quando ci sono quelli veri: sostituiscili e metti `esempio = false`
//  per togliere gli avvisi dal sito.
//
//  L'ordine nel file non conta: il sito li mette in ordine di data
//  e nasconde da solo quelli già passati.
//  tipo: 'gara' oppure 'evento'
//  disciplina: lo slug usato in disciplines.js
//  percorso: un nome presente in percorsi.js
// ─────────────────────────────────────────────────────────────

export const esempio = true

const elenco = [
  {
    slug: 'corsa-al-pasquilio',
    tipo: 'evento',
    disciplina: 'trail-running',
    titolo: 'Corsa al Pasquilio',
    data: '2027-01-24',
    luogo: 'Seravezza',
    percorso: 'pasquilio',
    livello: 'Per chi corre già un’ora in salita',
    ritrovo: 'Ore 8:30, Seravezza',
    posti: 25,
    foto: 'trail-carchio-luce',
    sommario: 'Uscita invernale a bassa quota, sul crinale che guarda la costa.',
    testo: [
      'D’inverno si resta bassi. Da Seravezza si sale sul crinale del Folgorito e si arriva al Pasquilio, con il mare sulla sinistra per quasi tutto il percorso.',
      'Si corre in gruppo, con una sosta in cima e due ritmi diversi. Il rientro è in discesa per lo stesso sentiero.',
    ],
    programma: [['8:30', 'Ritrovo e distribuzione nei due gruppi'], ['8:45', 'Partenza'], ['10:30', 'Arrivo al Pasquilio e sosta'], ['12:00', 'Rientro a Seravezza']],
    portare: ['Scarpe da trail', 'Giacca antivento', 'Acqua, almeno mezzo litro', 'Un ricambio asciutto'],
    punti: [{ nome: 'Seravezza', km: 0 }, { nome: 'Monte Folgorito', km: 4.94 }, { nome: 'Pasquilio', km: 7.3 }],
  },
  {
    slug: 'da-levigliani-a-mosceta',
    tipo: 'evento',
    disciplina: 'trekking',
    titolo: 'Da Levigliani a Mosceta',
    data: '2027-02-21',
    luogo: 'Levigliani',
    percorso: 'mosceta',
    livello: 'Escursionistico, adatto a chi comincia',
    ritrovo: 'Ore 9:00, Levigliani',
    posti: 30,
    foto: 'gal-pania-catena',
    sommario: 'Escursione tra la Pania della Croce e il Corchia, fino alla foce.',
    testo: [
      'Un percorso semplice da seguire e con un bel dislivello, buono per conoscersi e capire il proprio passo prima della primavera.',
      'Si sale nel bosco fino alla Foce di Mosceta, sotto la Pania della Croce. Pranzo al sacco e ritorno per la stessa via.',
    ],
    programma: [['9:00', 'Ritrovo e presentazione del percorso'], ['9:15', 'Partenza'], ['12:00', 'Pranzo al sacco alla Foce di Mosceta'], ['15:30', 'Rientro a Levigliani']],
    portare: ['Scarponi', 'Bastoncini', 'Strati caldi e guscio', 'Pranzo al sacco', 'Acqua, almeno un litro'],
    punti: [{ nome: 'Levigliani', km: 0 }, { nome: 'Foce di Mosceta', meta: true, quota: 1189 }, { nome: 'Levigliani', fine: true }],
  },
  {
    slug: 'giornata-al-procinto',
    tipo: 'evento',
    disciplina: 'arrampicata',
    titolo: 'Giornata al Procinto',
    data: '2027-03-13',
    luogo: 'Stazzema',
    percorso: 'procinto',
    livello: 'Aperto anche a chi non ha mai arrampicato',
    ritrovo: 'Ore 9:00, Stazzema',
    posti: 16,
    foto: 'climb-tizzano',
    sommario: 'Monotiri e manovre di base sotto la torre più famosa delle Apuane meridionali.',
    testo: [
      'Una giornata in falesia con due gruppi: chi comincia lavora su nodi, assicurazione e calata insieme a un istruttore, chi è già autonomo arrampica alternando le cordate.',
      'La sezione del terreno mostra perché il Procinto si riconosce da lontano: è una torre isolata, con pareti quasi verticali su ogni lato.',
    ],
    programma: [['9:00', 'Ritrovo e controllo del materiale'], ['10:15', 'Arrivo alla base delle pareti'], ['10:30', 'Arrampicata e manovre, in due gruppi'], ['16:30', 'Discesa a Stazzema']],
    portare: ['Casco e imbrago', 'Scarpette', 'Corda e rinvii, se li hai', 'Scarpe comode per l’avvicinamento', 'Pranzo al sacco'],
    punti: [{ nome: 'Procinto', km: 1.5, quota: 1173 }, { nome: 'Foce delle Porchette', km: 2.28, quota: 982 }],
  },
  {
    slug: 'trail-del-matanna',
    tipo: 'gara',
    disciplina: 'trail-running',
    titolo: 'Trail del Matanna',
    data: '2027-04-18',
    luogo: 'Stazzema',
    percorso: 'matanna',
    livello: 'Percorso lungo impegnativo, corto per tutti',
    ritrovo: 'Dalle 7:00, Stazzema',
    posti: 250,
    foto: 'trail-matanna',
    sommario: 'Due percorsi tra castagneti e foci, attorno al Procinto e al Matanna.',
    testo: [
      'Si parte e si arriva a Stazzema. Il percorso lungo passa dal Rifugio Forte dei Marmi, sale al Callare di Matanna e torna per la Foce delle Porchette. Il corto gira nei castagneti più in basso.',
      'Sono quasi tutti sentieri nel bosco, con alcuni tratti sassosi sotto le pareti. In discesa conta più la tecnica della velocità.',
    ],
    distanze: [
      { nome: 'Lungo', percorso: 'matanna', partenza: '8:30', limite: '5 ore', quota: 30 },
      { nome: 'Corto', percorso: 'matanna-corto', partenza: '9:15', limite: '3 ore', quota: 20 },
    ],
    programma: [['7:00', 'Apertura ritiro pettorali'], ['8:15', 'Riunione tecnica'], ['8:30', 'Partenza del lungo'], ['9:15', 'Partenza del corto'], ['13:30', 'Premiazioni e pranzo']],
    portare: ['Riserva d’acqua da mezzo litro', 'Bicchiere personale', 'Giacca antivento', 'Telo termico e fischietto', 'Telefono carico'],
    ristori: ['Rifugio Forte dei Marmi', 'Callare di Matanna', 'Arrivo'],
    punti: [{ nome: 'Stazzema', km: 0 }, { nome: 'Callare di Matanna', km: 8.84, quota: 1138 }, { nome: 'Foce delle Porchette', km: 15.2, quota: 982 }, { nome: 'Stazzema', km: 19 }],
  },
  {
    slug: 'anello-del-forato',
    tipo: 'evento',
    disciplina: 'trekking',
    titolo: 'Anello del Monte Forato',
    data: '2027-05-09',
    luogo: 'Cardoso',
    percorso: 'forato',
    livello: 'Per escursionisti allenati',
    ritrovo: 'Ore 8:30, Cardoso',
    posti: 20,
    foto: 'trek-capre',
    sommario: 'Salita all’arco di roccia che sta anche nel nostro stemma.',
    testo: [
      'Il Monte Forato è un arco naturale tra due cime. Da Cardoso si sale ripidi fino al passo, si segue la dorsale e si scende dalla Foce di Petrosciana.',
      'Il giro è corto, ma il dislivello si sente: più di mille metri in meno di nove chilometri.',
    ],
    programma: [['8:30', 'Ritrovo a Cardoso'], ['8:45', 'Partenza'], ['12:00', 'Arrivo all’arco e pranzo al sacco'], ['16:30', 'Rientro a Cardoso']],
    portare: ['Scarponi con buona suola', 'Bastoncini', 'Acqua, almeno un litro e mezzo', 'Pranzo al sacco', 'Guscio impermeabile'],
    punti: [{ nome: 'Cardoso', km: 0 }, { nome: 'Monte Forato', km: 2.94, quota: 1230 }, { nome: 'Foce di Petrosciana', km: 4.84, quota: 961 }, { nome: 'Cardoso', km: 8.7 }],
  },
  {
    slug: 'vandelli-di-corsa',
    tipo: 'gara',
    disciplina: 'trail-running',
    titolo: 'Vandelli di corsa',
    data: '2027-05-30',
    luogo: 'Resceto – Arnetola',
    percorso: 'vandelli',
    livello: 'Medio, fondo a tratti sconnesso',
    ritrovo: 'Dalle 7:30, Resceto',
    posti: 200,
    foto: 'trail-arnetola-sentiero',
    sommario: 'In linea da Resceto ad Arnetola, sui tornanti della strada del Settecento.',
    testo: [
      'Una gara in linea: si parte dal versante del mare, si passa dal Passo della Tambura e si arriva in Garfagnana. La Via Vandelli è larga e regolare, si sale quasi sempre correndo o camminando forte.',
      'Dopo il passo la discesa è veloce ma il selciato è sconnesso. Una navetta riporta gli atleti alla partenza.',
    ],
    distanze: [{ nome: 'Unica', percorso: 'vandelli', partenza: '9:00', limite: '3 ore e mezza', quota: 28 }],
    programma: [['7:30', 'Apertura ritiro pettorali'], ['8:45', 'Riunione tecnica'], ['9:00', 'Partenza da Resceto'], ['12:30', 'Chiusura arrivo e premiazioni'], ['14:00', 'Navetta per Resceto']],
    portare: ['Riserva d’acqua da mezzo litro', 'Bicchiere personale', 'Giacca antivento', 'Telo termico e fischietto'],
    ristori: ['Rifugio Nello Conti', 'Passo della Tambura', 'Arrivo'],
    punti: [{ nome: 'Resceto', km: 0 }, { nome: 'Passo della Tambura', km: 5.625, quota: 1622 }, { nome: 'Arnetola', km: 10.5 }],
  },
  {
    slug: 'vertical-della-pania',
    tipo: 'gara',
    disciplina: 'skyrunning',
    titolo: 'Vertical della Pania',
    data: '2027-06-20',
    luogo: 'Levigliani',
    percorso: 'pania',
    livello: 'Salita dura, ultimo tratto su pietraia',
    ritrovo: 'Dalle 7:30, Levigliani',
    posti: 150,
    foto: 'sky-pania-cresta',
    sommario: 'Solo salita, da Levigliani al Callare della Pania.',
    testo: [
      'Milleduecento metri di dislivello e nessuna discesa cronometrata. Fino alla Foce di Mosceta si sale nel bosco, poi il terreno si apre e l’ultimo tratto è su pietraia.',
      'L’arrivo è al Callare, poco sotto la vetta della Pania della Croce. Si scende insieme, senza fretta.',
    ],
    distanze: [{ nome: 'Vertical', percorso: 'pania', partenza: '9:00, a cronometro', limite: '2 ore e mezza', quota: 22 }],
    programma: [['7:30', 'Apertura ritiro pettorali'], ['8:40', 'Riunione tecnica'], ['9:00', 'Partenza del primo atleta, poi uno ogni 30 secondi'], ['12:00', 'Discesa di gruppo'], ['14:30', 'Premiazioni a Levigliani']],
    portare: ['Giacca antivento', 'Telo termico e fischietto', 'Guanti leggeri', 'Bastoncini, ammessi per tutta la gara'],
    ristori: ['Foce di Mosceta', 'Arrivo'],
    punti: [{ nome: 'Levigliani', km: 0 }, { nome: 'Foce di Mosceta', km: 3.38, quota: 1189 }, { nome: 'Callare della Pania', km: 5.98, quota: 1843 }],
  },
  {
    slug: 'notte-all-aronte',
    tipo: 'evento',
    disciplina: 'trekking',
    titolo: 'Notte all’Aronte',
    data: '2027-07-10',
    fine: '2027-07-11',
    luogo: 'Vagli Sopra',
    percorso: 'aronte',
    livello: 'Per escursionisti esperti',
    ritrovo: 'Sabato ore 14:00, Vagli Sopra',
    posti: 8,
    foto: 'trek-bivacco-aronte',
    sommario: 'Due giorni con notte in quota, al bivacco della Focolaccia.',
    testo: [
      'Si sale nel pomeriggio da Vagli Sopra al Passo della Focolaccia e si dorme al Bivacco Aronte, a 1642 metri. La domenica sveglia prima dell’alba e discesa con calma.',
      'I posti sono pochi perché il bivacco è piccolo e resta aperto a tutti: se è già occupato si dorme fuori, quindi serve l’attrezzatura completa.',
    ],
    programma: [['Sab 14:00', 'Ritrovo e divisione del materiale comune'], ['Sab 14:30', 'Partenza'], ['Sab 18:30', 'Arrivo al bivacco e cena'], ['Dom 5:00', 'Alba dal passo'], ['Dom 12:00', 'Rientro a Vagli Sopra']],
    portare: ['Sacco a pelo e materassino', 'Frontale', 'Cena, colazione e pranzo', 'Acqua, almeno due litri e mezzo', 'Giacca calda e guscio'],
    punti: [{ nome: 'Vagli Sopra', km: 0 }, { nome: 'Passo della Tombaccia', km: 3.04, quota: 1360 }, { nome: 'Passo della Focolaccia', km: 6, quota: 1642 }],
  },
  {
    slug: 'skyrace-della-tambura',
    tipo: 'gara',
    disciplina: 'skyrunning',
    titolo: 'Skyrace della Tambura',
    data: '2027-09-12',
    luogo: 'Vagli Sopra – Arnetola',
    percorso: 'tambura',
    livello: 'Solo per chi ha esperienza su terreno esposto',
    ritrovo: 'Dalle 6:30, Vagli Sopra',
    posti: 120,
    foto: 'sky-tambura-neve',
    sommario: 'Dal paese alla vetta della Tambura, poi giù per la Via Vandelli.',
    testo: [
      'La gara più tecnica del calendario. Da Vagli Sopra si sale alla Focolaccia, si prende la cresta fino ai 1890 metri della Tambura e si scende al passo. Da lì la Via Vandelli porta ad Arnetola.',
      'Il tratto in cresta è esposto. Per iscriversi servono esperienza documentata e certificato agonistico. In caso di maltempo si usa un percorso più basso.',
    ],
    distanze: [{ nome: 'Skyrace', percorso: 'tambura', partenza: '8:00', limite: '4 ore', quota: 35 }],
    programma: [['6:30', 'Apertura ritiro pettorali e controllo materiale'], ['7:40', 'Riunione tecnica'], ['8:00', 'Partenza'], ['12:00', 'Chiusura arrivo'], ['13:30', 'Premiazioni e pranzo']],
    portare: ['Casco nel tratto di cresta', 'Riserva d’acqua da un litro', 'Giacca impermeabile', 'Telo termico e fischietto', 'Telefono carico'],
    ristori: ['Passo della Focolaccia', 'Passo della Tambura', 'Arrivo'],
    punti: [{ nome: 'Vagli Sopra', km: 0 }, { nome: 'Passo della Tombaccia', km: 3.04, quota: 1360 }, { nome: 'Tambura', km: 7, quota: 1890 }, { nome: 'Passo della Tambura', km: 7.88, quota: 1622, destra: true }, { nome: 'Arnetola', km: 12.2 }],
  },
  {
    slug: 'vie-lunghe-sull-altissimo',
    tipo: 'evento',
    disciplina: 'arrampicata',
    titolo: 'Vie lunghe sull’Altissimo',
    data: '2027-10-10',
    luogo: 'Azzano',
    percorso: 'altissimo',
    livello: 'Per cordate autonome',
    ritrovo: 'Ore 7:00, Azzano',
    posti: 12,
    foto: 'climb-altissimo-pareti',
    sommario: 'Una giornata sulla parete sud, a cordate di due o tre.',
    testo: [
      'Ritrovo per chi è già autonomo su vie di più tiri. Le cordate e le vie si decidono insieme nei giorni prima, in base all’esperienza e al meteo.',
      'La parete è lunga, la roccia va controllata e le soste non sono sempre attrezzate. Serve saper rientrare da soli.',
    ],
    programma: [['7:00', 'Ritrovo, meteo e conferma delle cordate'], ['7:30', 'Avvicinamento'], ['9:00', 'In parete'], ['16:00', 'Orario massimo per l’uscita dalle vie'], ['18:00', 'Ritrovo ad Azzano']],
    portare: ['Casco', 'Due mezze corde', 'Serie di friend e nut', 'Materiale da sosta e da calata', 'Frontale'],
    punti: [{ nome: 'Altissimo', km: 2.6, quota: 1589 }],
  },
]

export const eventi = [...elenco].sort((a, b) => a.data.localeCompare(b.data))

const oggi = () => new Date().toLocaleDateString('sv-SE') // aaaa-mm-gg
export const prossimi = () => eventi.filter((e) => (e.fine || e.data) >= oggi())
export const getEvento = (slug) => eventi.find((e) => e.slug === slug)

const formato = (iso, opzioni) => new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', opzioni)
export const giorno = (e) => (e.fine ? `${+e.data.slice(8)}–${+e.fine.slice(8)}` : `${+e.data.slice(8)}`)
export const mese = (e) => formato(e.data, { month: 'long' })
export const anno = (e) => e.data.slice(0, 4)
export const settimana = (e) =>
  e.fine ? `${formato(e.data, { weekday: 'long' })} e ${formato(e.fine, { weekday: 'long' })}` : formato(e.data, { weekday: 'long' })
export const dataEstesa = (e) => `${settimana(e)} ${giorno(e)} ${mese(e)} ${anno(e)}`
