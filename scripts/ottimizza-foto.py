"""
Ottimizza una foto HD per il sito e aggiorna l'elenco immagini.

Uso (dalla cartella "sito"):
    python scripts/ottimizza-foto.py  "C:/percorso/FotoHD.jpg"  nome-breve  [--grande]

  nome-breve  minuscole e trattini, es. trek-pizzo-uccello
              Prefissi consigliati: hero-, sky-, trail-, climb-, trek-, env-, man-, gal-
  --grande    crea anche la versione 2400 px (per foto a tutto schermo)

Crea in public/img/:  nome-800.webp, nome-1600.webp, (nome-2400.webp), nome-lqip.webp
e rigenera src/data/images.js. Poi usa il nome nel codice, es. <Img name="trek-pizzo-uccello" />
oppure nelle gallerie di src/data/disciplines.js.

Richiede Pillow:  pip install pillow
"""
import os
import re
import sys

from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'img')


def optimize(src, name, big):
    if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', name):
        sys.exit('Il nome deve contenere solo lettere minuscole, numeri e trattini.')
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    widths = (800, 1600, 2400) if big else (800, 1600)
    for w in widths:
        r = im.copy()
        r.thumbnail((w, w * 2), Image.LANCZOS)
        r.save(os.path.join(OUT, f'{name}-{w}.webp'), 'WEBP', quality=80 if w < 2400 else 76, method=6)
    t = im.copy()
    t.thumbnail((24, 24))
    t.save(os.path.join(OUT, f'{name}-lqip.webp'), 'WEBP', quality=40)
    print(f'OK  {name}  ({im.size[0]}x{im.size[1]})')


def rebuild_manifest():
    found = {}
    for f in sorted(os.listdir(OUT)):
        m = re.fullmatch(r'(.+)-(800|1600|2400)\.webp', f)
        if m:
            found.setdefault(m.group(1), []).append(int(m.group(2)))
    lines = [
        '// Generato automaticamente: elenco immagini ottimizzate (WebP) in /public/img',
        '// w/h = proporzioni, sizes = larghezze disponibili',
        '// Per aggiungere foto: python scripts/ottimizza-foto.py <foto> <nome>',
        'export const images = {',
    ]
    for name, sizes in found.items():
        sizes.sort()
        with Image.open(os.path.join(OUT, f'{name}-{sizes[-1]}.webp')) as im:
            w, h = im.size
        lines.append(f"  '{name}': {{ w: {w}, h: {h}, sizes: {sizes} }},")
    lines.append('}')
    with open(os.path.join(ROOT, 'src', 'data', 'images.js'), 'w', encoding='utf8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print(f'images.js aggiornato ({len(found)} immagini)')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if len(args) == 2:
        optimize(args[0], args[1], '--grande' in sys.argv)
        rebuild_manifest()
    elif '--solo-elenco' in sys.argv:
        rebuild_manifest()
    else:
        print(__doc__)
