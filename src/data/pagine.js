// ─────────────────────────────────────────────────────────────
//  ELENCO DELLE PAGINE
//  Titolo e descrizione di ogni indirizzo: li usano il browser, Google e
//  le anteprime dei link su WhatsApp e social. Da qui nascono anche le copie
//  statiche per GitHub Pages e la sitemap (vedi vite.config.js).
//  Se aggiungi una pagina, aggiungila anche qui.
// ─────────────────────────────────────────────────────────────

import { sezioni } from './disciplines.js'
import { dataEstesa, esempio, eventi } from './eventi.js'

const nome = 'Apuane Libere Outdoor ASD'
export const titoloHome = `${nome} · Corsa, trekking e alpinismo sulle Alpi Apuane`

// `percorso` senza barre all'inizio e alla fine. `nascosta: true` = fuori dai motori di ricerca.
export const pagine = [
  {
    percorso: '',
    descrizione: `${nome}: corsa in montagna, trekking, arrampicata e alpinismo sulle Alpi Apuane. Affiliata UISP, partecipiamo alle gare.`,
  },
  ...sezioni.map((d) => ({
    percorso: d.slug,
    titolo: `${d.name}: ${d.elenco.join(', ').toLowerCase()}`,
    descrizione: `${d.famiglia} sulle Alpi Apuane con ${nome}. ${d.short}`,
  })),
  { percorso: 'calendario', titolo: 'Calendario', descrizione: 'Le gare a cui partecipiamo e le uscite sociali sulle Alpi Apuane, in ordine di data.' },
  ...eventi.map((e) => ({
    percorso: `calendario/${e.slug}`,
    titolo: e.titolo,
    descrizione: `${e.titolo}, ${dataEstesa(e)}, ${e.luogo}. ${e.sommario}`,
    // Finché le uscite sono inventate restano fuori dai motori di ricerca.
    nascosta: esempio && e.tipo === 'evento',
  })),
  { percorso: 'record', titolo: 'Record', descrizione: 'Gli FKT delle Alpi Apuane, i tempi più veloci conosciuti sulle grandi traversate, e i record dei nostri soci.' },
  { percorso: 'ideali', titolo: 'Chi siamo', descrizione: 'Sport in montagna e tutela delle Alpi Apuane: chi siamo e in cosa crede Apuane Libere Outdoor.' },
  { percorso: 'associati', titolo: 'Diventa socio', descrizione: `Come iscriversi ad ${nome}: richiesta, quota e certificato medico. Una sola tessera UISP per uscite e gare.` },
  { percorso: 'contatti', titolo: 'Contatti', descrizione: `Contatti, dati dell’associazione, tessera e assicurazione di ${nome}.` },
  { percorso: 'privacy', titolo: 'Informativa privacy', descrizione: `Come ${nome} tratta i dati personali (Reg. UE 2016/679).` },
  { percorso: 'cookie', titolo: 'Cookie', descrizione: 'Questo sito non usa cookie di profilazione né di terze parti.' },
  { percorso: 'note-legali', titolo: 'Note legali', descrizione: 'Titolare del sito, condizioni d’uso, responsabilità, diritti d’autore e crediti.' },
  // Merchandising è nascosta per ora: per mostrarla togli il commento.
  // { percorso: 'merchandising', titolo: 'Merchandising', descrizione: `Maglie, accessori da arrampicata, borraccia e adesivi di ${nome}.` },
]

// Vecchi indirizzi delle discipline: l'app li porta alla sezione giusta.
export const vecchi = sezioni.flatMap((s) => s.vecchi.map((v) => ({ percorso: v, verso: s.slug })))

export const nonTrovata = { titolo: 'Pagina non trovata', descrizione: pagine[0].descrizione, nascosta: true }
export const titoloPagina = (p) => (p.titolo ? `${p.titolo} · ${nome}` : titoloHome)
export const trovaPagina = (pathname) => pagine.find((p) => p.percorso === pathname.replace(/^\/+|\/+$/g, '')) || nonTrovata
