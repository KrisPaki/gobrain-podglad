// Animowany schemat: jak program na bieżąco dopasowuje poziom trudności do dziecka.
// Symulacja: seria odpowiedzi → ocena → poziom w górę / w dół. Przy „ogranicz ruch” pokazuje stan statyczny.
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, X, Gamepad2, Ear, Gauge, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "./motion";

const ANSWERS = [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1];
const STEPS = [
  { icon: Gamepad2, label: "Zadanie" },
  { icon: Ear, label: "Odpowiedź dziecka" },
  { icon: Gauge, label: "Ocena" },
  { icon: SlidersHorizontal, label: "Nowy poziom" },
];

function levelsFor(n: number) {
  let level = 1, streak = 0;
  const out: { level: number; ok: boolean; change: -1 | 0 | 1 }[] = [];
  for (let i = 0; i < n; i++) {
    const ok = ANSWERS[i % ANSWERS.length] === 1;
    let change: -1 | 0 | 1 = 0;
    if (ok) { streak++; if (streak >= 2 && level < 4) { level++; streak = 0; change = 1; } }
    else { streak = 0; if (level > 1) { level--; change = -1; } }
    out.push({ level, ok, change });
  }
  return out;
}

export default function AdaptationDiagram({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(9);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => (t >= 60 ? 9 : t + 1)), 1700);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  const history = levelsFor(tick);
  const now = history[history.length - 1];
  const recent = history.slice(-6).map((h, i) => ({ ...h, key: tick - 6 + i }));
  const status = now.change === 1 ? { t: "Za łatwo → trudniej", c: "text-emerald-300 bg-emerald-400/10 ring-emerald-400/30" }
    : now.change === -1 ? { t: "Za trudno → łatwiej", c: "text-amber-300 bg-amber-400/10 ring-amber-400/30" }
      : { t: "W sam raz", c: "text-sky-300 bg-sky-400/10 ring-sky-400/30" };
  const activeStep = tick % 4;

  return (
    <div ref={ref} className="relative overflow-hidden rounded-[28px] bg-navy p-6 text-white shadow-2xl md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="relative flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-300">{title}</p>
        <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-white/60"><span className="h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />na żywo</span>
      </div>

      {/* Pętla: zadanie → odpowiedź → ocena → poziom */}
      <div className="relative mt-6 grid grid-cols-4 gap-2">
        <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-6 h-px bg-white/15" />
        {!reduce && (
          <motion.div aria-hidden="true" key={tick} className="absolute top-[22px] h-[5px] w-[5px] rounded-full bg-sky-300 shadow-[0_0_12px_4px_rgba(125,211,252,0.6)]" initial={{ left: "12.5%" }} animate={{ left: "87.5%" }} transition={{ duration: 1.6, ease: "linear" }} />
        )}
        {STEPS.map((s, i) => {
          const on = reduce || i === activeStep;
          return (
            <div key={s.label} className="relative flex flex-col items-center text-center">
              <motion.div animate={{ scale: on ? 1.08 : 1, backgroundColor: on ? "rgba(56,189,248,0.22)" : "rgba(255,255,255,0.06)" }} transition={{ duration: 0.4, ease: EASE }} className="flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-white/15 backdrop-blur">
                <s.icon className={`h-5 w-5 ${on ? "text-sky-200" : "text-white/60"}`} />
              </motion.div>
              <p className={`mt-2 text-[11px] font-semibold leading-tight sm:text-xs ${on ? "text-white" : "text-white/55"}`}>{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="relative mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        {/* Ostatnie odpowiedzi */}
        <div>
          <p className="mb-3 text-xs font-medium text-white/55">Ostatnie odpowiedzi</p>
          <div className="flex h-10 gap-2 overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              {recent.map((h) => (
                <motion.span key={h.key} layout initial={{ opacity: 0, scale: 0.4, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ duration: 0.45, ease: EASE }}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${h.ok ? "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30" : "bg-amber-400/15 text-amber-300 ring-amber-400/30"}`}>
                  {h.ok ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.p key={status.t + tick} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.c}`}>
              {status.t}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Miernik poziomu 1–4 */}
        <div className="flex items-end gap-4">
          <div className="flex h-28 items-end gap-1.5" aria-label={`Poziom trudności ${now.level} z 4`} role="img">
            {[1, 2, 3, 4].map((l) => (
              <motion.div key={l} className="w-5 rounded-md" style={{ height: `${l * 25}%` }} animate={{ backgroundColor: l <= now.level ? (l === now.level ? "#38bdf8" : "rgba(56,189,248,0.45)") : "rgba(255,255,255,0.08)" }} transition={{ duration: 0.5, ease: EASE }} />
            ))}
          </div>
          <div className="pb-1">
            <p className="text-xs text-white/55">Poziom</p>
            <p className="text-4xl font-black tabular-nums leading-none">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={now.level} className="inline-block" initial={{ y: now.change === -1 ? -20 : 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>{now.level}</motion.span>
              </AnimatePresence>
              <span className="text-lg font-semibold text-white/40">/4</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
