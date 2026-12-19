import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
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

// GitHub Pages non conosce le pagine interne: ne crea una copia per ogni indirizzo, più la pagina 404.
function pagineStatiche() {
  let uscita
  return {
    name: 'pagine-statiche',
    apply: 'build',
    configResolved: (c) => (uscita = resolve(c.root, c.build.outDir)),
    transformIndexHtml: (html) => {
      if (sito) html = html.replace(/content="[^"]*grafica\/anteprima\.jpg"/, `content="${sito}grafica/anteprima.jpg"`)
      // in cima a <head>, così vale anche per gli script e i fogli di stile che seguono
      return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`)
    },
    closeBundle() {
      if (!sito) return
      const slug = (file) => [...readFileSync(file, 'utf8').matchAll(/^\s+slug: '([^']+)'/gm)].map((m) => m[1])
      const pagine = [
        'calendario',
        // 'merchandising', nascosto per ora
        'contatti',
        'record',
        'ideali',
        'associati',
        'privacy',
        'cookie',
        'note-legali',
        ...slug('src/data/disciplines.js'),
        // vecchi indirizzi delle discipline: l'app li porta alla sezione giusta
        'trail-running',
        'skyrunning',
        'trekking',
        'arrampicata',
        ...[...slug('src/data/gare.js'), ...slug('src/data/eventi.js')].map((s) => `calendario/${s}`),
      ]
      for (const file of [...pagine.map((p) => `${p}/index.html`), '404.html']) {
        const dove = resolve(uscita, file)
        mkdirSync(dirname(dove), { recursive: true })
        copyFileSync(resolve(uscita, 'index.html'), dove)
      }
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), pagineStatiche()],
  build: {
    target: 'es2019',
    assetsInlineLimit: 0,
  },
})
