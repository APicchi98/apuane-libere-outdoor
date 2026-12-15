import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SITO è l'indirizzo completo, es. https://nome.github.io/repository/ (lo imposta il workflow di GitHub).
// Senza SITO il sito è costruito per stare alla radice del dominio.
const sito = process.env.SITO ? process.env.SITO.replace(/\/?$/, '/') : ''
const base = sito ? new URL(sito).pathname : '/'

// GitHub Pages non conosce le pagine interne: ne crea una copia per ogni indirizzo, più la pagina 404.
function pagineStatiche() {
  let uscita
  return {
    name: 'pagine-statiche',
    apply: 'build',
    configResolved: (c) => (uscita = resolve(c.root, c.build.outDir)),
    transformIndexHtml: (html) => (sito ? html.replace(/content="[^"]*grafica\/anteprima\.jpg"/, `content="${sito}grafica/anteprima.jpg"`) : html),
    closeBundle() {
      if (!sito) return
      const slug = (file) => [...readFileSync(file, 'utf8').matchAll(/^\s+slug: '([^']+)'/gm)].map((m) => m[1])
      const pagine = [
        'calendario',
        'merchandising',
        'contatti',
        'ideali',
        'associati',
        ...slug('src/data/disciplines.js'),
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
