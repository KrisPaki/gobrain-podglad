// Znak GoBrain: logo + napis „GoBrain” tą samą czcionką co w nagłówku i stopce
// (Inter, font-black, tracking -0.02em). Używać wszędzie, gdzie pojawia się nazwa jako znak.
import logoImg from "@/assets/gobrain-logo-new.png";
import { gb } from "@/components/site/brand";

type Props = { className?: string; logoClassName?: string; textClassName?: string; tagline?: boolean };

export default function BrandMark({ className = "", logoClassName = "w-9 h-9", textClassName = "text-2xl text-foreground", tagline = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="bg-gradient-to-br from-primary/15 to-sky-400/10 p-1.5 rounded-2xl ring-1 ring-primary/10">
        <img src={logoImg} alt="" className={`rounded-xl object-contain ${logoClassName}`} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-sans font-black tracking-tight ${textClassName}`} style={{ letterSpacing: "-0.02em" }}><span className="gb-word">GoBrain</span></span>
        {gb(tagline && (
          <span className="mt-1 flex flex-col text-[11px] md:text-[13px] font-semibold uppercase leading-tight tracking-widest text-orange-500">
            <span><span className="gb-word">Interaktywny Trening</span></span>
            <span>Słuchowy</span>
          </span>
        ))}
      </span>
    </span>
  );
}
