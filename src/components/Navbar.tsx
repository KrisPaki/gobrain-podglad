import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/gobrain-logo-new.png";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();
    // Przycisk w nagłówku zależy od tego, kogo dotyczy podstrona.
    const cta = pathname.startsWith("/its-preschool")
        ? { label: "Zamów Pre & School", href: AUTOMATER_PRODUCTS.itsSchool, external: true }
        : pathname.startsWith("/strefa-terapeuty") || pathname.startsWith("/szkolenia")
            ? { label: "Szkolenie Provider", href: "/szkolenia-i-webinary#provider", external: false }
            : pathname.startsWith("/kartamowy")
                ? { label: "Kup Kartę Mowy", href: AUTOMATER_PRODUCTS.kartaMowy, external: true }
                : { label: "Rozpocznij Etap 1", href: AUTOMATER_PRODUCTS.itsEtap1, external: true };
    const ctaInner = cta.external
        ? <a href={cta.href} target="_blank" rel="noopener noreferrer">{cta.label}</a>
        : <Link to={cta.href} onClick={() => setIsOpen(false)}>{cta.label}</Link>;
    const links = [
        { label: "Strona główna", href: "/" },
        { label: "ITS GoBrain", href: "/its" },
        { label: "Pre & School", href: "/its-preschool" },
        { label: "Karta Mowy", href: "/kartamowy" },
        { label: "Sklep", href: "/sklep" },
        { label: "Strefa terapeuty", href: "/strefa-terapeuty" },
        { label: "Szkolenia", href: "/szkolenia-i-webinary" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/pytania_faq" },
        { label: "Pomoc", href: "/pomoc" },
    ];
    return (<header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border transition-all shadow-sm">
      <div className="container mx-auto px-4 h-18 flex items-center justify-between" style={{ height: "72px" }}>
        <Link to="/" className="flex items-center gap-3 group" data-testid="link-logo">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors border border-primary/10">
            <img src={logoImg} alt="GoBrain logo" className="w-9 h-9 rounded-lg object-contain"/>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-2xl tracking-tight text-foreground" style={{ letterSpacing: "-0.02em" }}>{cmsText("components/Navbar.tsx", "c8dac7b3ed48c6", "GoBrain")}</span>
            <span className="flex flex-col text-[9px] font-semibold text-orange-500 uppercase tracking-widest leading-tight">
              <span>{cmsText("components/Navbar.tsx", "1aa29e13692d6b", "Interaktywny Trening")}</span>
              <span>{"Słuchowy"}</span>
            </span>
          </div>
        </Link>

        <nav aria-label="Główna nawigacja" className="hidden lg:flex items-center gap-5">
          {links.map((link) => (<Link key={link.href} to={link.href} aria-current={pathname === link.href ? "page" : undefined} className={`text-sm font-medium transition-colors hover:text-primary ${pathname === link.href ? "text-primary" : "text-muted-foreground"}`} data-testid={`link-${link.label.toLowerCase().replace(/ /g, "-")}`}>
              {link.label}
            </Link>))}
          <Button asChild size="sm" className="ml-2 font-semibold shadow-sm bg-orange-500 hover:bg-orange-600 text-white border-0" data-testid="button-buy-nav">
            {ctaInner}
          </Button>
        </nav>

        <button className="lg:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"} aria-expanded={isOpen} aria-controls="menu-mobilne" data-testid="button-mobile-menu-toggle">
          {isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
        </button>
      </div>

      {isOpen && (<div id="menu-mobilne" className="lg:hidden bg-background border-b border-border px-4 py-4 space-y-4">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (<Link key={link.href} to={link.href} onClick={() => setIsOpen(false)} className="text-sm font-medium text-foreground hover:text-primary transition-colors" data-testid={`link-mobile-${link.label.toLowerCase().replace(/ /g, "-")}`}>
                {link.label}
              </Link>))}
            <Button asChild className="w-full font-semibold shadow-sm bg-orange-500 hover:bg-orange-600 text-white border-0" data-testid="button-buy-nav-mobile">
              {ctaInner}
            </Button>
          </nav>
        </div>)}
    </header>);
}
