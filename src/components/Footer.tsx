import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { Link } from "react-router-dom";
import { Phone, Mail, Facebook } from "lucide-react";
import logoImg from "@/assets/gobrain-logo-new.png";
export default function Footer() {
    return (<footer className="bg-card border-t border-border py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4" data-testid="link-footer-logo">
              <img src={logoImg} alt="GoBrain logo" className="w-9 h-9 rounded-lg object-contain"/>
              <span className="font-bold text-xl tracking-tight text-foreground">{cmsText("components/Footer.tsx", "33596e314026b0", "GoBrain")}</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-5">{cmsText("components/Footer.tsx", "9faa73217f2c71", "Interaktywny Trening S\u0142uchowy. Zindywidualizowany program online wspieraj\u0105cy rozw\u00F3j Twojego dziecka.")}</p>
            <div className="space-y-2">
              <a href="tel:+48608650435" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-phone">
                <Phone className="w-4 h-4 shrink-0"/>{cmsText("components/Footer.tsx", "d1c87651f0f4d0", "608 650 435")}</a>
              <a href="tel:+48572557326" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4 shrink-0"/>{cmsText("components/Footer.tsx", "20fe2559dd92d0", "572 557 326")}</a>
              <a href="mailto:gobrainterapeuta@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-email">
                <Mail className="w-4 h-4 shrink-0"/>{cmsText("components/Footer.tsx", "2776f5b6a7c5e8", "gobrainterapeuta@gmail.com")}</a>
              <a href="https://www.facebook.com/gobrainpl" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-facebook">
                <Facebook className="w-4 h-4 shrink-0"/>{cmsText("components/Footer.tsx", "9833090b3e7269", "Facebook")}</a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">{cmsText("components/Footer.tsx", "74100d40c20a73", "Produkty")}</h3>
            <ul className="space-y-3">
              <li><Link to="/sklep" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-sklep">{cmsText("components/Footer.tsx", "aa7615c5853fa3", "Sklep")}</Link></li>
              <li><Link to="/pegobrain" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-programy">{cmsText("components/Footer.tsx", "11a45f7a96b69b", "Programy edukacyjne")}</Link></li>
              <li><Link to="/its" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-its">{cmsText("components/Footer.tsx", "98954304d46fdd", "ITS GoBrain")}</Link></li>
              <li><Link to="/its-preschool" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-its-school">{cmsText("components/Footer.tsx", "12e4dabf477491", "ITS GoBrain Pre & School")}</Link></li>
              <li><Link to="/strefa-terapeuty" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-terapeuta">{cmsText("components/Footer.tsx", "bc0021595ba461", "Platforma Terapeuta")}</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-foreground mb-4">{cmsText("components/Footer.tsx", "0d77c0123ad576", "Firma")}</h3>
            <ul className="space-y-3">
              <li><Link to="/szkolenia-i-webinary" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-szkolenia">{cmsText("components/Footer.tsx", "e9f84083d1b185", "Szkolenia")}</Link></li>
              <li><Link to="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-blog">{cmsText("components/Footer.tsx", "35736b92a4f9ed", "Blog")}</Link></li>
              <li><Link to="/kartamowy" className="text-sm text-muted-foreground hover:text-primary transition-colors">Karta Mowy</Link></li>
              <li><Link to="/pytania_faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">Pytania i odpowiedzi (FAQ)</Link></li>
              <li><Link to="/pomoc" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-pomoc">{cmsText("components/Footer.tsx", "515db81f4b9b67", "Pomoc i Kontakt")}</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{cmsText("components/Footer.tsx", "9997ec9b673571", "\u00A9 ")}{new Date().getFullYear()}{cmsText("components/Footer.tsx", "47091bf0a92e7d", "GoBrain Aneta Pakie\u0142a. Wszelkie prawa zastrze\u017Cone.")}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link to="/polityka-prywatnosci" className="hover:text-primary transition-colors" data-testid="link-footer-privacy">{cmsText("components/Footer.tsx", "4a39e3b660090b", "Polityka prywatno\u015Bci")}</Link>
            <Link to="/regulamin" className="hover:text-primary transition-colors" data-testid="link-footer-terms">{cmsText("components/Footer.tsx", "5a803833efb923", "Regulamin")}</Link>
            <Link to="/regulamin-aplikacji" className="hover:text-primary transition-colors" data-testid="link-footer-terms-app">{cmsText("components/Footer.tsx", "5372fe4ff8687a", "Regulamin aplikacji")}</Link>
          </div>
        </div>
      </div>
    </footer>);
}
