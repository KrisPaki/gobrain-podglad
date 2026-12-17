// „Opowieść przy przewijaniu”: po lewej przyklejona scena z animowaną ilustracją,
// po prawej kolejne zalety. Scena zmienia się na tę, która jest akurat czytana.
// Na telefonie każda zaleta ma swoją scenę nad tekstem. Przy „ogranicz ruch” sceny stoją.
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bell, Car, CheckCircle2, Dog, Ear, Eye, Headphones, Heart, MessageCircle, Music, Smile, Star, Trophy, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE } from "./motion";

export type StoryItem = { icon: LucideIcon; title: string; bullets: ReactNode[]; color: string };

const ACC: Record<string, { a: string; b: string; soft: string; text: string }> = {
  blue: { a: "#60a5fa", b: "#1d4ed8", soft: "#dbeafe", text: "text-blue-600" },
  green: { a: "#4ade80", b: "#047857", soft: "#d1fae5", text: "text-emerald-600" },
  yellow: { a: "#fcd34d", b: "#ea580c", soft: "#fef3c7", text: "text-amber-600" },
  red: { a: "#fb7185", b: "#be123c", soft: "#ffe4e6", text: "text-rose-600" },
  purple: { a: "#c4b5fd", b: "#6d28d9", soft: "#ede9fe", text: "text-violet-600" },
};
const accentOf = (cls: string) => (cls.match(/text-(blue|green|yellow|red|purple)-/)?.[1] ?? "blue");

/** Licznik pętli – tyka tylko gdy scena jest widoczna i ruch nie jest ograniczony. */
function useLoop(ms: number, max: number, active: boolean) {
  const reduce = useReducedMotion();
  const [t, setT] = useState(reduce ? max : 0);
  useEffect(() => {
    if (reduce || !active) return;
    const id = window.setInterval(() => setT((v) => (v >= max ? 0 : v + 1)), ms);
    return () => window.clearInterval(id);
  }, [ms, max, active, reduce]);
  return reduce ? max : t;
}

/* ───────── 1. Adaptacja: rozpraszacze przybywają, dziecko słucha celu z prawej ───────── */
const DISTRACT: { I: LucideIcon; x: string; y: string }[] = [
  { I: Dog, x: "14%", y: "22%" }, { I: Car, x: "10%", y: "66%" }, { I: MessageCircle, x: "34%", y: "84%" },
  { I: Bell, x: "30%", y: "8%" }, { I: Music, x: "58%", y: "86%" },
];
function SceneAdapt({ active }: { active: boolean }) {
  const t = useLoop(1100, 7, active);
  const n = Math.min(t, 5);
  return (
    <div className="absolute inset-0">
      {/* fale celu z prawej strony */}
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="absolute right-[6%] top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border-[3px] border-blue-500/60" initial={false}
          animate={active ? { scale: [0.3, 1.6], opacity: [0.9, 0] } : { opacity: 0 }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }} />
      ))}
      <motion.div className="absolute right-[8%] top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg" animate={active ? { scale: [1, 1.08, 1] } : {}} transition={{ duration: 1.2, repeat: Infinity }}>
        <Music className="h-6 w-6" />
      </motion.div>
      {/* dziecko */}
      <div className="absolute left-[40%] top-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-1/2">
        <motion.div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white sm:h-32 sm:w-32 shadow-[0_20px_50px_-20px_rgba(29,78,216,.6)] ring-8 ring-blue-100" animate={{ rotate: n >= 3 ? 4 : 0 }} transition={{ duration: 0.6 }}>
          <Headphones className="h-10 w-10 text-blue-600 sm:h-14 sm:w-14" />
          <motion.span className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-blue-500" animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
        </motion.div>
      </div>
      {/* rozpraszacze – coraz więcej */}
      <AnimatePresence>
        {DISTRACT.slice(0, n).map(({ I, x, y }, i) => (
          <motion.div key={i} className="absolute flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-md ring-1 ring-slate-200" style={{ left: x, top: y }}
            initial={{ scale: 0, rotate: -30, opacity: 0 }} animate={{ scale: 1, rotate: [0, -8, 8, 0], opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.5, rotate: { duration: 0.6, repeat: Infinity, repeatDelay: 1.4 } }}>
            <I className="h-5 w-5" />
          </motion.div>
        ))}
      </AnimatePresence>
      {/* licznik rozpraszaczy */}
      <div className="absolute bottom-5 right-5 flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-2 w-6 rounded-full transition-colors duration-500 ${i < n ? "bg-blue-500" : "bg-blue-200"}`} />)}
      </div>
    </div>
  );
}

