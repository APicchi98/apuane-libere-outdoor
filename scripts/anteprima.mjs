// Immagine che compare quando si condivide il sito (WhatsApp, social): public/grafica/condivisione.jpg, 1200 x 630.
// Uso, dalla cartella Sito:  node scripts/anteprima.mjs
// Servono Microsoft Edge e Python con Pillow.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { vette } from '../src/data/rilievi.js'

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const file = (p) => pathToFileURL(resolve(p)).href
const cima = Math.max(...vette.map((v) => v.quota))
const largo = 1370 // larghezza del panorama: esce un po' dai bordi
const sx = -120
const k = largo / 2400
const terra = 630 - 408 * k + 26
const mostra = ['Pizzo d’Uccello', 'Pisanino', 'Tambura', 'Altissimo', 'Pania della Croce']

const etichette = vette
  .filter((v) => mostra.includes(v.nome))
  .map((v) => {
    const x = sx + v.x * k
    const y = terra + v.y * k
    const su = v.fila === 0 && v.lato === 'l' ? 384 : 330 // Pizzo d'Uccello più in basso: è vicino al Pisanino
    return `<i style="left:${x}px;top:${su}px;height:${y - su - 3}px"></i>
      <p class="${v.lato}" style="${v.lato === 'l' ? `right:${1200 - x + 9}px` : `left:${x + 9}px`};top:${su - 4}px">${v.nome}<br><b${v.quota === cima ? ' class="cima"' : ''}>${v.quota.toLocaleString('it-IT', { useGrouping: 'always' })} m</b></p>`
  })
  .join('')

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:O;src:url(${file('node_modules/@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:Punto;src:local('Segoe UI');unicode-range:U+00B7}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#11c5c6;color:#37290c;font-family:Punto,O,sans-serif}
.stemma{position:absolute;left:56px;top:44px;height:218px}
h1{position:absolute;left:290px;top:62px;font-size:70px;font-weight:800;line-height:1.04;letter-spacing:-.035em}
mark{padding:0 .12em;color:inherit;background:linear-gradient(#f7d608,#f7d608) 0 .1em/100% 1em no-repeat}
.sotto{position:absolute;left:292px;top:228px;font-size:27px;font-weight:600}
.catena{position:absolute;left:${sx}px;top:${terra}px;width:${largo}px}
i{position:absolute;border-left:1.5px solid #37290c}
p{position:absolute;font-size:19px;font-weight:700;line-height:1.2;white-space:nowrap}
p.l{text-align:right} p b{font-weight:500} .cima{padding:1px 5px 0;background:#f7d608;border-radius:3px;font-weight:700}
</style>
<img class="stemma" src="${file('public/grafica/stemma.webp')}">
<h1>Corsa, trekking e alpinismo<br>sulle <mark>Alpi Apuane</mark>.</h1>
<div class="sotto">Apuane Libere Outdoor ASD · Affiliata UISP</div>
<img class="catena" src="${file('public/grafica/catena.svg')}">${etichette}`

const lavoro = mkdtempSync(join(tmpdir(), 'anteprima-'))
const png = join(lavoro, 'a.png')
writeFileSync(join(lavoro, 'a.html'), html)
execFileSync(edge, ['--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', `--user-data-dir=${join(lavoro, 'edge')}`, '--window-size=1200,630', `--screenshot=${png}`, pathToFileURL(join(lavoro, 'a.html')).href], { stdio: 'ignore' })
// Edge a volte finisce in ritardo
for (let i = 0; i < 40 && !existsSync(png); i++) await new Promise((r) => setTimeout(r, 500))
execFileSync('python', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=88,optimize=True,progressive=True)', png, resolve('public/grafica/condivisione.jpg')])
await new Promise((r) => setTimeout(r, 1000))
try {
  rmSync(lavoro, { recursive: true, force: true })
} catch {
  // Edge tiene ancora aperti dei file: la cartella temporanea resta, non fa danni.
}
console.log('Fatto: public/grafica/condivisione.jpg')
