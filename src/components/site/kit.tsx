// Wspólne klocki wyglądu. Jeden rozmiar nagłówków, przycisków i odstępów na wszystkich stronach.
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { decision } from "@/config/decisions";

/** Czy pokazywać żółte ramki „do decyzji” (tylko w podglądzie). */
export const SHOW_DECISIONS = import.meta.env.VITE_SHOW_DECISIONS === "1";

export function Section({ id, tone = "white", children, className = "" }: { id?: string; tone?: "white" | "soft" | "brand"; children: ReactNode; className?: string }) {
  const bg = tone === "soft" ? "bg-slate-50" : tone === "brand" ? "bg-primary text-white" : "bg-white";
  return (
    <section id={id} className={`py-16 md:py-24 scroll-mt-20 ${bg} ${className}`}>
      <div className="container mx-auto px-4 max-w-6xl">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-3">{children}</p>;
}

export function H2({ children, center = false, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  return <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-5 ${center ? "text-center mx-auto max-w-3xl" : ""} ${light ? "text-white" : "text-slate-900"}`}>{children}</h2>;
}

export function Lead({ children, center = false, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  return <p className={`text-lg leading-relaxed max-w-3xl ${center ? "text-center mx-auto" : ""} ${light ? "text-white/85" : "text-slate-600"}`}>{children}</p>;
}

type BtnProps = { href: string; children: ReactNode; external?: boolean; className?: string };
const base = "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors min-h-12 px-6 text-base text-center focus-visible:outline-offset-4";
function Anchor({ href, external, className, children }: BtnProps) {
  if (external || href.startsWith("http")) return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
  if (href.startsWith("#")) return <a href={href} className={className}>{children}</a>;
  return <Link to={href} className={className}>{children}</Link>;
}
/** Przycisk zakupu / głównej akcji – zawsze pomarańczowy, zawsze ten sam rozmiar. */
export const BuyButton = (p: BtnProps) => <Anchor {...p} className={`${base} bg-orange-500 hover:bg-orange-600 text-white shadow-sm ${p.className ?? ""}`} />;
/** Przycisk drugorzędny – obrys. */
export const GhostButton = (p: BtnProps) => <Anchor {...p} className={`${base} border-2 border-slate-300 text-slate-800 hover:border-primary hover:text-primary bg-white ${p.className ?? ""}`} />;
/** Link tekstowy. */
export const TextLink = (p: BtnProps) => <Anchor {...p} className={`font-semibold text-primary hover:underline ${p.className ?? ""}`} />;

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>;
}

/** Żółta ramka z pytaniem do Anety. Widoczna tylko w podglądzie. */
export function DecisionNote({ id, children }: { id: number; children?: ReactNode }) {
  if (!SHOW_DECISIONS) return null;
  const d = decision(id);
  return (
    <aside className="my-6 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-950" aria-label={`Do decyzji: pytanie ${id}`}>
      <p className="font-bold">🟡 Do decyzji – pytanie {id}: {d.title}</p>
      <p className="mt-1">{children ?? d.question}</p>
      <Link to={`/do-decyzji#pytanie-${id}`} className="mt-2 inline-block font-semibold underline">Zobacz szczegóły i wybierz odpowiedź →</Link>
    </aside>
  );
}

/** FAQ jako zwykły tekst HTML (widoczny dla Google), rozwijany bez JavaScriptu. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((it) => (
        <details key={it.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900">
            <h3 className="text-base md:text-lg">{it.q}</h3>
            <span aria-hidden="true" className="mt-1 text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
          </summary>
          <p className="mt-3 text-slate-600 leading-relaxed">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Ramka „propozycja tekstu” – tekst napisany przez nas, czeka na akceptację. */
export function ProposalNote({ children }: { children: ReactNode }) {
  if (!SHOW_DECISIONS) return null;
  return <aside className="my-4 rounded-xl border border-dashed border-amber-400 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">✏️ {children}</aside>;
}
