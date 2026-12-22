import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SITO è l'indirizzo completo, es. https://nome.github.io/repository/ (lo imposta il workflow di GitHub).
// Senza SITO il sito è costruito per stare alla radice del dominio.
const sito = process.env.SITO ? process.env.SITO.replace(/\/?$/, '/') : ''
const base = sito ? new URL(sito).pathname : '/'

// Politica di sicurezza: il sito carica solo risorse proprie, più lo script Umami se configurato.
const umami = (() => {
  try {
    return new URL(readFileSync('src/data/site.js', 'utf8').match(/scriptUrl: '([^']+)'/)[1]).origin
  } catch {
    return ''
  }
})()
// Umami Cloud invia i dati a un indirizzo diverso da quello dello script.
const umamiInvio = umami === 'https://cloud.umami.is' ? ' https://gateway.umami.is https://api-gateway.umami.dev' : ''
const csp = [
  "default-src 'self'",
  `script-src 'self' ${umami}`.trim(),
  `connect-src 'self' ${umami}${umamiInvio}`.trim(),
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const carica = (file) => import(pathToFileURL(resolve(file)).href)

const attr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Scheda dell'associazione per i motori di ricerca: solo dati già pubblici sul sito.
const scheda = (site) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    name: site.legalName,
    url: sito,
    logo: `${sito}apple-touch-icon.png`,
    image: `${sito}grafica/condivisione.jpg`,
    foundingDate: '2026-12-13',
    areaServed: 'Alpi Apuane',
    sport: ['Trail running', 'Trekking', 'Arrampicata', 'Alpinismo'],
    memberOf: { '@type': 'SportsOrganization', name: 'UISP, Unione Italiana Sport Per tutti' },
    ...(site.email && { email: site.email }),
    ...(site.codiceFiscale && { taxID: site.codiceFiscale }),
  })

// GitHub Pages non conosce le pagine interne: ne crea una copia per ogni indirizzo, con titolo e descrizione
// propri (servono alle anteprime dei link), più la pagina 404 e la sitemap. L'elenco è in src/data/pagine.js.
function pagineStatiche() {
  let uscita
  return {
    name: 'pagine-statiche',
    apply: 'build',
    configResolved: (c) => (uscita = resolve(c.root, c.build.outDir)),
    transformIndexHtml(html, { bundle }) {
      // il carattere si scarica subito: senza, le righe si spostano quando arriva
      const font = Object.keys(bundle || {}).find((f) => /overpass-latin-wght-normal.*\.woff2$/.test(f))
      if (font) html = html.replace('</title>', `</title>\n    <link rel="preload" as="font" type="font/woff2" href="${base}${font}" crossorigin />`)
      // in cima a <head>, così vale anche per gli script e i fogli di stile che seguono
      return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`)
    },
    async closeBundle() {
      if (!sito) return
      const { pagine, vecchi, nonTrovata, titoloPagina, trovaPagina } = await carica('src/data/pagine.js')
      const { site } = await carica('src/data/site.js')
      const modello = readFileSync(resolve(uscita, 'index.html'), 'utf8')
      const indirizzo = (percorso) => sito + (percorso ? `${percorso}/` : '')

      const metti = (html, cerca, valore) => {
        if (!cerca.test(html)) throw new Error(`index.html: manca ${cerca}`)
        return html.replace(cerca, (_, prima, dopo) => prima + attr(valore) + dopo)
      }
      const scrivi = (file, p) => {
        let html = modello
        html = metti(html, /(<title>)[^<]*(<\/title>)/, titoloPagina(p))
        html = metti(html, /(<meta name="description" content=")[^"]*(")/, p.descrizione)
        html = metti(html, /(<meta property="og:title" content=")[^"]*(")/, p.titolo || site.legalName)
        html = metti(html, /(<meta property="og:description" content=")[^"]*(")/, p.descrizione)
        html = metti(html, /(<meta property="og:url" content=")[^"]*(")/, indirizzo(p.percorso))
        html = metti(html, /(<meta property="og:image" content=")[^"]*(")/, `${sito}grafica/condivisione.jpg`)
        html = metti(html, /(<link rel="canonical" href=")[^"]*(")/, indirizzo(p.percorso))
        // il panorama serve subito solo in home e nella pagina 404
        if (p.percorso) html = html.replace(/\s*<link rel="preload"[^>]*catena\.svg" \/>/, '')
        const extra = p.nascosta ? '<meta name="robots" content="noindex" />' : p.percorso === '' ? `<script type="application/ld+json">${scheda(site)}</script>` : ''
        if (extra) html = html.replace('</head>', `  ${extra}\n  </head>`)
        const dove = resolve(uscita, file)
        mkdirSync(dirname(dove), { recursive: true })
        writeFileSync(dove, html)
      }

      for (const p of pagine) scrivi(p.percorso ? `${p.percorso}/index.html` : 'index.html', p)
      for (const v of vecchi) scrivi(`${v.percorso}/index.html`, trovaPagina(v.verso))
      scrivi('404.html', nonTrovata)

      const righe = pagine.filter((p) => !p.nascosta).map((p) => `  <url><loc>${indirizzo(p.percorso)}</loc></url>`)
      writeFileSync(
        resolve(uscita, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${righe.join('\n')}\n</urlset>\n`,
      )
    },
  }
}

// Un file .ics per ogni appuntamento, per "Salva in calendario" (vedi src/data/ics.js).
function fileCalendari() {
  const crea = async () => {
    const { daSalvare, fileCalendario } = await carica('src/data/ics.js')
    return daSalvare().map((e) => [`calendario/${e.slug}.ics`, fileCalendario(e, sito && `${sito}calendario/${e.slug}/`)])
  }
  return {
    name: 'file-calendari',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const nome = req.url.split('?')[0].slice(1)
        const trovato = nome.endsWith('.ics') && (await crea()).find(([file]) => file === nome)
        if (!trovato) return next()
        res.setHeader('Content-Type', 'text/calendar; charset=utf-8')
        res.end(trovato[1])
      })
    },
    async generateBundle() {
      for (const [fileName, source] of await crea()) this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), fileCalendari(), pagineStatiche()],
  build: {
    target: 'es2019',
    assetsInlineLimit: 0,
  },
})
