// "Salva in calendario": file .ics (iPhone, Mac, Outlook) e link per Google Calendar.
// I file li crea vite.config.js, uno per appuntamento: /calendario/<slug>.ics
// Le gare durano tutto il giorno; le uscite partono dall'ora scritta in `ritrovo` e finiscono all'ultima del programma.

import { esempio, eventi } from './eventi.js'

// Le uscite inventate non si salvano nel calendario di nessuno.
export const salvabile = (e) => e.tipo === 'gara' || !esempio
export const daSalvare = () => eventi.filter(salvabile)

const compatta = (iso) => iso.replace(/-/g, '')
const giornoDopo = (iso) => {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}

// Ora italiana → UTC, tenendo conto dell'ora legale.
function utc(iso, ora) {
  const finto = new Date(`${iso}T${ora}:00Z`)
  const roma = new Date(`${finto.toLocaleString('sv-SE', { timeZone: 'Europe/Rome' }).replace(' ', 'T')}Z`)
  return `${new Date(2 * finto - roma).toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`
}

const trovaOra = (t) => t?.match(/(\d{1,2}):(\d{2})/)?.slice(1).join(':').padStart(5, '0')

function periodo(e) {
  const ultimo = e.fine || e.data
  const inizio = trovaOra(e.ritrovo)
  const fine = trovaOra(e.programma?.slice(-1)[0]?.[0])
  if (inizio && fine && `${ultimo}${fine}` > `${e.data}${inizio}`) return { da: utc(e.data, inizio), a: utc(ultimo, fine), giornata: false }
  return { da: compatta(e.data), a: compatta(giornoDopo(ultimo)), giornata: true }
}

const titolo = (e) => `${e.titolo}${e.daConfermare ? ' (data da confermare)' : ''}`
const luogo = (e) => e.mappa || e.luogo
const testo = (e, pagina) =>
  [
    e.sommario,
    e.ritrovo && `Ritrovo: ${e.ritrovo}.`,
    e.daConfermare && 'La data non è ancora confermata: controlla sul sito della gara.',
    e.sito && `Sito della gara: ${e.sito}`,
    pagina && `Apuane Libere Outdoor: ${pagina}`,
  ]
    .filter(Boolean)
    .join('\n')

const scappa = (t) => t.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')

// Le righe di un .ics non superano 75 byte: le altre continuano a capo con uno spazio.
function piega(riga) {
  const righe = ['']
  let byte = 0
  for (const c of riga) {
    const n = new TextEncoder().encode(c).length
    if (byte + n > 74) {
      righe.push(' ')
      byte = 1
    }
    righe[righe.length - 1] += c
    byte += n
  }
  return righe.join('\r\n')
}

export function fileCalendario(e, pagina, adesso = new Date()) {
  const { da, a, giornata } = periodo(e)
  const tipo = giornata ? ';VALUE=DATE' : ''
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Apuane Libere Outdoor ASD//Calendario//IT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.slug}-${e.data.slice(0, 4)}@apuane-libere-outdoor`,
    `DTSTAMP:${adesso.toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`,
    `DTSTART${tipo}:${da}`,
    `DTEND${tipo}:${a}`,
    `SUMMARY:${scappa(titolo(e))}`,
    `LOCATION:${scappa(luogo(e))}`,
    `DESCRIPTION:${scappa(testo(e, pagina))}`,
    ...(pagina ? [`URL:${pagina}`] : []),
    `STATUS:${e.daConfermare ? 'TENTATIVE' : 'CONFIRMED'}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]
    .map(piega)
    .join('\r\n')
}

export function linkGoogle(e, pagina) {
  const { da, a } = periodo(e)
  const dati = new URLSearchParams({ action: 'TEMPLATE', text: titolo(e), dates: `${da}/${a}`, location: luogo(e), details: testo(e, pagina), ctz: 'Europe/Rome' })
  return `https://calendar.google.com/calendar/render?${dati}`
}
