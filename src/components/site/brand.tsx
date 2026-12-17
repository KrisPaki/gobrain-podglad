// Nazwy marki w tekstach zawsze czcionką znaku (jak w nagłówku i stopce):
// „GoBrain”, „ITS” (także „ITS GoBrain …” jako całość) i „Interaktywny Trening (Słuchowy)”.
// gb("Zobacz jak działa GoBrain") → „Zobacz jak działa <span class="gb-word">GoBrain</span>”.
// W eksporcie do WordPressa (znaczniki __GB_) tekst zostaje bez zmian.
import { Fragment, type ReactNode } from "react";

export const BRAND_RE = /(ITS GoBrain(?: Pro & School| Pro| School| Preschool)?|GoBrain|[Ii]nteraktywn[a-ząćęłńóśźż]* [Tt]rening[a-ząćęłńóśźż]*(?: [Ss]łuchow[a-ząćęłńóśźż]*)?|\bITS\b)/g;

export function gb(text: ReactNode): ReactNode {
  if (typeof text !== "string" || text.includes("__GB_")) return text;
  BRAND_RE.lastIndex = 0;
  if (!BRAND_RE.test(text)) return text;
  const parts = text.split(BRAND_RE); // nieparzyste indeksy = nazwy marki
  return parts.map((p, i) => (i % 2 ? <span key={i} className="gb-word">{p}</span> : p ? <Fragment key={i}>{p}</Fragment> : null));
}
