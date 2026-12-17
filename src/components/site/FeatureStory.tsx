// Zalety z animowaną sceną: po lewej scena, po prawej lista (akordeon). Zalety przełączają się
// same co kilka sekund (pauza po najechaniu myszą) albo po kliknięciu. Bez długiego przewijania.
// Na telefonie scena jest nad listą. Przy „ogranicz ruch” nic nie przełącza się samo.
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bird, Car, Cat, CheckCircle2, Dog, Ear, Eye, Frown, Headphones, Heart, Meh, Music, Smile, Star, Trophy, Volume2, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE } from "./motion";
import { gb } from "@/components/site/brand";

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

/** Wspólna ramka „ekranu gry” (jak w scenie 3). */
function Screen({ children, sky = "from-sky-300 to-emerald-200" }: { children: ReactNode; sky?: string }) {
  return (
    <div className={`relative h-60 w-80 overflow-hidden rounded-[28px] bg-gradient-to-b ${sky} shadow-xl ring-8 ring-[#0a1a3a]`}>
      <div className="absolute inset-x-0 bottom-0 h-14 rounded-t-[50%] bg-emerald-500/80" />
      {gb(children)}
    </div>
  );
}
function Wrap({ children }: { children: ReactNode }) {
  return <div className="absolute inset-0 flex items-center justify-center pb-14 lg:pb-16 lg:[&>div]:scale-[1.32]">{gb(children)}</div>;
}

/* ───────── 1. Adaptacja: z poziomem przybywa rozpraszaczy, a dziecko dalej słucha ptaszka ───────── */
function SceneAdapt({ active }: { active: boolean }) {
  const t = useLoop(900, 11, active);
  const level = Math.min(4, 1 + Math.floor(t / 3));
  const noise: { I: LucideIcon; cls: string }[] = [
    { I: Dog, cls: "left-4 bottom-9" }, { I: Car, cls: "left-[84px] top-[64px]" }, { I: Cat, cls: "left-5 top-14" },
  ];
  return (
    <Wrap>
      <Screen>
        {/* poziom */}
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1">
          {gb([1, 2, 3, 4].map((l) => <span key={l} className={`h-2.5 w-2.5 rounded-full transition-colors duration-500 ${l <= level ? "bg-blue-600" : "bg-blue-200"}`} />))}
        </div>
        {/* cel: ptaszek śpiewa po prawej */}
        <div className="absolute right-5 top-14 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-lg ring-4 ring-blue-500/40"><Bird className="h-8 w-8" /></div>
        {gb([0, 1].map((i) => (
          <motion.span key={i} className="absolute right-10 top-10 text-blue-700" animate={active ? { y: [0, -30], x: [0, -10 - i * 8], opacity: [0, 1, 0] } : {}} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.8 }}><Music className="h-5 w-5" /></motion.span>
        )))}
        {/* dziecko w słuchawkach patrzy w prawo */}
        <motion.div className="absolute bottom-8 left-1/2 -ml-8 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-[#0a1a3a] shadow-lg ring-4 ring-white" animate={{ rotate: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <Headphones className="h-8 w-8" />
        </motion.div>
        {/* nutki lecą od ptaszka do słuchawek dziecka */}
        {gb([0, 1, 2].map((i) => (
          <motion.span key={`n${i}`} className="absolute right-[52px] top-[78px] text-blue-700" initial={{ opacity: 0 }}
            animate={active ? { x: [0, -112], y: [0, 88], opacity: [0, 1, 0], scale: [0.8, 1.15] } : { opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}>
            <Music className="h-5 w-5" />
          </motion.span>
        )))}
        {/* rozpraszacze – im wyższy poziom, tym więcej */}
        <AnimatePresence>
          {gb(noise.slice(0, level - 1).map(({ I, cls }, i) => (
            <motion.div key={i} className={`absolute ${cls} flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-slate-500 shadow`} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, rotate: [0, -10, 10, 0] }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.4, rotate: { duration: 0.5, repeat: Infinity, repeatDelay: 0.8 } }}>
              <I className="h-5 w-5" />
              <Volume2 className="absolute -right-2 -top-2 h-4 w-4 text-rose-500" />
            </motion.div>
          )))}
        </AnimatePresence>
      </Screen>
    </Wrap>
  );
}

