import { useEffect } from 'react'

// Animazioni legate allo scorrimento. Lavora su attributi data-*, che React non tocca.
// Se il browser non le supporta o la persona ha chiesto meno movimento, tutto resta visibile da subito.

// Blocchi che salgono appena quando entrano nello schermo.
const blocchi = [
  '.porte > li',
  '.gare-uisp',
  '.schede > li',
  '.presenta > *',
  '.passi-casa > li',
  '.chiusura__riga > *',
  '.attivita > li',
  '.galleria figure',
  '.elenco > div',
  '.passi > li',
  '.riquadro',
  '.tessera > *',
  '.coperture > li',
  '.nota',
  '.invito__riga > *',
].join(',')

// Profili altimetrici: si disegnano dalla partenza all'arrivo.
const disegni = '.profilo, .voce .profilino, .scheda .profilino'

export default function useRivela(pathname) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const main = document.getElementById('contenuto')
    const sotto = (el) => el.getBoundingClientRect().top > innerHeight * 0.92
    const attesa = new Set()

    const osserva = new IntersectionObserver(
      (voci) => {
        let n = 0
        for (const { target: el, isIntersecting, boundingClientRect: r } of voci) {
          const passato = !isIntersecting && r.bottom < 0
          if (!isIntersecting && !passato) continue
          osserva.unobserve(el)
          attesa.delete(el)
          if (passato) delete el.dataset.anima
          else {
            // quelli che entrano insieme partono uno dopo l'altro
            el.style.setProperty('--ritardo', `${Math.min(n++, 5) * 70}ms`)
            el.dataset.anima += '-via'
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const prepara = (el, tipo) => {
      el.dataset.anima = tipo
      attesa.add(el)
      osserva.observe(el)
    }

    // Quello che si vede già all'apertura resta fermo, tranne i profili.
    main.querySelectorAll(blocchi).forEach((el) => sotto(el) && prepara(el, 'sale'))
    main.querySelectorAll(disegni).forEach((el) => prepara(el, 'disegna'))

    // Finita l'animazione si toglie tutto: non restano stili che disturbano i passaggi del mouse.
    const fine = (e) => {
      if (e.target.dataset?.anima === 'sale-via') delete e.target.dataset.anima
    }
    main.addEventListener('animationend', fine)
    return () => {
      osserva.disconnect()
      main.removeEventListener('animationend', fine)
      attesa.forEach((el) => delete el.dataset.anima)
    }
  }, [pathname])
}
