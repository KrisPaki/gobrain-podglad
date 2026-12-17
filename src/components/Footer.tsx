import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Link } from "react-router-dom";
import { Phone, Mail, Facebook } from "lucide-react";
import logoImg from "@/assets/gobrain-logo-new.png";
import { gb } from "@/components/site/brand";
export default function Footer() {
    return (<footer className="relative overflow-hidden bg-navy text-white py-14 md:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"/>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-6 lg:col-span-5">
            <Link to="/" className="flex items-center gap-2 mb-4" data-testid="link-footer-logo">
              <img src={logoImg} alt="GoBrain logo" className="w-10 h-10 rounded-xl object-contain bg-white p-1"/>
              <span className="font-black text-2xl tracking-tight text-white" style={{ letterSpacing: "-0.02em" }}>{gb(cmsText("components/Footer.tsx", "33596e314026b0", "GoBrain"))}</span>
            </Link>
            <p className="text-[15px] leading-relaxed text-white/70 mb-6 max-w-sm">{gb(cmsText("components/Footer.tsx", "9faa73217f2c71", "Interaktywny Trening S\u0142uchowy. Zindywidualizowany program online wspieraj\u0105cy rozw\u00F3j Twojego dziecka."))}</p>
            <div className="space-y-2">
              <a href="tel:+48608650435" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-phone">
                <Phone className="w-4 h-4 shrink-0"/>{gb(cmsText("components/Footer.tsx", "d1c87651f0f4d0", "608 650 435"))}</a>
              <a href="tel:+48572557326" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <Phone className="w-4 h-4 shrink-0"/>{gb(cmsText("components/Footer.tsx", "20fe2559dd92d0", "572 557 326"))}</a>
              <a href="mailto:gobrainterapeuta@gmail.com" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-email">
                <Mail className="w-4 h-4 shrink-0"/>{gb(cmsText("components/Footer.tsx", "2776f5b6a7c5e8", "gobrainterapeuta@gmail.com"))}</a>
              <a href="https://www.facebook.com/gobrainpl" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-facebook">
                <Facebook className="w-4 h-4 shrink-0"/>{gb(cmsText("components/Footer.tsx", "9833090b3e7269", "Facebook"))}</a>
            </div>
          </div>
          
          <div className="md:col-span-3 lg:col-start-7">
            <h3 className="font-semibold text-white mb-4">{gb(cmsText("components/Footer.tsx", "74100d40c20a73", "Produkty"))}</h3>
            <ul className="space-y-3">
              <li><Link to="/sklep" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-sklep">{gb(cmsText("components/Footer.tsx", "aa7615c5853fa3", "Sklep"))}</Link></li>
              <li><Link to="/pegobrain" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-programy">{gb(cmsText("components/Footer.tsx", "11a45f7a96b69b", "Programy edukacyjne"))}</Link></li>
              <li><Link to="/its" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-its">{gb(cmsText("components/Footer.tsx", "98954304d46fdd", "ITS GoBrain"))}</Link></li>
              <li><Link to="/its-preschool" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-its-school">{gb(cmsText("components/Footer.tsx", "12e4dabf477491", "ITS GoBrain Pre & School"))}</Link></li>
              <li><Link to="/strefa-terapeuty" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-terapeuta">{gb(cmsText("components/Footer.tsx", "bc0021595ba461", "Platforma Terapeuta"))}</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-3">
            <h3 className="font-semibold text-white mb-4">{gb(cmsText("components/Footer.tsx", "0d77c0123ad576", "Firma"))}</h3>
            <ul className="space-y-3">
              <li><Link to="/szkolenia-i-webinary" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-szkolenia">{gb(cmsText("components/Footer.tsx", "e9f84083d1b185", "Szkolenia"))}</Link></li>
              <li><Link to="/blog" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-blog">{gb(cmsText("components/Footer.tsx", "35736b92a4f9ed", "Blog"))}</Link></li>
              <li><Link to="/kartamowy" className="text-sm text-white/70 hover:text-white transition-colors">Karta Mowy</Link></li>
              <li><Link to="/pytania_faq" className="text-sm text-white/70 hover:text-white transition-colors">Pytania i odpowiedzi (FAQ)</Link></li>
              <li><Link to="/pomoc" className="text-sm text-white/70 hover:text-white transition-colors" data-testid="link-footer-pomoc">{gb(cmsText("components/Footer.tsx", "515db81f4b9b67", "Pomoc i Kontakt"))}</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50 text-center md:text-left">{gb(cmsText("components/Footer.tsx", "9997ec9b673571", "\u00A9 "))}{gb(new Date().getFullYear())}{gb(cmsText("components/Footer.tsx", "47091bf0a92e7d", "GoBrain Aneta Pakie\u0142a. Wszelkie prawa zastrze\u017Cone."))}</p>
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-sm text-white/60">
            <Link to="/polityka-prywatnosci" className="hover:text-white transition-colors" data-testid="link-footer-privacy">{gb(cmsText("components/Footer.tsx", "4a39e3b660090b", "Polityka prywatno\u015Bci"))}</Link>
            <Link to="/regulamin" className="hover:text-white transition-colors" data-testid="link-footer-terms">{gb(cmsText("components/Footer.tsx", "5a803833efb923", "Regulamin"))}</Link>
            <Link to="/regulamin-aplikacji" className="hover:text-white transition-colors" data-testid="link-footer-terms-app">{gb(cmsText("components/Footer.tsx", "5372fe4ff8687a", "Regulamin aplikacji"))}</Link>
          </div>
        </div>
      </div>
    </footer>);
}