/* ───────── 2. Dopasowanie: za trudno → łatwiej, za łatwo → trudniej, w końcu uśmiech ───────── */
function SceneFit({ active }: { active: boolean }) {
  const t = useLoop(1500, 2, active);
  const st = [
    { F: Frown, lvl: 92, bar: "bg-rose-500", tag: "za trudne", tagC: "bg-rose-500" },
    { F: Meh, lvl: 18, bar: "bg-amber-400", tag: "za łatwe", tagC: "bg-amber-500" },
    { F: Smile, lvl: 55, bar: "bg-emerald-500", tag: "✓", tagC: "bg-emerald-500" },
  ][t];
  return (
    <Wrap>
      <Screen sky="from-emerald-200 to-sky-200">
        {/* miernik trudności */}
        <div className="absolute bottom-6 left-5 top-6 w-5 overflow-hidden rounded-full bg-white/70 ring-2 ring-white">
          <motion.div className={`absolute inset-x-0 bottom-0 rounded-full ${st.bar}`} animate={{ height: `${st.lvl}%` }} transition={{ type: "spring", stiffness: 80, damping: 12 }} />
        </div>
        <AnimatePresence mode="wait">
          <motion.span key={t} className={`absolute left-1/2 top-5 -translate-x-1/2 rounded-full px-3 py-1 text-sm font-bold text-white shadow ${st.tagC}`} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }}>{gb(st.tag)}</motion.span>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div key={t} className="absolute bottom-10 left-1/2 -ml-11 flex h-22 w-22 items-center justify-center rounded-full bg-amber-400 text-[#0a1a3a] shadow-lg ring-4 ring-white" style={{ height: 88, width: 88 }} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1, y: t === 2 ? [0, -16, 0] : 0 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.4, y: { duration: 0.6, repeat: Infinity } }}>
            <st.F className="h-12 w-12" />
          </motion.div>
        </AnimatePresence>
        {gb(t === 2 && [0, 1, 2].map((i) => (
          <motion.span key={i} className="absolute bottom-24 left-1/2 text-amber-400" initial={{ opacity: 0 }} animate={{ x: (i - 1) * 60, y: -40, opacity: [0, 1, 0], rotate: 90 }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}><Star className="h-5 w-5 fill-current" /></motion.span>
        )))}
      </Screen>
    </Wrap>
  );
}

/* ───────── 3. Trening jak gra (bez zmian) ───────── */
function SceneGame({ active }: { active: boolean }) {
  const t = useLoop(700, 8, active);
  const full = t >= 7;
  return (
    <Wrap>
      <Screen>
        <motion.div className="absolute bottom-10 left-1/2 -ml-8 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-[#0a1a3a] shadow-lg" animate={active ? { y: [0, -46, 0] } : {}} transition={{ duration: 0.7, repeat: Infinity, ease: "easeOut" }}>
          <Smile className="h-9 w-9" />
        </motion.div>
        {gb([0, 1, 2].map((i) => (
          <motion.span key={`${t}-${i}`} className="absolute bottom-24 left-1/2 text-amber-400" initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }} animate={active ? { x: (i - 1) * 70, y: -70 - i * 10, opacity: [0, 1, 0], scale: 1.1, rotate: 120 } : {}} transition={{ duration: 0.9, ease: "easeOut" }}>
            <Star className="h-6 w-6 fill-current drop-shadow" />
          </motion.span>
        )))}
        <div className="absolute left-4 right-16 top-4 h-3 overflow-hidden rounded-full bg-white/60">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500" animate={{ width: `${Math.min(100, (t / 7) * 100)}%` }} transition={{ duration: 0.5 }} />
        </div>
        <motion.div className="absolute right-3 top-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-500 shadow" animate={{ scale: full ? [1, 1.4, 1.15] : 1, rotate: full ? [0, -12, 12, 0] : 0 }} transition={{ duration: 0.6 }}>
          <Trophy className="h-5 w-5" />
        </motion.div>
      </Screen>
    </Wrap>
  );
}

