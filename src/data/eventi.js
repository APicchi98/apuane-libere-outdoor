// ─────────────────────────────────────────────────────────────
//  USCITE SOCIALI
//  ⚠️ Le uscite qui sotto sono INVENTATE, servono da esempio.
//  Quando ci sono quelle vere: sostituiscile e metti `esempio = false`
//  per togliere gli avvisi dal sito.
//  Le gare invece sono vere e stanno in gare.js.
//
//  L'ordine nel file non conta: il sito mette tutto in ordine di data
//  e nasconde da solo gli appuntamenti già passati.
//  disciplina: uno slug di `discipline` in disciplines.js
//  percorso: un nome presente in percorsi.js
//  tecnica: grado CAI del terreno (T, E, EE, EEA); per l'arrampicata `grado` (es. '4a–6a')
//  fatica: da 1 a 5, facoltativa: se manca si calcola da km e dislivello
//  mappa: indirizzo o 'lat,lon' del ritrovo, per il pulsante "Ritrovo su Maps"
//  gpx: nome del file in public/gpx/ (es. 'pasquilio.gpx'), per il pulsante "Scarica il GPX"
//  racconto: dopo l'uscita, { testo: ['...'], foto: ['nome-foto'], partecipanti: 12 }
//  Guida completa: 0_Contesto/09_pubblicare_uscite.md
// ─────────────────────────────────────────────────────────────

import { gare } from './gare.js'

export const esempio = true

const uscite = [
  {
    slug: 'corsa-al-pasquilio',
    disciplina: 'trail-running',
    titolo: 'Corsa al Pasquilio',
    data: '2027-01-24',
    luogo: 'Seravezza',
    percorso: 'pasquilio',
    livello: 'Per chi corre già un’ora in salita',
    tecnica: 'E',
    ritrovo: 'Ore 8:30, Seravezza',
    mappa: 'Seravezza LU',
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
    disciplina: 'trekking',
    titolo: 'Da Levigliani a Mosceta',
    data: '2027-02-21',
    luogo: 'Levigliani',
    percorso: 'mosceta',
    livello: 'Escursionistico, adatto a chi comincia',
    tecnica: 'E',
    ritrovo: 'Ore 9:00, Levigliani',
    mappa: 'Levigliani, Stazzema LU',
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
    disciplina: 'arrampicata',
    titolo: 'Giornata al Procinto',
    data: '2027-03-13',
    luogo: 'Stazzema',
    percorso: 'procinto',
    livello: 'Aperto anche a chi non ha mai arrampicato',
    grado: 'dal 4a al 6a',
    ritrovo: 'Ore 9:00, Stazzema',
    mappa: 'Stazzema LU',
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
    slug: 'anello-del-forato',
    disciplina: 'trekking',
    titolo: 'Anello del Monte Forato',
    data: '2027-05-16',
    luogo: 'Cardoso',
    percorso: 'forato',
    livello: 'Per escursionisti allenati',
    tecnica: 'E',
    ritrovo: 'Ore 8:30, Cardoso',
    mappa: 'Cardoso, Stazzema LU',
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
    slug: 'notte-all-aronte',
    disciplina: 'trekking',
    titolo: 'Notte all’Aronte',
    data: '2027-07-10',
    fine: '2027-07-11',
    luogo: 'Vagli Sopra',
    percorso: 'aronte',
    livello: 'Per escursionisti esperti',
    tecnica: 'EE',
    ritrovo: 'Sabato ore 14:00, Vagli Sopra',
    mappa: 'Vagli Sopra LU',
    posti: 8,
    foto: 'trek-bivacco-aronte',
    sommario: 'Due giorni con notte in quota, al bivacco della Focolaccia.',
    testo: [
      'Si sale nel pomeriggio da Vagli Sopra al Passo della Focolaccia e si dorme al Bivacco Aronte, a 1.642 metri. La domenica sveglia prima dell’alba e discesa con calma.',
      'I posti sono pochi perché il bivacco è piccolo e resta aperto a tutti: se è già occupato si dorme fuori, quindi serve l’attrezzatura completa.',
    ],
    programma: [['Sab 14:00', 'Ritrovo e divisione del materiale comune'], ['Sab 14:30', 'Partenza'], ['Sab 18:30', 'Arrivo al bivacco e cena'], ['Dom 5:00', 'Alba dal passo'], ['Dom 12:00', 'Rientro a Vagli Sopra']],
    portare: ['Sacco a pelo e materassino', 'Frontale', 'Cena, colazione e pranzo', 'Acqua, almeno due litri e mezzo', 'Giacca calda e guscio'],
    punti: [{ nome: 'Vagli Sopra', km: 0 }, { nome: 'Passo della Tombaccia', km: 3.04, quota: 1360 }, { nome: 'Passo della Focolaccia', km: 6, quota: 1642 }],
  },
  {
    slug: 'vie-lunghe-sull-altissimo',
    disciplina: 'arrampicata',
    titolo: 'Vie lunghe sull’Altissimo',
    data: '2027-10-10',
    luogo: 'Azzano',
    percorso: 'altissimo',
    livello: 'Per cordate autonome',
    grado: 'IV–VI',
    ritrovo: 'Ore 7:00, Azzano',
    mappa: 'Azzano, Seravezza LU',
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

export const eventi = [...gare.map((g) => ({ ...g, tipo: 'gara' })), ...uscite.map((u) => ({ ...u, tipo: 'evento' }))].sort((a, b) => a.data.localeCompare(b.data))

const oggi = () => new Date().toLocaleDateString('sv-SE') // aaaa-mm-gg
export const prossimi = () => eventi.filter((e) => (e.fine || e.data) >= oggi())
// Uscite sociali già fatte, dalla più recente: restano nel calendario come archivio.
export const passate = () => eventi.filter((e) => e.tipo === 'evento' && (e.fine || e.data) < oggi()).reverse()
export const svolta = (e) => (e.fine || e.data) < oggi()
export const getEvento = (slug) => eventi.find((e) => e.slug === slug)

const formato = (iso, opzioni) => new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', opzioni)
export const giorno = (e) => (e.fine ? `${+e.data.slice(8)}–${+e.fine.slice(8)}` : `${+e.data.slice(8)}`)
export const mese = (e) => formato(e.data, { month: 'long' })
export const anno = (e) => e.data.slice(0, 4)
export const settimana = (e) =>
  e.fine ? `${formato(e.data, { weekday: 'long' })} e ${formato(e.fine, { weekday: 'long' })}` : formato(e.data, { weekday: 'long' })
export const dataEstesa = (e) => `${settimana(e)} ${giorno(e)} ${mese(e)} ${anno(e)}`
