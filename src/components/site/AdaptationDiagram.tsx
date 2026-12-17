// Animowany schemat 3D: jak program na bieżąco dopasowuje poziom trudności do dziecka.
// Scena: izometryczne „schody” poziomów 1–4, po których skacze kulka (dziecko).
// Dobra seria odpowiedzi → skok w górę, błąd → zejście niżej. Przy „ogranicz ruch” – stan statyczny.
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Check, X, Gamepad2, Ear, Gauge, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { EASE } from "./motion";
import { gb } from "@/components/site/brand";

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

/* Geometria sceny (px w płaszczyźnie podłogi) */
const BW = 86; // szerokość stopnia
const BD = 118; // głębokość stopnia
const GAP = 14;
const H = (l: number) => 26 + l * 34; // wysokość stopnia
const posX = (l: number) => (l - 1) * (BW + GAP);
const COLORS = [
  { top: "#7dd3fc", s: "#0ea5e9", e: "#0369a1" },
  { top: "#93c5fd", s: "#3b82f6", e: "#1d4ed8" },
  { top: "#c4b5fd", s: "#8b5cf6", e: "#6d28d9" },
  { top: "#fdba74", s: "#f97316", e: "#c2410c" },
];
const SCENE = "rotateX(58deg) rotateZ(-38deg)";
const BILLBOARD = "rotateZ(38deg) rotateX(-58deg)";