/* ───────── 4. Skuteczny przy niskiej motywacji: bateria chęci rośnie, mina się zmienia ───────── */
function SceneMotiv({ active }: { active: boolean }) {
  const t = useLoop(800, 7, active);
  const fill = Math.min(4, Math.floor(t / 1.5));
  const F = fill <= 1 ? Frown : fill <= 2 ? Meh : Smile;
  const happy = fill >= 4;
  return (
    <Wrap>
      <Screen sky="from-rose-200 to-amber-100">
        {/* bateria motywacji */}
        <div className="absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-1 rounded-xl bg-white/90 p-1.5 shadow">
          {gb([0, 1, 2, 3].map((i) => <motion.span key={i} className="h-5 w-7 rounded-md" animate={{ backgroundColor: i < fill ? (fill >= 4 ? "#10b981" : "#f43f5e") : "#fde2e4" }} transition={{ duration: 0.4 }} />))}
          <span className="ml-0.5 h-3 w-1.5 rounded-sm bg-white ring-1 ring-slate-300" />
        </div>
        <motion.div className="absolute bottom-10 left-1/2 -ml-10 flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-[#0a1a3a] shadow-lg ring-4 ring-white" animate={happy ? { y: [0, -28, 0] } : { y: 0 }} transition={happy ? { duration: 0.6, repeat: Infinity } : { duration: 0.3 }}>
          <AnimatePresence mode="wait"><motion.span key={fill <= 1 ? "f" : fill <= 2 ? "m" : "s"} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}><F className="h-11 w-11" /></motion.span></AnimatePresence>
        </motion.div>
        {gb(happy && [0, 1, 2].map((i) => (
          <motion.span key={i} className="absolute bottom-24 left-1/2 text-rose-500" initial={{ opacity: 0 }} animate={{ x: (i - 1) * 55, y: -50, opacity: [0, 1, 0] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}><Heart className="h-5 w-5 fill-current" /></motion.span>
        )))}
      </Screen>
    </Wrap>
  );
}