/* ───────── 2. Dopasowanie: wskazówka ląduje w zielonej strefie, wykres rośnie ───────── */
function SceneFit({ active }: { active: boolean }) {
  const t = useLoop(1400, 5, active);
  const angles = [-70, 62, -40, 30, -8, 0];
  const a = angles[t];
  const ok = Math.abs(a) < 20;
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-6">
      <div className="relative h-36 w-72">
        <svg viewBox="0 0 200 110" className="absolute inset-0 h-full w-full">
          <path d="M20 100 A80 80 0 0 1 60 31" stroke="#fbbf24" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M66 27 A80 80 0 0 1 134 27" stroke="#10b981" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M140 31 A80 80 0 0 1 180 100" stroke="#fb7185" strokeWidth="16" fill="none" strokeLinecap="round" />
        </svg>
        <motion.div className="absolute bottom-0 left-1/2 h-[112px] w-1.5 origin-bottom -translate-x-1/2 rounded-full bg-[#0a1a3a]" animate={{ rotate: a }} transition={{ type: "spring", stiffness: 90, damping: 9 }} />
        <span className="absolute bottom-[-8px] left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-[#0a1a3a] ring-4 ring-white" />
        <span className="absolute -bottom-6 left-0 text-xs font-semibold text-amber-600">za łatwe</span>
        <span className="absolute -bottom-6 right-0 text-xs font-semibold text-rose-600">za trudne</span>
      </div>
      <motion.div animate={{ scale: ok ? 1 : 0.9, opacity: ok ? 1 : 0.35 }} transition={{ duration: 0.4 }} className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg">
        <CheckCircle2 className="h-7 w-7" />
      </motion.div>
      <svg viewBox="0 0 260 60" className="h-14 w-64">
        <motion.path d="M5 55 C 40 50, 60 44, 90 40 S 150 28, 180 22 S 230 10, 255 5" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: active ? (t + 1) / 6 : 1 }} transition={{ duration: 1, ease: EASE }} />
      </svg>
    </div>
  );
}

/* ───────── 3. Trening jak gra: postać skacze, gwiazdki lecą, pasek XP, puchar ───────── */
function SceneGame({ active }: { active: boolean }) {
  const t = useLoop(700, 8, active);
  const full = t >= 7;
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-60 w-80 overflow-hidden rounded-[28px] bg-gradient-to-b from-sky-300 to-emerald-200 shadow-xl ring-8 ring-[#0a1a3a]">
        <div className="absolute inset-x-0 bottom-0 h-14 rounded-t-[50%] bg-emerald-500/80" />
        <motion.div className="absolute bottom-10 left-1/2 -ml-8 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-[#0a1a3a] shadow-lg" animate={active ? { y: [0, -46, 0] } : {}} transition={{ duration: 0.7, repeat: Infinity, ease: "easeOut" }}>
          <Smile className="h-9 w-9" />
        </motion.div>
        {[0, 1, 2].map((i) => (
          <motion.span key={`${t}-${i}`} className="absolute bottom-24 left-1/2 text-amber-400" initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }} animate={active ? { x: (i - 1) * 70, y: -70 - i * 10, opacity: [0, 1, 0], scale: 1.1, rotate: 120 } : {}} transition={{ duration: 0.9, ease: "easeOut" }}>
            <Star className="h-6 w-6 fill-current drop-shadow" />
          </motion.span>
        ))}
        <div className="absolute left-4 right-16 top-4 h-3 overflow-hidden rounded-full bg-white/60">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500" animate={{ width: `${Math.min(100, (t / 7) * 100)}%` }} transition={{ duration: 0.5 }} />
        </div>
        <motion.div className="absolute right-3 top-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-500 shadow" animate={{ scale: full ? [1, 1.4, 1.15] : 1, rotate: full ? [0, -12, 12, 0] : 0 }} transition={{ duration: 0.6 }}>
          <Trophy className="h-5 w-5" />
        </motion.div>
      </div>
    </div>
  );
}

