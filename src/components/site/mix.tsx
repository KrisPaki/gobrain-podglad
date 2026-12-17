import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { gb } from "@/components/site/brand";

/** Kolory wariantu „mix” (Mightier × Little Otter × GoBrain). */
export const CREAM = "#FBF7EF";
export const SAND = "#F3ECDF";
export const NAVY = "#0a1a3a";

/** Miękka fala między sekcjami. `from` = kolor sekcji wyżej, `to` = kolor sekcji niżej. */
export function Wave({ from, to, flip = false, className = "" }: { from: string; to: string; flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative -my-px leading-[0] ${className}`} style={{ background: to }}>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[42px] w-full md:h-[80px]" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <path d="M0,0 L1440,0 L1440,38 C1180,92 960,20 720,46 C480,72 250,92 0,40 Z" fill={from} />
      </svg>
    </div>
  );
}

/** Odręczna kreska rysowana przy wejściu w widok (jak w Mightier). */
export function Squiggle({ className = "", color = "#f97316", d = "M4 30 C 40 4, 70 52, 110 24 S 180 6, 216 30", width = 220, height = 56, delay = 0.3, strokeWidth = 4 }: { className?: string; color?: string; d?: string; width?: number; height?: number; delay?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} fill="none" className={className}>
      <motion.path d={d} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeInOut", delay }} />
    </svg>
  );
}

/** Odręczne podkreślenie pod tekstem. */
export function Underline({ children, color = "#f97316" }: { children: ReactNode; color?: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{gb(children)}</span>
      <Squiggle color={color} className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full" width={300} height={16} d="M3 11 C 70 3, 150 3, 297 9" strokeWidth={3} delay={0.6} />
    </span>
  );
}

/** Zdjęcie w kształcie łuku (jak w Little Otter). */
export function Arch({ src, alt, className = "", imgClassName = "", style }: { src: string; alt: string; className?: string; imgClassName?: string; style?: React.CSSProperties }) {
  return (
    <div className={`overflow-hidden rounded-t-[999px] rounded-b-[2rem] ${className}`}>
      <img src={src} alt={alt} className={`h-full w-full object-cover ${imgClassName}`} style={style} loading="lazy" decoding="async" />
    </div>
  );
}