/* ───────── 5. Unikalne podejście: obrazek znika z etapu na etap, dźwięk zostaje ───────── */
function SceneFade({ active }: { active: boolean }) {
  const t = useLoop(1600, 2, active);
  const pic = [1, 0.35, 0][t];
  return (
    <Wrap>
      <Screen sky="from-violet-200 to-sky-200">
        <div className="absolute left-1/2 top-4 flex -translate-x-1/2 gap-1.5">
          {gb([0, 1, 2].map((i) => <span key={i} className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors duration-500 ${i === t ? "bg-violet-600 text-white" : "bg-white/80 text-violet-600"}`}>{gb(i + 1)}</span>))}
        </div>
        {/* karta z obrazkiem – podpowiedź wzrokowa */}
        <div className="absolute bottom-9 left-8 flex h-28 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
          <motion.span animate={{ opacity: pic, scale: 0.8 + pic * 0.2 }} transition={{ duration: 0.6 }} className="text-violet-600"><Dog className="h-14 w-14" /></motion.span>
          <motion.span animate={{ opacity: 1 - pic }} transition={{ duration: 0.6 }} className="absolute text-4xl font-black text-violet-300">?</motion.span>
          <motion.span animate={{ opacity: pic > 0 ? 1 : 0.3 }} className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-violet-600 ring-2 ring-white"><Eye className="h-4 w-4" /></motion.span>
        </div>
        {/* dźwięk – zostaje i rośnie */}
        <div className="absolute bottom-14 right-10 flex items-center">
          <motion.div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg" animate={{ scale: 1 + t * 0.12 }} transition={{ duration: 0.5 }}><Ear className="h-8 w-8" /></motion.div>
          {gb([0, 1, 2].map((i) => (
            <motion.span key={i} className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-violet-600" initial={false} animate={active ? { scale: [1, 1.9], opacity: [0.7, 0] } : { opacity: 0 }} transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.6 }} />
          )))}
        </div>
      </Screen>
    </Wrap>
  );
}

const SCENES = [SceneAdapt, SceneFit, SceneGame, SceneMotiv, SceneFade];
/** Który punkt z listy pokazać jako podpis pod sceną. */
const CAPTION = [1, 2, 0, 3, 2];


function Stage({ index, accent, active, caption, className = "" }: { index: number; accent: string; active: boolean; caption?: ReactNode; className?: string }) {
  const S = SCENES[index % SCENES.length];
  const c = ACC[accent] ?? ACC.blue;
  return (
    <div className={`relative overflow-hidden rounded-[32px] ring-1 ring-[#e9dfcc] ${className}`} style={{ background: `radial-gradient(120% 90% at 30% 20%, #fff 0%, ${c.soft} 60%, ${c.soft} 100%)` }} aria-hidden="true">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 blur-2xl" style={{ background: c.a }} />
      <S active={active} />
      {gb(caption && <p className="absolute inset-x-5 bottom-5 text-center text-sm font-semibold leading-snug text-[#0a1a3a] md:text-base">{gb(caption)}</p>)}
    </div>
  );
}

const STEP_MS = 7000;

export default function FeatureStory({ items }: { items: StoryItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boxRef, { margin: "-15% 0px -15% 0px" });
  // samo przełącza się tylko na szerokim ekranie (na telefonie tekst skakałby pod palcem)
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const running = wide && inView && !paused && !reduce;
  // automatyczne przejście do kolejnej zalety
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, running, items.length]);
  const accent = accentOf(items[active]?.color ?? "");
  return (
    <div ref={boxRef} className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* scena */}
      <div className="relative">
        <div className="relative h-96 sm:h-[440px] lg:h-[520px]">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.45, ease: EASE }}>
              <Stage index={active} accent={accent} active={inView} caption={items[active]?.bullets[CAPTION[active]]} className="h-full" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {/* lista zalet – kliknij, by zobaczyć; same przechodzą co kilka sekund */}
      <div className="flex flex-col gap-3">
        {gb(items.map((it, i) => {
          const open = i === active;
          const c = ACC[accentOf(it.color)];
          const Icon = it.icon;
          return (
            <div key={i} className={`overflow-hidden rounded-3xl border transition-colors duration-300 ${open ? "border-[#e9dfcc] bg-white shadow-[0_18px_40px_-24px_rgba(10,26,58,.35)]" : "border-transparent bg-white/0 hover:bg-white/60"}`}>
              <button type="button" onClick={() => setActive(i)} aria-expanded={open} className="flex w-full items-center gap-4 px-5 py-4 text-left">
                <span className={`mix-display w-10 shrink-0 text-3xl leading-none ${open ? "text-orange-500" : "text-[#0a1a3a]/30"}`}>{gb(String(i + 1).padStart(2, "0"))}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: `linear-gradient(140deg, ${c.a}, ${c.b})`, opacity: open ? 1 : 0.55 }}><Icon className="h-5 w-5" /></span>
                <h3 className={`mix-display text-2xl leading-tight md:text-[1.75rem] ${open ? "text-[#0a1a3a]" : "text-[#0a1a3a]/60"}`}>{gb(it.title)}</h3>
              </button>
                  <motion.div className="overflow-hidden" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.4, ease: EASE }} aria-hidden={!open} style={open ? undefined : { height: 0, opacity: 0 }}>
                    <ul className="flex flex-col gap-2.5 px-5 pb-5 pl-[4.75rem]">
                      {gb(it.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-3 text-base leading-snug text-muted-foreground">
                          <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${c.text}`} />
                          <span>{gb(b)}</span>
                        </li>
                      )))}
                    </ul>
                    {/* pasek czasu do następnej zalety */}
                    <div className="hidden h-1 bg-[#0a1a3a]/5 lg:block">
                      {gb(open && <motion.div key={`${active}-${running}`} className="h-full bg-orange-500" initial={{ width: "0%" }} animate={{ width: running ? "100%" : "0%" }} transition={{ duration: running ? STEP_MS / 1000 : 0.2, ease: "linear" }} />)}
                    </div>
                  </motion.div>
            </div>
          );
        }))}
      </div>
    </div>
  );
}
