// Docelowe adresy na gobrain.pl. Zachowujemy stare adresy, żeby nie stracić pozycji w Google.
export const BLOG_IDS: Record<string, string> = {
  "16443": "prasa-why-story-2021",
  "16441": "prasa-artykul-naukowy",
  "16439": "czym-sa-zaburzenia-capd",
  "1933": "capd-dobrze-slyszy-zle-przetwarza",
  "1927": "szkola-podstawowa-z-gobrain",
  "1921": "pomysly-na-zabawy-z-dzieckiem",
  "1915": "dysleksja-i-gobrain",
  "1908": "przedszkole-z-gobrain",
  "1903": "czym-jest-adhd",
};
export const PROGRAM_PATHS: Record<string, string> = {
  "product/zabawy-logopedyczne-01": "zabawy-logopedyczne-01",
  "product/zabawy-logopedyczne-gloski-ciszace": "gloski-ciszace-01",
  "product/zabawy-logopedyczne-zestaw-02": "gloski-ciszace-02",
  "product/zestaw-gier-logopedycznych-gloski-kr-i-gr": "gloski-kr-gr",
  "product/zestaw-gier-logopedycznych-gloski-pr-i-br": "gloski-pr-br",
  "product/zestaw-gier-logopedycznych-gloski-tr-i-dr": "gloski-tr-dr",
  "product/zabawy-logopedyczne-gloski-miekkie": "gloski-miekkie",
  "product/szereg-szumiacy-gloska-sz": "szereg-szumiacy-sz",
  "pegobrain/szereg_szumiacy_cz": "szereg-szumiacy-cz",
  "pegobrain/szereg_szumiacy_rz": "szereg-szumiacy-rz",
  "product/samogloski-a-o-e-u-i-y": "literki-a-o-e-u-i-y",
  "product/literki-t-i-d": "literki-t-d",
  "product/spolgloski-p-i-b": "literki-p-b",
  "product/literki-m-i-n": "literki-m-n",
  "product/spolgloski-k-g-h": "literki-k-g-h",
  "product/spolgloski-l-r-j": "literki-l-r-j",
  "product/literki-w-i-f": "literki-w-f",
  "product/literki-c-s-z": "literki-c-s-z",
  "product/kreatywny-brzdac-zestaw-01": "kreatywny-brzdac-01",
  "product/kreatywny-brzdac-zestaw-02": "kreatywny-brzdac-02",
  "product/pamiec-i-koncentracja-zestaw-01": "pamiec-i-koncentracja-01",
  "product/mala-matematyka-zestaw-01": "mala-matematyka-01",
};
const blogBySlug = Object.fromEntries(Object.entries(BLOG_IDS).map(([id, s]) => [s, id]));
const programBySlug = Object.fromEntries(Object.entries(PROGRAM_PATHS).map(([p, s]) => [s, p]));
const programByBase = Object.fromEntries(Object.entries(PROGRAM_PATHS).map(([p, s]) => [p.split("/")[1], s]));

/** Stare adresy stron: nowa ścieżka w kodzie → adres docelowy na gobrain.pl */
export const PAGE_PATHS: Record<string, string> = {
  "/its-school": "/its-preschool",
  "/karta-mowy": "/kartamowy",
  "/programy-edukacyjne": "/pegobrain",
  "/faq": "/pytania_faq",
};
export function blogSlugFromParam(param?: string) { return (param && BLOG_IDS[param]) || param; }
export function programSlugFromParam(param: string) { return programByBase[param] || param; }
export function legacyHref(href: string): string {
  const [path, hash] = href.split("#");
  let out = PAGE_PATHS[path] ?? path;
  const blog = path.match(/^\/blog\/([^/]+)$/);
  if (blog && blogBySlug[blog[1]]) out = `/archiwa/${blogBySlug[blog[1]]}`;
  const prog = path.match(/^\/programy-edukacyjne\/([^/]+)$/);
  if (prog && programBySlug[prog[1]]) out = `/${programBySlug[prog[1]]}`;
  return hash ? `${out}#${hash}` : out;
}