function Block({ level, active }: { level: number; active: boolean }) {
  const h = H(level);
  const c = COLORS[level - 1];
  const face: CSSProperties = { position: "absolute" };
  return (
    <div className="absolute" style={{ left: posX(level), top: 0, width: BW, height: BD, transformStyle: "preserve-3d" }}>
      {/* cień na podłodze */}
      <div style={{ ...face, inset: -10, borderRadius: 18, background: "radial-gradient(closest-side, rgba(0,0,0,.45), transparent)", filter: "blur(6px)" }} />
      {/* ściana przednia (+y) */}
      <div style={{ ...face, left: 0, top: BD, width: BW, height: h, transformOrigin: "top", transform: "rotateX(90deg)", background: `linear-gradient(to bottom, ${c.s}, ${c.e})`, borderRadius: "0 0 6px 6px" }} />
      {/* ściana boczna (+x) */}
      <div style={{ ...face, left: BW, top: 0, width: h, height: BD, transformOrigin: "left", transform: "rotateY(-90deg)", background: `linear-gradient(to right, ${c.e}, #0b1736)` }} />
      {/* góra */}
      <motion.div
        style={{ ...face, inset: 0, transform: `translateZ(${h}px)`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}
        animate={{ background: active ? `linear-gradient(135deg, #fff7ed, ${c.top})` : `linear-gradient(135deg, ${c.top}, ${c.s})`, boxShadow: active ? `0 0 40px 6px ${c.s}aa, inset 0 0 0 2px #ffffffcc` : "0 0 0 0 rgba(0,0,0,0), inset 0 0 0 1px #ffffff55" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <span className="font-black text-4xl" style={{ color: active ? c.e : "rgba(255,255,255,.85)", transform: "rotateZ(38deg)" }}>{gb(level)}</span>
      </motion.div>
    </div>
  );
}

export default function AdaptationDiagram({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(9);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((t) => (t >= 60 ? 9 : t + 1)), 1800);
    return () => window.clearInterval(id);
  }, [inView, reduce]);
  const history = levelsFor(tick);
  const now = history[history.length - 1];
  const recent = history.slice(-6).map((h, i) => ({ ...h, key: tick - 6 + i }));
  const status = now.change === 1 ? { t: "Za łatwo → trudniej", c: "text-emerald-300 bg-emerald-400/10 ring-emerald-400/30" }
    : now.change === -1 ? { t: "Za trudno → łatwiej", c: "text-amber-300 bg-amber-400/10 ring-amber-400/30" }
      : { t: "W sam raz", c: "text-sky-300 bg-sky-400/10 ring-sky-400/30" };
  const activeStep = tick % 4;

  // Pochylenie sceny za kursorem
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 }), sry = useSpring(ry, { stiffness: 120, damping: 18 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  const ballZ = H(now.level) + 22;

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="relative overflow-hidden rounded-[32px] bg-[#0a1a3a] p-5 text-white shadow-[0_40px_80px_-30px_rgba(10,26,58,0.7)] md:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-500/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />

      <div className="relative flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-300">{gb(title)}</p>
        <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-white/60"><span className="h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />na żywo</span>
      </div>

      {/* Pętla: zadanie → odpowiedź → ocena → poziom */}
      <ol className="relative mt-4 flex flex-wrap gap-1.5">
        {gb(STEPS.map((s, i) => {
          const on = reduce || i === activeStep;
          return (
            <li key={s.label} className="relative">
              <motion.span animate={{ backgroundColor: on ? "rgba(56,189,248,0.22)" : "rgba(255,255,255,0.05)", color: on ? "#fff" : "rgba(255,255,255,0.55)" }} transition={{ duration: 0.4 }} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-white/10 sm:text-xs">
                <s.icon className="h-3.5 w-3.5" />{gb(s.label)}
              </motion.span>
            </li>
          );
        }))}
      </ol>

      {/* Scena 3D */}
      <div aria-hidden="true" className="relative mx-auto h-[270px] sm:h-[330px]" style={{ perspective: 1200 }}>
        <motion.div className="absolute inset-0" style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}>
          <div className="absolute left-1/2 top-[64%] origin-center scale-[0.7] sm:scale-100" style={{ transformStyle: "preserve-3d" }}>
            <div style={{ position: "absolute", left: -(4 * BW + 3 * GAP) / 2, top: -BD / 2, width: 4 * BW + 3 * GAP, height: BD, transform: SCENE, transformStyle: "preserve-3d" }}>
              {/* podłoga z siatką */}
              <div style={{ position: "absolute", inset: "-90px -110px", borderRadius: 28, background: "radial-gradient(closest-side, rgba(56,189,248,.18), transparent), repeating-linear-gradient(0deg, rgba(255,255,255,.07) 0 1px, transparent 1px 34px), repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 1px, transparent 1px 34px)", WebkitMaskImage: "radial-gradient(closest-side, #000 55%, transparent)", maskImage: "radial-gradient(closest-side, #000 55%, transparent)" }} />
              {gb([1, 2, 3, 4].map((l) => <Block key={l} level={l} active={l === now.level} />))}

              {/* Kulka = dziecko; skacze na aktualny poziom */}
              <motion.div
                style={{ position: "absolute", top: BD / 2, transformStyle: "preserve-3d" }}
                initial={false}
                animate={{ x: posX(now.level) + BW / 2, z: reduce ? ballZ : [ballZ, ballZ + 70 + (tick % 2) * 0.01, ballZ] }}
                transition={{ x: { duration: 0.7, ease: EASE }, z: { duration: 0.7, times: [0, 0.45, 1], ease: "easeOut" } }}
              >
                <div style={{ transform: BILLBOARD, transformStyle: "preserve-3d" }}>
                  <div className="relative -ml-[22px] -mt-[22px] h-11 w-11 rounded-full shadow-[0_10px_30px_rgba(249,115,22,.6)]" style={{ background: "radial-gradient(circle at 32% 28%, #fff 0 8%, #fdba74 22%, #f97316 55%, #9a3412 100%)" }} />
                  {/* odpowiedź unosi się nad kulką */}
                  {gb(!reduce && (
                    <motion.span key={`a${tick}`} initial={{ opacity: 0, y: -10, scale: 0.6 }} animate={{ opacity: [0, 1, 1, 0], y: -70, scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`absolute left-1/2 top-0 -ml-[18px] -mt-[18px] flex h-9 w-9 items-center justify-center rounded-xl ring-1 backdrop-blur ${now.ok ? "bg-emerald-400/25 text-emerald-200 ring-emerald-300/50" : "bg-amber-400/25 text-amber-200 ring-amber-300/50"}`}>
                      {gb(now.ok ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />)}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative grid grid-cols-[1fr_auto] items-end gap-4">
        {/* Ostatnie odpowiedzi */}
        <div>
          <p className="mb-2.5 text-xs font-medium text-white/55">Ostatnie odpowiedzi</p>
          <div className="flex h-9 gap-1.5 overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              {gb(recent.map((h) => (
                <motion.span key={h.key} layout initial={{ opacity: 0, scale: 0.4, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ duration: 0.45, ease: EASE }}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${h.ok ? "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30" : "bg-amber-400/15 text-amber-300 ring-amber-400/30"}`}>
                  {gb(h.ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />)}
                </motion.span>
              )))}
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.p key={status.t + tick} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${status.c}`}>
              {gb(status.t)}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="text-right" role="img" aria-label={`Poziom trudności ${now.level} z 4`}>
          <p className="text-xs text-white/55">Poziom</p>
          <p className="mix-display text-6xl leading-none tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={now.level} className="inline-block" initial={{ y: now.change === -1 ? -24 : 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>{gb(now.level)}</motion.span>
            </AnimatePresence>
            <span className="text-2xl text-white/40">/4</span>
          </p>
        </div>
      </div>
    </div>
  );
}
