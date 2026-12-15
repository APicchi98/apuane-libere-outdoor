// Indirizzo di un file in public/. Serve perché su GitHub Pages il sito sta in una sottocartella.
export const url = (percorso) => import.meta.env.BASE_URL + percorso.replace(/^\//, '')
