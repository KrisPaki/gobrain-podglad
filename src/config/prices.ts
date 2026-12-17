// JEDNO miejsce z cenami. Na gobrain.pl wartości nadpisuje panel GoBrain → Produkty (pole „Cena”).
// W tekstach strony cena występuje jako znacznik {cena:its-etap1} i jest podstawiana automatycznie,
// więc zmiana w jednym miejscu zmienia ją wszędzie: na kartach, w sklepie, w danych dla Google.
// UWAGA: cenę w samym koszyku ustawia się osobno w Automaterze – obie trzeba zmienić razem.
export const BASE_PRICES = {
  "its-etap1": 390,
  "its-etap2": 390,
  "its-school": 1499,
  "terapeuta": 799,
  "karty-mowy": 389,
} as const;
export type PriceId = keyof typeof BASE_PRICES;

export function priceOf(id: PriceId): number {
  const cms = typeof window !== "undefined" ? (window as any).GoBrainCMS : undefined;
  const v = cms?.offers?.[id]?.price;
  const n = typeof v === "number" ? v : parseInt(String(v ?? "").replace(/\s/g, ""), 10);
  return Number.isFinite(n) && n > 0 ? n : BASE_PRICES[id];
}
/** 1499 → "1 499 zł" (zapis polski, spacja niełamliwa przed zł) */
export function formatPrice(id: PriceId): string {
  return `${priceOf(id).toLocaleString("pl-PL").replace(/\s/g, " ")} zł`;
}
export function fillPrices(text: string): string {
  return text.includes("{cena:") ? text.replace(/\{cena:([a-z0-9-]+)\}/g, (m, id) => (id in BASE_PRICES ? formatPrice(id as PriceId) : m)) : text;
}
