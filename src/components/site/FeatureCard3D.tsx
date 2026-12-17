// Karta zalety z efektem 3D: pochyla się za kursorem, ma blask podążający za myszą,
// „wystającą” ikonę 3D, numer i punkty pojawiające się po kolei. Przy „ogranicz ruch” – statyczna.
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { EASE, fadeUp } from "./motion";

const ACCENTS: Record<string, { from: string; to: string; soft: string; check: string }> = {
  blue: { from: "#60a5fa", to: "#1d4ed8", soft: "rgba(59,130,246,.16)", check: "text-blue-600" },
  green: { from: "#4ade80", to: "#047857", soft: "rgba(16,185,129,.16)", check: "text-emerald-600" },
  yellow: { from: "#fcd34d", to: "#ea580c", soft: "rgba(245,158,11,.18)", check: "text-amber-600" },
  red: { from: "#fb7185", to: "#be123c", soft: "rgba(244,63,94,.15)", check: "text-rose-600" },
  purple: { from: "#c4b5fd", to: "#6d28d9", soft: "rgba(139,92,246,.16)", check: "text-violet-600" },
  orange: { from: "#fdba74", to: "#c2410c", soft: "rgba(249,115,22,.16)", check: "text-orange-600" },
};

/** Wyciąga nazwę koloru z klas typu "bg-blue-50 text-blue-600". */
export function accentOf(cls: string) {
  const m = cls.match(/text-(blue|green|yellow|red|purple|orange)-/);
  return m ? m[1] : "blue";
}

export default function FeatureCard3D({ icon: Icon, title, bullets, accent = "blue", index, className = "" }: { icon: LucideIcon; title: ReactNode; bullets: ReactNode[]; accent?: string; index?: number; className?: string }) {
  const a = ACCENTS[accent] ?? ACCENTS.blue;
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 18 }), sy = useSpring(py, { stiffness: 150, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const gx = useTransform(sx, (v) => `${v * 100}%`), gy = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(28rem circle at ${gx} ${gy}, ${a.soft}, transparent 55%)`;

  return (
    <motion.div variants={fadeUp} className={`h-full ${className}`} style={{ perspective: 1000 }}>
      <motion.div
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { px.set(0.5); py.set(0.5); }}
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
        whileHover={reduce ? undefined : { y: -6 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="group relative h-full overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-[#e9dfcc] shadow-[0_24px_50px_-30px_rgba(10,26,58,.35)] transition-shadow duration-500 hover:shadow-[0_40px_70px_-30px_rgba(10,26,58,.45)] md:p-8"
      >
        {/* blask za kursorem */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: glare }} />
        {/* pasek akcentu rośnie przy wejściu */}
        <motion.span aria-hidden="true" className="absolute left-0 top-0 h-1.5 w-full origin-left" style={{ background: `linear-gradient(90deg, ${a.from}, ${a.to})` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.2 }} />

        <div className="relative flex items-start justify-between" style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
          {/* ikona 3D: kafel z grubością */}
          <motion.div
            initial={{ rotateX: -70, y: 20, opacity: 0 }}
            whileInView={{ rotateX: 0, y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.15 }}
            className="relative h-14 w-14"
            style={{ transformStyle: "preserve-3d" }}
          >
            <span className="absolute inset-0 translate-y-1.5 rounded-2xl" style={{ background: a.to, filter: "brightness(.7)" }} />
            <motion.span
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: (index ?? 0) * 0.4 }}
              className="absolute inset-0 flex items-center justify-center rounded-2xl text-white shadow-[inset_0_1px_0_rgba(255,255,255,.5)]"
              style={{ background: `linear-gradient(140deg, ${a.from}, ${a.to})` }}
            >
              <Icon className="h-6 w-6 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
            </motion.span>
          </motion.div>
          {index !== undefined && <span className="mix-display text-5xl leading-none text-[#0a1a3a]/[0.12] transition-colors duration-500 group-hover:text-orange-500">{String(index + 1).padStart(2, "0")}</span>}
        </div>

        <h3 className="relative mt-6 text-lg font-bold leading-snug text-foreground md:text-xl" style={{ transform: "translateZ(30px)" }}>{title}</h3>

        <motion.ul className="relative mt-4 flex flex-col gap-2.5" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } }}>
          {bullets.map((b, j) => (
            <motion.li key={j} variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }} className="flex items-start gap-2.5 text-[15px] leading-snug text-muted-foreground">
              <motion.span variants={{ hidden: { scale: 0, rotate: -90 }, visible: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 15 } } }} className="mt-0.5 shrink-0">
                <CheckCircle2 className={`h-4 w-4 ${a.check}`} />
              </motion.span>
              <span>{b}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </motion.div>
  );
}
