"""
Disegna le curve di livello decorative del sito (public/grafica/curve.svg e curve-scure.svg).

Uso (dalla cartella "Sito"):  python scripts/curve-di-livello.py

Un rilievo inventato (creste e cime come sulle Apuane) tagliato a quote regolari.
L'opacità si decide nel CSS (classi .curve e .curve-foto).
Richiede numpy e matplotlib.
"""
import os

import matplotlib

matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1600, 1000
rng = np.random.default_rng(13122026)

x = np.linspace(0, W, 400)
y = np.linspace(0, H, 250)
X, Y = np.meshgrid(x, y)
Z = np.zeros_like(X)

# Cime: gaussiane allungate, orientate come una catena da nord-ovest a sud-est.
for _ in range(28):
    cx, cy = rng.uniform(-100, W + 100), rng.uniform(-100, H + 100)
    sx, sy = rng.uniform(110, 280), rng.uniform(60, 150)
    a = rng.uniform(-0.9, -0.3)
    dx, dy = X - cx, Y - cy
    u = dx * np.cos(a) - dy * np.sin(a)
    v = dx * np.sin(a) + dy * np.cos(a)
    Z += rng.uniform(0.45, 0.9) * np.exp(-(u**2 / (2 * sx**2) + v**2 / (2 * sy**2)))
# Un po' di rugosità per linee meno perfette.
Z += 0.03 * np.sin(X / 37 + np.cos(Y / 53) * 2) * np.cos(Y / 41)

livelli = np.linspace(Z.min() + 0.04, Z.max() - 0.02, 26)
fig = plt.figure()
cs = plt.contour(X, Y, Z, levels=livelli)


def d(v):
    v = v[:: max(1, len(v) // 160)] if len(v) > 320 else v
    return 'M' + 'L'.join(f'{px:.0f} {py:.0f}' for px, py in v)


tracce = []
for i, segs in enumerate(cs.allsegs):
    for seg in segs:
        if len(seg) < 8:
            continue
        maestra = i % 5 == 4
        spessa = ' stroke-width="2.2"' if maestra else ''
        tracce.append(f'<path d="{d(seg)}"{spessa}/>')
plt.close(fig)

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
    '<g fill="none" stroke="#fff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'
    + ''.join(tracce)
    + '</g></svg>'
)
# Due copie: bianca (sopra le foto) e marrone (sui fondi chiari).
for nome, colore in (('curve.svg', '#fff'), ('curve-scure.svg', '#37290c')):
    out = os.path.join(ROOT, 'public', 'grafica', nome)
    open(out, 'w', encoding='utf8').write(svg.replace('#fff', colore))
    print(out, f'{len(svg) // 1024} KB', len(tracce), 'linee')
