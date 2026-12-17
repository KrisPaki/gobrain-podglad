// Wspólne klocki wyglądu. Jeden rozmiar nagłówków, przycisków i odstępów na wszystkich stronach.
import { Link } from "react-router-dom";
import { useSyncExternalStore, type ReactNode } from "react";
import { decision } from "@/config/decisions";
import { gb } from "@/components/site/brand";

/** Czy pokazywać żółte ramki „do decyzji” (tylko w podglądzie). */
export const SHOW_DECISIONS = import.meta.env.VITE_SHOW_DECISIONS === "1";

export function Section({ id, tone = "white", children, className = "" }: { id?: string; tone?: "white" | "soft" | "brand"; children: ReactNode; className?: string }) {
  const bg = tone === "soft" ? "bg-slate-50/80 bg-glow" : tone === "brand" ? "bg-navy text-white relative overflow-hidden" : "bg-white";
  return (
    <section id={id} className={`py-20 md:py-28 scroll-mt-20 ${bg} ${className}`}>
      <div className="container mx-auto px-4 max-w-6xl">{gb(children)}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{gb(children)}</p>;
}

export function H2({ children, center = false, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  return <h2 className={`text-3xl md:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] mb-5 ${center ? "text-center mx-auto max-w-3xl" : ""} ${light ? "text-white" : "text-slate-900"}`}>{gb(children)}</h2>;
}

export function Lead({ children, center = false, light = false }: { children: ReactNode; center?: boolean; light?: boolean }) {
  return <p className={`text-lg leading-relaxed max-w-3xl ${center ? "text-center mx-auto" : ""} ${light ? "text-white/85" : "text-slate-600"}`}>{gb(children)}</p>;
}

type BtnProps = { href: string; children: ReactNode; external?: boolean; className?: string };
const base = "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 min-h-12 px-7 text-base text-center focus-visible:outline-offset-4";
function Anchor({ href, external, className, children }: BtnProps) {
  if (external || href.startsWith("http")) return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{gb(children)}</a>;
  if (href.startsWith("#")) return <a href={href} className={className}>{gb(children)}</a>;
  return <Link to={href} className={className}>{gb(children)}</Link>;
}
/** Przycisk zakupu / głównej akcji – zawsze pomarańczowy, zawsze ten sam rozmiar. */
export const BuyButton = (p: BtnProps) => <Anchor {...p} className={`${base} bg-orange-500 hover:bg-orange-600 text-white shadow-[0_10px_24px_-10px_rgba(249,115,22,0.8)] ${p.className ?? ""}`} />;
/** Przycisk drugorzędny – obrys. */
export const GhostButton = (p: BtnProps) => <Anchor {...p} className={`${base} border-2 border-slate-300 text-slate-800 hover:border-primary hover:text-primary bg-white ${p.className ?? ""}`} />;
/** Link tekstowy. */
export const TextLink = (p: BtnProps) => <Anchor {...p} className={`font-semibold text-primary hover:underline ${p.className ?? ""}`} />;

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`lift rounded-3xl border border-slate-200/80 bg-white p-6 md:p-7 shadow-sm ${className}`}>{gb(children)}</div>;
}

// Uwagi do decyzji są domyślnie ukryte, żeby nie zaśmiecać strony. Włącza je przycisk „Pokaż pytania”.
const NOTES_KEY = "gb-pokaz-uwagi";
const listeners = new Set<() => void>();
function notesOn() { try { return localStorage.getItem(NOTES_KEY) === "1"; } catch { return false; } }
export function toggleNotes() { try { localStorage.setItem(NOTES_KEY, notesOn() ? "0" : "1"); } catch { /* */ } listeners.forEach((l) => l()); }
export function useNotes() {
  return useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb); }, notesOn, () => false);
}

/** Pływający przycisk w rogu: pokaż/ukryj pytania do decyzji (tylko podgląd). */
export function NotesToggle() {
  const on = useNotes();
  if (!SHOW_DECISIONS) return null;
  return (
    <div className="fixed bottom-4 left-4 z-40 flex gap-2">
      <button type="button" onClick={toggleNotes} aria-pressed={on} className="rounded-full bg-amber-400 px-4 py-2.5 text-sm font-bold text-amber-950 shadow-lg hover:bg-amber-300">
        {gb(on ? "Ukryj pytania" : "Pokaż pytania do decyzji")}
      </button>
      <Link to="/do-decyzji" className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-lg ring-1 ring-slate-200 hover:ring-amber-400">Lista pytań</Link>
    </div>
  );
}

/** Pytanie do Anety w miejscu, którego dotyczy. Widoczne tylko po włączeniu „Pokaż pytania”. */
export function DecisionNote({ id, children }: { id: number; children?: ReactNode }) {
  const on = useNotes();
  if (!SHOW_DECISIONS || !on) return null;
  const d = decision(id);
  return (
    <aside className="my-6 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-950" aria-label={`Do decyzji: pytanie ${id}`}>
      <p className="font-bold">🟡 Pytanie {gb(id)}: {gb(d.title)}</p>
      <p className="mt-1">{gb(children ?? d.question)}</p>
      <Link to={`/do-decyzji#pytanie-${id}`} className="mt-2 inline-block font-semibold underline">Szczegóły i odpowiedź →</Link>
    </aside>
  );
}

/** FAQ jako zwykły tekst HTML (widoczny dla Google), rozwijany bez JavaScriptu. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200/80 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
      {gb(items.map((it) => (
        <details key={it.q} className="group px-5 py-4 md:px-7 md:py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900">
            <h3 className="text-[15px] md:text-base leading-snug group-hover:text-primary transition-colors">{gb(it.q)}</h3>
            <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-primary transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-slate-600 leading-relaxed">{gb(it.a)}</p>
        </details>
      )))}
    </div>
  );
}

/** Ramka „propozycja tekstu” – tekst napisany przez nas, czeka na akceptację. */
export function ProposalNote({ children }: { children: ReactNode }) {
  const on = useNotes();
  if (!SHOW_DECISIONS || !on) return null;
  return <aside className="my-4 rounded-xl border border-dashed border-amber-400 bg-amber-50/70 px-4 py-3 text-sm text-amber-950">✏️ {gb(children)}</aside>;
}
