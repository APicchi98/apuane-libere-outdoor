import { images } from '../data/images.js'
import { url } from '../url.js'

// Immagine responsive con srcset WebP e segnaposto a bassa risoluzione.
export default function Img({ name, alt = '', sizes = '100vw', className = '', priority = false }) {
  const meta = images[name]
  if (!meta) return null
  return (
    <img
      src={url(`/img/${name}-1600.webp`)}
      srcSet={meta.sizes.map((s) => `${url(`/img/${name}-${s}.webp`)} ${s}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      width={meta.w}
      height={meta.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`img ${className}`}
      style={{ backgroundImage: `url(${url(`/img/${name}-lqip.webp`)})` }}
    />
  )
}
