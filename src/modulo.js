import { url } from './url.js'

// Modulo ufficiale in PDF con i campi (si rigenera con scripts/modulo-iscrizione.mjs).
export const moduloVuoto = url('/documenti/modulo-iscrizione.pdf')

const due = (n) => String(n).padStart(2, '0')

// Codice fiscale: 16 caratteri e lettera di controllo giusta.
export function codiceFiscaleValido(cf) {
  if (!/^[A-Z]{6}[\dLMNP-V]{2}[A-EHLMPRST][\dLMNP-V]{2}[A-Z][\dLMNP-V]{3}[A-Z]$/.test(cf)) return false
  const dispari = [1, 0, 5, 7, 9, 13, 15, 17, 19, 21, 2, 4, 18, 20, 11, 3, 6, 8, 12, 14, 16, 10, 22, 25, 24, 23]
  const valore = (c) => (/\d/.test(c) ? +c : c.charCodeAt(0) - 65)
  const somma = [...cf.slice(0, 15)].reduce((n, c, i) => n + (i % 2 ? valore(c) : dispari[valore(c)]), 0)
  return String.fromCharCode(65 + (somma % 26)) === cf[15]
}

export function anni(nascita, oggi = new Date()) {
  const [a, m, g] = nascita.split('-').map(Number)
  return oggi.getFullYear() - a - (oggi.getMonth() + 1 < m || (oggi.getMonth() + 1 === m && oggi.getDate() < g) ? 1 : 0)
}

// Riempie il PDF nel browser: i dati non escono dal dispositivo.
// Restituisce il file e `cambiati`, true se qualche carattere non esiste nel font ed è stato semplificato.
export async function compilaModulo(d, oggi = new Date()) {
  const [{ PDFDocument, PDFName, StandardFonts }, risposta] = await Promise.all([import('pdf-lib'), fetch(moduloVuoto)])
  if (!risposta.ok) throw new Error('Modulo non trovato')
  const pdf = await PDFDocument.load(await risposta.arrayBuffer())
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const form = pdf.getForm()

  let cambiati = false
  const ammessi = new Set(font.getCharacterSet())
  const pulito = (t) =>
    [...t.normalize('NFC')]
      .map((c) => {
        if (ammessi.has(c.codePointAt(0))) return c
        cambiati = true
        return [...c.normalize('NFD')].filter((x) => ammessi.has(x.codePointAt(0))).join('')
      })
      .join('')

  const nome = `${d.nome} ${d.cognome}`
  const [anno, mese, giorno] = d.nascita.split('-')
  const oggiG = due(oggi.getDate())
  const oggiM = due(oggi.getMonth() + 1)
  const oggiA = String(oggi.getFullYear())
  const valori = {
    data: `${oggiG}/${oggiM}/${oggiA}`,
    nome,
    nascita_giorno: giorno,
    nascita_mese: mese,
    nascita_anno: anno,
    nascita_luogo: d.nascitaLuogo,
    nascita_provincia: d.nascitaProvincia.toUpperCase(),
    comune: d.comune,
    provincia: d.provincia.toUpperCase(),
    via: d.via.replace(/^\s*via\s+/i, ''), // "Via" è già stampato
    civico: d.civico,
    localita: d.localita,
    cap: d.cap,
    cf: d.cf,
    telefono: d.telefono.replace(/^\s*(\+|00)39\s*/, ''), // il +39 è già stampato
    email: d.email,
    nome_statuto: nome,
    firma_giorno: oggiG,
    firma_mese: oggiM,
    firma_anno: oggiA,
  }
  for (const [chiave, grezzo] of Object.entries(valori)) {
    const testo = pulito(grezzo.trim())
    const campo = form.getTextField(chiave)
    const { width } = campo.acroField.getWidgets()[0].getRectangle()
    campo.setFontSize(Math.min(10, ((width - 4) / font.widthOfTextAtSize(testo || ' ', 1)) * 0.98))
    campo.setText(testo)
  }
  form.updateFieldAppearances(font)
  form.flatten() // testo fisso: si vede uguale in ogni lettore PDF
  // pdf-lib lascia nelle pagine i riferimenti ai campi tolti: via anche quelli.
  for (const p of pdf.getPages()) {
    const note = p.node.Annots()
    for (let i = (note?.size() ?? 0) - 1; i >= 0; i--) if (!pdf.context.lookup(note.get(i))) note.remove(i)
  }
  pdf.catalog.delete(PDFName.of('AcroForm'))
  return { file: new Blob([await pdf.save()], { type: 'application/pdf' }), cambiati }
}