/* ───────── 4. Skuteczny: mur oporu rozsypuje się, dziecko idzie dalej z sercem ───────── */
function SceneWall({ active }: { active: boolean }) {
  const t = useLoop(500, 14, active);
  const gone = Math.max(0, Math.min(12, t - 1));
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-56 w-80">
        <div className="absolute right-6 top-6 grid grid-cols-3 gap-1.5">
          {Array.from({ length: 12 }).map((_, i) => {
            const fall = i < gone;
            return <motion.span key={i} className="h-7 w-14 rounded-md bg-gradient-to-b from-rose-400 to-rose-600 shadow" animate={fall ? { y: 160, rotate: (i % 2 ? 1 : -1) * 40, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeIn" }} />;
          })}
        </div>
        <motion.div className="absolute bottom-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-rose-600 shadow-lg ring-4 ring-rose-100" animate={{ left: `${8 + (gone / 12) * 62}%` }} transition={{ duration: 0.5, ease: EASE }}>
          <Smile className="h-8 w-8" />
          <motion.span className="absolute -top-5 text-rose-500" animate={{ y: [0, -6, 0], scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
            <Heart className="h-5 w-5 fill-current" />
          </motion.span>
        </motion.div>
        <div className="absolute inset-x-0 bottom-4 h-1.5 rounded-full bg-rose-200" />
      </div>
    </div>
  );
}

/* ───────── 5. Unikalne podejście: z etapu na etap znikają podpowiedzi wzrokowe ───────── */
function SceneFade({ active }: { active: boolean }) {
  const t = useLoop(1500, 2, active);
  const stages = [{ eye: 1 }, { eye: 0.4 }, { eye: 0 }];
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-3 px-5">
      {stages.map((s, i) => {
        const on = i === t;
        return (
          <motion.div key={i} animate={{ y: on ? -10 : 0, scale: on ? 1.05 : 1 }} transition={{ duration: 0.5, ease: EASE }}
            className={`relative flex h-48 w-28 flex-col items-center justify-center gap-4 rounded-3xl bg-white shadow-lg ring-2 ${on ? "ring-violet-500" : "ring-violet-100"}`}>
            <span className="absolute -top-3 flex h-7 w-7 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">{i + 1}</span>
            <motion.span animate={{ opacity: s.eye, scale: 0.7 + s.eye * 0.3 }} className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600"><Eye className="h-6 w-6" /></motion.span>
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white" style={{ transform: `scale(${1 + i * 0.15})` }}>
              <Ear className="h-6 w-6" />
              {on && <motion.span className="absolute inset-0 rounded-2xl border-2 border-violet-500" initial={{ scale: 1, opacity: 0.8 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 1.2, repeat: Infinity }} />}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

const SCENES = [SceneAdapt, SceneFit, SceneGame, SceneWall, SceneFade];

function Stage({ index, accent, active, className = "" }: { index: number; accent: string; active: boolean; className?: string }) {
  const S = SCENES[index % SCENES.length];
  const c = ACC[accent] ?? ACC.blue;
  return (
    <div className={`relative overflow-hidden rounded-[32px] ring-1 ring-[#e9dfcc] ${className}`} style={{ background: `radial-gradient(120% 90% at 30% 20%, #fff 0%, ${c.soft} 60%, ${c.soft} 100%)` }} aria-hidden="true">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-2xl" style={{ background: c.a }} />
      <S active={active} />
    </div>
  );
}

function StoryRow({ item, index, onActive }: { item: StoryItem; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const centered = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const visible = useInView(ref, { margin: "-10% 0px -10% 0px" });
  useEffect(() => { if (centered) onActive(index); }, [centered, index, onActive]);
  const c = ACC[accentOf(item.color)];
  const Icon = item.icon;
  return (
    <div ref={ref} className="lg:flex lg:min-h-[70vh] lg:items-center">
      <div className="w-full">
        {/* telefon / tablet: scena nad tekstem */}
        <Stage index={index} accent={accentOf(item.color)} active={visible} className="mb-6 h-80 sm:h-96 lg:hidden" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: EASE }}>
          <div className="mb-4 flex items-center gap-3">
            <span className="mix-display text-5xl leading-none text-orange-500">{String(index + 1).padStart(2, "0")}</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ background: `linear-gradient(140deg, ${c.a}, ${c.b})` }}><Icon className="h-5 w-5" /></span>
          </div>
          <h3 className="mix-display mb-5 text-3xl leading-tight text-[#0a1a3a] md:text-[2.4rem]">{item.title}</h3>
          <ul className="flex flex-col gap-3">
            {item.bullets.map((b, j) => (
              <motion.li key={j} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 + j * 0.1, ease: EASE }} className="flex items-start gap-3 text-base leading-snug text-muted-foreground md:text-lg">
                <CheckCircle2 className={`mt-1 h-5 w-5 shrink-0 ${c.text}`} />
                <span>{b}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

export default function FeatureStory({ items }: { items: StoryItem[] }) {
  const [active, setActive] = useState(0);
  const setA = useRef((i: number) => setActive(i)).current;
  const accent = accentOf(items[active]?.color ?? "");
  return (
    <div className="grid gap-16 lg:grid-cols-2 lg:gap-16">
      {/* przyklejona scena (komputer) */}
      <div className="relative hidden lg:block">
        <div className="sticky top-28">
          <div className="relative h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.96, rotate: 1.5 }} transition={{ duration: 0.5, ease: EASE }}>
                <Stage index={active} accent={accent} active className="h-full" />
              </motion.div>
            </AnimatePresence>
          </div>
          {/* postęp: kropki */}
          <div className="mt-5 flex justify-center gap-2">
            {items.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-orange-500" : "w-2 bg-[#0a1a3a]/20"}`} />)}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-16 lg:gap-0">
        {items.map((it, i) => <StoryRow key={i} item={it} index={i} onActive={setA} />)}
      </div>
    </div>
  );
}
