// Wspólne animacje i klocki wyglądu. Jedno tempo i jedna krzywa ruchu na wszystkich stronach.
// Ruch wyłącza się sam przy „ogranicz ruch” w systemie (MotionConfig reducedMotion="user" w App.tsx).
import { motion, useInView, useReducedMotion, useMotionValue, useSpring, animate, AnimatePresence, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Play, ChevronDown } from "lucide-react";
import { gb } from "@/components/site/brand";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** Element pojawiający się płynnie przy przewijaniu. */
export function Reveal({ children, className = "", delay = 0, y = 28, as = "div" }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "section" | "li" }) {
  const C = motion[as] as typeof motion.div;
  return (
    <C className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.75, ease: EASE, delay }}>
      {gb(children)}
    </C>
  );
}

/** Liczba odliczana od zera, gdy pojawi się na ekranie. */
export function CountUp({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView) { if (!reduce) setV(0); return; }
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return c.stop;
  }, [inView, to, duration, reduce]);
  return <span ref={ref} className="tabular-nums">{gb(v.toLocaleString("pl-PL"))}{gb(suffix)}</span>;
}

/**
 * Film z okładką. Nic się nie pobiera, dopóki ktoś nie kliknie (ważne na telefonie).
 * Po kliknięciu film startuje od razu z dźwiękiem i zwykłymi kontrolkami.
 */
export function VideoCard({ src, poster, label, duration, className = "", playLabel = "Odtwórz film" }: { src: string; poster: string; label?: ReactNode; duration?: string; className?: string; playLabel?: string }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (playing && ref.current) { ref.current.muted = false; ref.current.volume = 1; ref.current.play().catch(() => {}); }
  }, [playing]);
  return (
    <div className={`relative aspect-video overflow-hidden rounded-[28px] bg-slate-950 shadow-2xl ring-1 ring-black/5 ${className}`}>
      {gb(playing ? (
        <video ref={ref} src={src} poster={poster} controls playsInline preload="auto" className="absolute inset-0 h-full w-full object-contain bg-black" />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block w-full text-left" aria-label={playLabel}>
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]" loading="eager" decoding="async" />
          <span className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 rounded-full bg-white/40 motion-safe:animate-ping" style={{ animationDuration: "2.4s" }} />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-2xl transition-transform duration-500 group-hover:scale-110 md:h-24 md:w-24">
              <Play className="ml-1 h-8 w-8 fill-current md:h-9 md:w-9" />
            </span>
          </span>
          {gb((label || duration) && (
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white md:p-6">
              <span className="text-sm font-semibold leading-snug md:text-base">{gb(label)}</span>
              {gb(duration && <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">{gb(duration)}</span>)}
            </span>
          ))}
        </button>
      ))}
    </div>
  );
}

/** Długi tekst przycięty do kilku linii z przyciskiem „Czytaj całość”. Cały tekst jest w HTML. */
export function Expandable({ children, lines = 5, more = "Czytaj całość", less = "Zwiń", className = "" }: { children: ReactNode; lines?: number; more?: string; less?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <div className="relative">
        <div style={open ? undefined : { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{gb(children)}</div>
      </div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
        {gb(open ? less : more)}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}

export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; label: string; items: FaqItem[] };

/**
 * FAQ w grupach. Na start widać kilka pytań, reszta po kliknięciu „Pokaż wszystkie”.
 * Pytania są zwykłym HTML (details/summary), więc Google widzi całość.
 */
export function FaqGroups({ groups, initial = 5 }: { groups: FaqGroup[]; initial?: number }) {
  const [active, setActive] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);
  const all = groups.flatMap((g) => g.items.map((it) => ({ ...it, group: g.label })));
  const list = active === "all" ? all : all.filter((it) => groups.find((g) => g.id === active)?.label === it.group);
  const visible = showAll ? list : list.slice(0, initial);
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Grupy pytań">
        {gb([{ id: "all", label: "Wszystkie", n: all.length }, ...groups.map((g) => ({ id: g.id, label: g.label, n: g.items.length }))].map((t) => {
          const on = active === t.id;
          return (
            <button key={t.id} type="button" role="tab" aria-selected={on} onClick={() => { setActive(t.id); setShowAll(false); }} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? "text-white" : "text-slate-600 hover:text-slate-900 bg-white ring-1 ring-slate-200"}`}>
              {gb(on && <motion.span layoutId="faq-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 420, damping: 34 }} />)}
              <span className="relative">{gb(t.label)} <span className={on ? "text-white/70" : "text-slate-400"}>{gb(t.n)}</span></span>
            </button>
          );
        }))}
      </div>
      <ul className="divide-y divide-slate-200/80 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <AnimatePresence initial={false}>
          {gb(visible.map((it) => (
            <motion.li key={it.q} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
              <details className="group px-5 py-4 md:px-7 md:py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <h3 className="text-[15px] font-semibold leading-snug text-slate-900 group-hover:text-primary md:text-base">{gb(it.q)}</h3>
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-primary transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-600">{gb(it.a)}</p>
              </details>
            </motion.li>
          )))}
        </AnimatePresence>
      </ul>
      {gb(list.length > initial && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-primary hover:text-primary">
            {gb(showAll ? "Pokaż mniej" : `Pokaż wszystkie (${list.length})`)}
            <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>
      ))}
    </div>
  );
}

/** Cienki pasek postępu przewijania pod nawigacją. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setP(max > 0 ? h.scrollTop / max : 0); }); };
    on(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <div aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-primary via-sky-400 to-orange-400" style={{ width: "100%", transform: `scaleX(${p})` }} />;
}

/** Karta, która lekko obraca się w 3D za kursorem. Dzieci z [transform:translateZ(..)] „wychodzą” z karty. */
export function Tilt({ children, className = "", max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 16 }), sry = useSpring(ry, { stiffness: 160, damping: 16 });
  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className={className}
      >
        {gb(children)}
      </motion.div>
    </div>
  );
}
