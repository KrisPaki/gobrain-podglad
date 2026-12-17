// Nazwa „GoBrain” w tekstach zawsze czcionką znaku (jak w nagłówku i stopce).
// gb("Zobacz jak działa GoBrain") → „Zobacz jak działa <span class="gb-word">GoBrain</span>”.
// W eksporcie do WordPressa (znaczniki __GB_COPY_) tekst zostaje bez zmian.
import { Fragment, type ReactNode } from "react";

export function gb(text: ReactNode): ReactNode {
  if (typeof text !== "string" || !text.includes("GoBrain") || text.includes("__GB_")) return text;
  const parts = text.split("GoBrain");
  return parts.map((p, i) => (
    <Fragment key={i}>
      {p}
      {i < parts.length - 1 && <span className="gb-word">GoBrain</span>}
    </Fragment>
  ));
}
