// Lista adresów generowanych statycznie. Adresy = docelowe adresy na gobrain.pl.
const BLOG_IDS = ["16443","16441","16439","1933","1927","1921","1915","1908","1903"];
const PROGRAMS = ["product/zabawy-logopedyczne-01","product/zabawy-logopedyczne-gloski-ciszace","product/zabawy-logopedyczne-zestaw-02","product/zestaw-gier-logopedycznych-gloski-kr-i-gr","product/zestaw-gier-logopedycznych-gloski-pr-i-br","product/zestaw-gier-logopedycznych-gloski-tr-i-dr","product/zabawy-logopedyczne-gloski-miekkie","product/szereg-szumiacy-gloska-sz","pegobrain/szereg_szumiacy_cz","pegobrain/szereg_szumiacy_rz","product/samogloski-a-o-e-u-i-y","product/literki-t-i-d","product/spolgloski-p-i-b","product/literki-m-i-n","product/spolgloski-k-g-h","product/spolgloski-l-r-j","product/literki-w-i-f","product/literki-c-s-z","product/kreatywny-brzdac-zestaw-01","product/kreatywny-brzdac-zestaw-02","product/pamiec-i-koncentracja-zestaw-01","product/mala-matematyka-zestaw-01"];
export const appPaths = [
  "/", "/its", "/its-preschool", "/strefa-terapeuty", "/szkolenia-i-webinary", "/blog", "/pytania_faq", "/pomoc",
  "/sklep", "/pegobrain", "/kartamowy", "/darmowe-webinary", "/polityka-prywatnosci", "/regulamin", "/regulamin-aplikacji",
  ...BLOG_IDS.map((id) => `/archiwa/${id}`),
  ...PROGRAMS.map((p) => `/${p}`),
  ...(process.env.VITE_SHOW_DECISIONS === "1" ? ["/propozycja-z-listy", "/propozycja-mix", "/do-decyzji"] : []),
];
