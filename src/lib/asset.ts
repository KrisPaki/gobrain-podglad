const WP_DIST = "/wp-content/themes/gobrain-faithful/dist/";
/** Ścieżka do pliku z folderu public/ z uwzględnieniem adresu bazowego (podgląd vs gobrain.pl). */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\/+/, "");
/** Zamienia stare ścieżki motywu WordPress (także w srcSet) na ścieżki z folderu public/. */
export const withBase = (s: string) => s.split(WP_DIST).join(import.meta.env.BASE_URL);
