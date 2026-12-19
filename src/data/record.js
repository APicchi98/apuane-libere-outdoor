// ─────────────────────────────────────────────────────────────
//  RECORD
//  FKT (Fastest Known Time) ufficiali sulle Apuane, da fastestknowntime.com,
//  e i migliori tempi dei nostri soci.
//
//  `fkt`: dati della pagina ufficiale, controllati il giorno in `controlloFkt`.
//    stile: 'supported' (con assistenza), 'self' (in autosufficienza), 'unsupported' (senza assistenza)
//    chi: 'uomini', 'donne' o 'misto'
//  `soci`: tempi dei soci sullo stesso percorso. Lista vuota = non compare nulla.
//    { nome: 'Nome Cognome', tempo: '9h 12m', data: '2027-06-20', stile: 'supported', link: 'https://www.strava.com/...' }
//    Pubblica il nome solo con il consenso del socio.
//  Per un percorso nostro, senza FKT ufficiale, togli `fkt` e lascia solo `soci`.
// ─────────────────────────────────────────────────────────────

export const controlloFkt = '19 dicembre 2026'

export const stili = { supported: 'con assistenza', self: 'in autosufficienza', unsupported: 'senza assistenza' }
export const categorie = { uomini: 'Uomini', donne: 'Donne', misto: 'Misto' }

export const percorsiRecord = [
  {
    id: 'gtaa',
    nome: 'Grande Traversata delle Alpi Apuane',
    sigla: 'GTAA',
    km: 53,
    su: 5074,
    da: 'Torcigliano',
    a: 'Vinca',
    testo: 'Tutta la catena da sud a nord sui sentieri principali, passando per il Matanna e la Pania della Croce. Vale in entrambe le direzioni.',
    fkt: {
      url: 'https://fastestknowntime.com/route/gtaa-grande-traversata-delle-alpi-apuane-italy',
      record: [
        { chi: 'uomini', stile: 'supported', nome: 'Alberto Canessa', tempo: '10h 56m 00s', data: '2020-06-20' },
        { chi: 'uomini', stile: 'unsupported', nome: 'Lapo Mori', tempo: '17h 57m 38s', data: '2019-12-22' },
        { chi: 'donne', stile: 'supported', nome: 'Marta Crivellaro', tempo: '17h 21m 54s', data: '2026-06-20' },
      ],
    },
    soci: [],
  },
  {
    id: 'taa',
    nome: 'Traversata integrale delle Alpi Apuane',
    sigla: 'TAA',
    km: 53,
    su: 4011,
    da: 'Passo Luce',
    a: 'Campocecina',
    testo: 'L’altra traversata integrale della catena, con arrivo sopra Carrara. Sulla pagina ufficiale c’è la traccia GPX.',
    fkt: {
      url: 'https://fastestknowntime.com/route/taa-traversata-integrale-alpi-apuane-italy',
      record: [
        { chi: 'uomini', stile: 'unsupported', nome: 'Michele Mangia e Marco Antonio Gabriele Mangia', tempo: '17h 19m 01s', data: '2023-08-19' },
      ],
    },
    soci: [],
  },
  {
    id: 'sav',
    nome: 'Sentiero Alta Versilia',
    sigla: 'SAV',
    km: 49.9,
    su: 2600,
    da: 'Seravezza',
    a: 'Seravezza',
    testo: 'Anello dei borghi dell’Alta Versilia, quasi tutto su mulattiere, con partenza da Piazza Carducci.',
    fkt: {
      url: 'https://fastestknowntime.com/route/sav-sentiero-alta-versilia-italy',
      record: [
        { chi: 'uomini', stile: 'unsupported', nome: 'Christoph Mackinger', tempo: '6h 26m 37s', data: '2025-04-02' },
        { chi: 'uomini', stile: 'supported', nome: 'Christoph Mackinger', tempo: '6h 58m 41s', data: '2024-03-15' },
        { chi: 'donne', stile: 'unsupported', nome: 'Carina Mackinger', tempo: '8h 32m 16s', data: '2024-03-08' },
      ],
    },
    soci: [],
  },
]
