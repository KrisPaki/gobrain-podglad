import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollProgress, EASE } from "@/components/site/motion";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/gobrain-logo-new.png";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
import { gb } from "@/components/site/brand";
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();
    useEffect(() => {
        const on = () => setScrolled(window.scrollY > 12);
        on();
        window.addEventListener("scroll", on, { passive: true });
        return () => window.removeEventListener("scroll", on);
    }, []);
    useEffect(() => { setIsOpen(false); }, [pathname]);
    // Przycisk w nagłówku zależy od tego, kogo dotyczy podstrona.
    const cta = pathname.startsWith("/its-preschool")
        ? { label: "Zamów Pre & School", href: AUTOMATER_PRODUCTS.itsSchool, external: true }
        : pathname.startsWith("/strefa-terapeuty") || pathname.startsWith("/szkolenia")
            ? { label: "Szkolenie Provider", href: "/szkolenia-i-webinary#provider", external: false }
            : pathname.startsWith("/kartamowy")
                ? { label: "Kup Kartę Mowy", href: AUTOMATER_PRODUCTS.kartaMowy, external: true }
                : { label: "Rozpocznij Etap 1", href: AUTOMATER_PRODUCTS.itsEtap1, external: true };
    const ctaInner = cta.external
        ? <a href={cta.href} target="_blank" rel="noopener noreferrer">{gb(cta.label)}</a>
        : <Link to={cta.href} onClick={() => setIsOpen(false)}>{gb(cta.label)}</Link>;
    const links = [
        { label: "Jak działa", href: "/its" },
        { label: "Dla placówek", href: "/its-preschool" },
        { label: "Sklep", href: "/sklep" },
        { label: "Dla terapeutów", href: "/strefa-terapeuty" },
        { label: "Szkolenia", href: "/szkolenia-i-webinary" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/pytania_faq" },
    ];
    return (<header className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 border-b ${scrolled || isOpen ? "bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-slate-200/70 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)]" : "bg-white/95 border-transparent"}`}>
      <ScrollProgress />
      <div className="container mx-auto px-4 flex items-center justify-between transition-[height] duration-500" style={{ height: scrolled ? "64px" : "72px" }}>
        <Link to="/" className="flex items-center gap-3 group" data-testid="link-logo">
          <div className="bg-gradient-to-br from-primary/15 to-sky-400/10 p-1.5 rounded-2xl transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105 ring-1 ring-primary/10">
            <img src={logoImg} alt="GoBrain logo" className="w-9 h-9 rounded-xl object-contain"/>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-2xl tracking-tight text-foreground" style={{ letterSpacing: "-0.02em" }}>{gb(cmsText("components/Navbar.tsx", "c8dac7b3ed48c6", "GoBrain"))}</span>
            <span className="flex flex-col text-[9px] font-semibold text-orange-500 uppercase tracking-widest leading-tight">
              <span>{gb(cmsText("components/Navbar.tsx", "1aa29e13692d6b", "Interaktywny Trening"))}</span>
              <span>{"Słuchowy"}</span>
            </span>
          </div>
        </Link>

        <nav aria-label="Główna nawigacja" className="hidden lg:flex items-center gap-1">
          {gb(links.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/"));
            return (<Link key={link.href} to={link.href} aria-current={pathname === link.href ? "page" : undefined} className={`relative px-3 py-2 rounded-full text-sm font-medium transition-colors ${active ? "text-primary" : "text-slate-600 hover:text-slate-900"}`} data-testid={`link-${link.label.toLowerCase().replace(/ /g, "-")}`}>
              {gb(active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-primary/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 32 }}/>)}
              <span className="relative">{gb(link.label)}</span>
            </Link>);
          }))}
          <Button asChild size="sm" className="ml-3 h-10 rounded-full px-5 font-semibold bg-orange-500 hover:bg-orange-600 text-white border-0 shadow-[0_8px_20px_-8px_rgba(249,115,22,0.7)] transition-transform hover:-translate-y-0.5" data-testid="button-buy-nav">
            {gb(ctaInner)}
          </Button>
        </nav>

        <button className="lg:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"} aria-expanded={isOpen} aria-controls="menu-mobilne" data-testid="button-mobile-menu-toggle">
          {gb(isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>)}
        </button>
      </div>

      <AnimatePresence>
      {gb(isOpen && (<motion.div id="menu-mobilne" key="menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="lg:hidden overflow-hidden border-t border-slate-200/70">
          <nav className="flex flex-col px-4 py-4">
            {gb(links.map((link, i) => (<motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05, duration: 0.35, ease: EASE }}>
                <Link to={link.href} onClick={() => setIsOpen(false)} className={`flex items-center justify-between border-b border-slate-100 py-3.5 text-base font-semibold transition-colors ${pathname === link.href ? "text-primary" : "text-slate-800"}`} data-testid={`link-mobile-${link.label.toLowerCase().replace(/ /g, "-")}`}>
                  {gb(link.label)}<span aria-hidden="true" className="text-slate-300">→</span>
                </Link>
              </motion.div>)))}
            <Button asChild className="mt-4 h-12 w-full rounded-full font-semibold bg-orange-500 hover:bg-orange-600 text-white border-0" data-testid="button-buy-nav-mobile">
              {gb(ctaInner)}
            </Button>
          </nav>
        </motion.div>))}
      </AnimatePresence>
    </header>);
}
