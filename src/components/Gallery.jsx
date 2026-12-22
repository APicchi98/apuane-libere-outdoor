import { useEffect, useRef, useState } from 'react'
import Img from './Img.jsx'
import { Icon } from './Graphics.jsx'
import { images } from '../data/images.js'
import { site } from '../data/site.js'
import { url } from '../url.js'

const autore = (name) => site.autoriFoto[name] || site.fotografo
const rapporto = (name) => images[name].w / images[name].h

// Galleria a righe: le foto non vengono mai tagliate. Un clic le apre a tutto schermo.
export default function Gallery({ items }) {
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const touchX = useRef(null)
  const open = index !== null
  const go = (d) => setIndex((i) => (i + d + items.length) % items.length)

  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal()
  }, [open])

  return (
    <>
      <div className="galleria">
        {items.map((it, i) => {
          return (
            <figure key={it.name} style={{ '--r': rapporto(it.name) }}>
              <button onClick={() => setIndex(i)} aria-label={`Ingrandisci: ${it.caption}`}>
                <Img name={it.name} alt={it.caption} sizes="(max-width: 700px) 100vw, 45vw" />
              </button>
              <figcaption>{it.caption}</figcaption>
            </figure>
          )
        })}
      </div>

      <dialog
        ref={dialog}
        className="visore"
        aria-label="Foto a tutto schermo"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        }}
      >
        {open && (
          <>
            <div className="visore__spazio">
              {/* il riquadro è grande quanto la foto, così la firma resta sempre sull'immagine */}
              <div key={items[index].name} className="visore__foto" style={{ '--r': rapporto(items[index].name) }}>
                <Img name={items[index].name} alt={items[index].caption} priority />
                <p className="visore__firma">
                  <img src={url('/grafica/stemma.webp')} alt="Apuane Libere Outdoor" width="586" height="640" />
                  {autore(items[index].name) && <span>Foto di {autore(items[index].name)}</span>}
                </p>
              </div>
            </div>
            <div className="visore__barra">
              <p>{items[index].caption}</p>
              <button onClick={() => go(-1)} aria-label="Foto precedente">
                <Icon name="left" />
              </button>
              <button onClick={() => go(1)} aria-label="Foto successiva">
                <Icon name="right" />
              </button>
              <button onClick={() => dialog.current.close()} aria-label="Chiudi">
                <Icon name="close" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
