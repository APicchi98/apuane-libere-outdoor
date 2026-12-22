// Crea public/documenti/modulo-iscrizione.pdf dal modulo Word ufficiale (../Documenti/modulo-iscrizione.docx):
// lo converte con Word, lo porta in A4 e aggiunge i campi da compilare sopra le righe vuote. Il testo non cambia.
//   node scripts/modulo-iscrizione.mjs
// Se nel Word si spostano le righe, vanno aggiornate le posizioni in `campi` (punti PDF, foglio Letter di Word, y dal basso).
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { PDFDocument, PDFHexString, PDFName, StandardFonts } from 'pdf-lib'

const word = resolve('../Documenti/modulo-iscrizione.docx')
const uscita = resolve('public/documenti/modulo-iscrizione.pdf')

// [nome, pagina, x inizio, x fine, y della riga, etichetta, caratteri massimi]
const campi = [
  ['data', 0, 116, 217, 612.6, 'Data della richiesta'],
  ['nome', 0, 182, 412, 582.8, 'Nome e cognome'],
  ['nascita_giorno', 0, 452, 474, 582.8, 'Giorno di nascita', 2],
  ['nascita_mese', 0, 484, 506.5, 582.8, 'Mese di nascita', 2],
  ['nascita_anno', 0, 511, 554, 582.8, 'Anno di nascita', 4],
  ['nascita_luogo', 0, 64, 239, 562.5, 'Luogo di nascita'],
  ['nascita_provincia', 0, 245, 267, 562.5, 'Provincia di nascita (sigla)', 2],
  ['comune', 0, 333.5, 508.5, 562.5, 'Comune di residenza'],
  ['provincia', 0, 514.5, 536.5, 562.5, 'Provincia di residenza (sigla)', 2],
  ['via', 0, 73, 286.5, 542.5, 'Via'],
  ['civico', 0, 308, 341, 542.5, 'Numero civico'],
  ['localita', 0, 373, 553.5, 542.5, 'Località'],
  ['cap', 0, 75, 162.5, 522.2, 'CAP', 5],
  ['cf', 0, 121.5, 252.5, 502, 'Codice fiscale', 16],
  ['telefono', 0, 291.5, 401, 502, 'Telefono'],
  ['email', 0, 436, 551, 502, 'Email'],
  ['nome_statuto', 0, 199, 437.5, 409.1, 'Nome e cognome'],
  ['firma_giorno', 1, 56.5, 80.5, 344.4, 'Giorno della firma', 2],
  ['firma_mese', 1, 85, 109, 344.4, 'Mese della firma', 2],
  ['firma_anno', 1, 113.8, 161.5, 344.4, 'Anno della firma', 4],
]

const provvisorio = join(mkdtempSync(join(tmpdir(), 'modulo-')), 'modulo.pdf')
const ps = `
$w = New-Object -ComObject Word.Application; $w.Visible = $false; $w.DisplayAlerts = 0
try { $d = $w.Documents.Open($env:MODULO_WORD, $false, $true); $d.ExportAsFixedFormat($env:MODULO_PDF, 17); $d.Close(0) } finally { $w.Quit() }`
execFileSync('powershell', ['-NoProfile', '-Command', ps], { env: { ...process.env, MODULO_WORD: word, MODULO_PDF: provvisorio }, stdio: 'inherit' })

const pdf = await PDFDocument.load(readFileSync(provvisorio))
if (pdf.getPageCount() !== 2) throw new Error('Il modulo non è più di due pagine: ricontrolla le posizioni dei campi.')
const font = await pdf.embedFont(StandardFonts.Helvetica)
const form = pdf.getForm()

// Da Letter ad A4: stessa impaginazione, ridotta del 3% e centrata in altezza.
const [L, H] = [595.28, 841.89]
const k = L / pdf.getPage(0).getWidth()
for (const p of pdf.getPages()) {
  const alto = p.getHeight() * k
  p.scale(k, k)
  p.setMediaBox(0, (alto - H) / 2, L, H)
  p.setCropBox(0, (alto - H) / 2, L, H)
}

for (const [nome, pagina, x1, x2, y, etichetta, massimo] of campi) {
  const c = form.createTextField(nome)
  if (massimo) c.setMaxLength(massimo)
  c.addToPage(pdf.getPage(pagina), { x: x1 * k, y: (y + 0.6) * k, width: (x2 - x1) * k, height: 13.5 * k, borderWidth: 0, font })
  c.setFontSize(massimo ? 10 : 0) // 0 = si adatta alla lunghezza
  c.acroField.dict.set(PDFName.of('TU'), PDFHexString.fromText(etichetta))
}
form.updateFieldAppearances(font)

pdf.setTitle('Richiesta ammissione socio/socia - Apuane Libere Outdoor ASD', { showInWindowTitleBar: true })
pdf.setAuthor('Apuane Libere Outdoor ASD')
pdf.setLanguage('it-IT')
writeFileSync(uscita, await pdf.save())
console.log('Creato', uscita)
