import { withBase } from "@/lib/asset";
import { priceOf, fillPrices } from "@/config/prices";
import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { CheckCircle2, ShoppingCart, Shield, CreditCard, Truck, ChevronRight, School, Building2, Users, Star, Mail, Lock, Sparkles } from "lucide-react";
import parentChildImg from "@/assets/parent-child-home.webp";
import { Button } from "@/components/ui/button";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import productItsImg from "@/assets/product-its-gobrain.webp";
import productSchoolImg from "@/assets/product-its-school-ai.webp";
import productTerapeutaImg from "@/assets/product-terapeuta.webp";
import therapistChildImg from "@/assets/therapist-child.webp";
import childrenClassroomImg from "@/assets/children-classroom.webp";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};
const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};
const products = [
    cmsOffer({
        id: "its-etap1",
        badge: "Bestseller",
        badgeColor: "bg-primary text-primary-foreground",
        title: "ITS GoBrain",
        subtitle: "'Zabawy z dźwiękami' — Etap 1",
        price: String(priceOf("its-etap1")),
        priceNote: "PLN (brutto)",
        img: productItsImg,
        imgAlt: "Pudełko produktu ITS GoBrain Etap 1 — interaktywny trening słuchowy",
        target: "Dla dzieci od pi\u0105tego roku \u017cycia \u2014 do stosowania w domu",
        features: [
            "4 poziomy trudności",
            "20 zadań treningowych",
            "Gry bonusowe",
            "Platforma online + aplikacja Android i PC",
            "Dostęp przez przeglądarkę internetową",
            "System automatycznego dostosowania",
        ],
        cta: "Kup teraz",
        ctaHref: AUTOMATER_PRODUCTS.itsEtap1,
        highlight: true,
    }),
    cmsOffer({
        id: "its-etap2",
        badge: "Etap 2",
        badgeColor: "bg-accent/80 text-white",
        title: "ITS GoBrain",
        subtitle: "'Zabawy z dźwiękami' — Etap 2",
        price: String(priceOf("its-etap2")),
        priceNote: "PLN (brutto)",
        img: productItsImg,
        imgAlt: "Pudełko produktu ITS GoBrain Etap 2 — interaktywny trening słuchowy",
        target: "Kontynuacja po Etapie 1 — zaawansowany trening",
        features: [
            "Zaawansowane ćwiczenia słuchowe",
            "Wyższe poziomy trudności",
            "Gry i zadania motywacyjne",
            "Platforma online + aplikacja Android i PC",
            "Wsparcie terapeutyczne w zestawie",
            "Zalecany po ukończeniu Etapu 1",
        ],
        cta: "Kup teraz",
        ctaHref: AUTOMATER_PRODUCTS.itsEtap2,
        highlight: false,
    }),
    cmsOffer({
        id: "its-school",
        badge: "Dla placówek i gabinetów",
        badgeColor: "bg-gradient-to-r from-teal-600 to-emerald-600 text-white",
        title: "ITS GoBrain Pre & School",
        subtitle: "Dedykowana platforma dla instytucji i terapeutów",
        price: String(priceOf("its-school")),
        priceNote: "PLN / rok (brutto)",
        img: productSchoolImg,
        imgAlt: "Program ITS GoBrain Pre & School — interaktywny trening słuchowy dla terapeutów i instytucji",
        imgSrcSet: withBase("/wp-content/themes/gobrain-faithful/dist/img/product-its-school-ai-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/product-its-school-ai-1280w.webp 1280w"),
        target: "Dla terapeutów, gabinetów, szkół, przedszkoli, poradni i ośrodków",
        features: [
            "Nieograniczona liczba użytkowników (1 licencja dla placówki)",
            "BONUS w pakiecie: Produkt Terapeuta (wartość {cena:terapeuta})",
            "Dostęp do programów edukacyjnych: słuch fonemowy, litery, czytanie, uwaga",
            "Baza gotowych pomocy terapeutycznych (PDF) i scenariuszy zajęć",
            "Diagnoza PreTest & PostTest i monitoring postępów",
            "Faktura VAT w cenie",
        ],
        cta: "Zobacz program Pre & School",
        ctaHref: "/its-preschool",
        highlight: false,
        internal: true,
    }),
    cmsOffer({
        id: "terapeuta",
        badge: "Dla specjalistów",
        badgeColor: "bg-foreground text-background",
        title: "Platforma Terapeuta",
        subtitle: "Narzędzie diagnostyczne i terapeutyczne",
        price: String(priceOf("terapeuta")),
        priceNote: "zł",
        img: productTerapeutaImg,
        imgAlt: "Platforma Terapeuta GoBrain",
        imgPosition: "center 15%",
        imgSrcSet: withBase("/wp-content/themes/gobrain-faithful/dist/img/product-terapeuta-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/product-terapeuta-1280w.webp 1280w"),
        target: "Dla terapeutów: logopedów, pedagogów, terapeutów SI, psychologów itp.",
        features: [
            "PreTest i PostTest (diagnoza słuchu)",
            "Monitoring postępów podopiecznych",
            "Ankiety i kwestionariusze",
            "Tytuł Providera GoBrain",
            "Dostęp do szkoleń certyfikacyjnych",
            "Wsparcie techniczne i merytoryczne",
        ],
        cta: "Kup teraz",
        ctaHref: AUTOMATER_PRODUCTS.terapeuta,
        highlight: false,
        internal: false,
    }),
    cmsOffer({
        id: "karty-mowy",
        badge: "Narzędzie cyfrowe",
        badgeColor: "bg-green-500 text-white",
        title: "Karta Mowy",
        subtitle: "Diagnostyka i terapia logopedyczna",
        price: String(priceOf("karty-mowy")),
        priceNote: "PLN (brutto)",
        img: therapistChildImg,
        imgAlt: "Karta Mowy GoBrain — interaktywny trening słuchowy i narzędzie do diagnozy logopedycznej",
        imgPosition: "center 15%",
        imgSrcSet: withBase("/wp-content/themes/gobrain-faithful/dist/img/therapist-child-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/therapist-child-1280w.webp 1280w"),
        target: "Dla logopedów, pedagogów, terapeutów i rodziców",
        features: [
            "Interaktywna karta badania mowy",
            "Gry logopedyczne online",
            "Materiały do druku (PDF)",
            "Diagnoza + analiza wyników w tabelach",
            "Działa offline — dane lokalne",
            "PC (Windows) i Android",
        ],
        cta: "Kup kod aktywacyjny",
        ctaHref: AUTOMATER_PRODUCTS.kartaMowy,
        highlight: false,
        internal: false,
    }),
    {
        id: "programy-edukacyjne",
        badge: "Programy online",
        badgeColor: "bg-purple-600 text-white",
        title: "Programy edukacyjne",
        subtitle: "Interaktywne gry PeGoBrain",
        price: null,
        priceNote: "Dostępne online",
        img: childrenClassroomImg,
        imgAlt: "Programy edukacyjne PeGoBrain — gry logopedyczne i literki",
        imgSrcSet: withBase("/wp-content/themes/gobrain-faithful/dist/img/children-classroom-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/children-classroom-1280w.webp 1280w"),
        target: "Dla dzieci, rodziców, logopedów i nauczycieli",
        features: [
            "Zabawy logopedyczne (10 gier z głoskami)",
            "Zabawy z literkami (8 zestawów)",
            "Kreatywny brzdąc — aktywności twórcze",
            "Dostępne w przeglądarce internetowej",
            "Opracowane przez Anetę Pakieła",
            "Kompatybilne z ITS GoBrain",
        ],
        cta: "Zobacz programy",
        ctaHref: "/pegobrain",
        highlight: false,
        internal: true,
    },
];
export default function SklepPage() {
    const sklepSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Sklep ITS GoBrain",
        description: "Kupuj licencje ITS GoBrain dla domu, gabinetu terapeutycznego lub szkoly.",
        url: "https://gobrain.pl/sklep",
        publisher: { "@id": "https://gobrain.pl/#organization" },
        mainEntity: {
            "@type": "ItemList",
            itemListElement: products
                .filter((p) => p.price)
                .map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                    "@type": "Product",
                    name: `${p.title} — ${p.subtitle}`,
                    description: p.target,
                    offers: {
                        "@type": "Offer",
                        price: p.price,
                        priceCurrency: "PLN",
                        availability: "https://schema.org/InStock",
                    },
                },
            })),
        },
    };
    return (<div className="bg-background font-sans pt-16">
      <SEO title="Sklep – kup licencję ITS GoBrain" description="Kup licencję ITS GoBrain dla domu, gabinetu terapeutycznego lub szkoły. Trening słuchowy dla dzieci od 5 lat. Bezpieczna płatność online." canonical="/sklep"/>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(sklepSchema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="py-16 md:py-24 bg-card/30 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <ShoppingCart className="w-4 h-4"/>{cmsText("pages/SklepPage.tsx", "5defc1e55145ab", "Sklep GoBrain")}</motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 tracking-tight">{cmsText("pages/SklepPage.tsx", "37c51acb68bff4", "Wybierz program")}{" "}<br className="hidden md:block"/>{cmsText("pages/SklepPage.tsx", "43a7e6f45d3246", "dopasowany do potrzeb")}</motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              {'Interaktywny trening słuchowy dla dzieci od piątego roku życia. Bezpieczna płatność, natychmiastowy dostęp, faktura VAT.'}
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              {[
            { icon: Shield, label: "Bezpieczna płatność" },
            { icon: Truck, label: "Natychmiastowy dostęp" },
            { icon: CreditCard, label: "Faktura VAT" },
        ].map(({ icon: Icon, label }) => (<div key={label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-primary"/>
                  <span>{label}</span>
                </div>))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((p) => (<motion.div key={p.id} variants={fadeInUp} className={`relative flex flex-col rounded-2xl border ${p.id === 'its-school' ? "border-2 border-teal-500 shadow-xl shadow-teal-500/15" : p.highlight ? "border-primary shadow-xl shadow-primary/10" : "border-border"} bg-card overflow-hidden`}>
                {/* Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${p.badgeColor}`}>
                    {p.badge}
                  </span>
                </div>

                {/* Image */}
                <div className="relative overflow-hidden bg-muted h-48">
                  <img src={p.img} srcSet={(p as {
            imgSrcSet?: string;
        }).imgSrcSet} sizes="(max-width: 768px) 100vw, 33vw" alt={p.imgAlt} className="w-full h-full object-cover" style={p.imgPosition ? { objectPosition: p.imgPosition } : undefined} loading="lazy" decoding="async"/>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <h2 className="text-lg font-bold text-foreground">{p.title}</h2>
                  <p className={`text-sm font-medium mb-2 ${p.id === 'its-school' ? "text-teal-700 font-semibold" : "text-primary"}`}>{p.subtitle}</p>
                  <p className="text-xs text-muted-foreground mb-4">{p.target}</p>

                  {/* Price */}
                  <div className="mb-5">
                    {p.price ? (<div>
                        <span className="text-3xl font-extrabold text-foreground">{p.price}</span>
                        <span className="text-sm text-muted-foreground ml-1">{p.priceNote}</span>
                      </div>) : (<span className="text-lg font-semibold text-muted-foreground">{p.priceNote}</span>)}
                    {p.id === 'its-school' && (<div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200/80 text-xs font-bold">
                        <Sparkles className="w-3.5 h-3.5 text-teal-600"/>
                        <span>{cmsText("pages/SklepPage.tsx", "c6737d6ed37ba9", "W pakiecie: Produkt Terapeuta ({cena:terapeuta}) GRATIS")}</span>
                      </div>)}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6 flex-1">
                    {p.features.map((f) => fillPrices(f)).map((f) => (<li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className={`w-4 h-4 ${p.id === 'its-school' ? "text-teal-600" : "text-primary"} mt-0.5 shrink-0`}/>
                        {f}
                      </li>))}
                  </ul>

                  {/* CTA */}
                  <Button asChild className={`w-full font-semibold ${p.id === 'its-school' ? "bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-lg shadow-teal-900/20 border-0" : p.highlight ? "shadow-lg shadow-primary/20" : ""}`} variant={p.id === 'its-school' ? "default" : p.highlight ? "default" : "outline"}>
                    {p.internal ? (<Link to={p.ctaHref}>
                        {p.id === 'its-school' ? <Sparkles className="w-4 h-4 mr-2"/> : <ShoppingCart className="w-4 h-4 mr-2"/>}
                        {p.cta}
                      </Link>) : (<a href={p.ctaHref} target={p.ctaHref.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                        <ShoppingCart className="w-4 h-4 mr-2"/>
                        {p.cta}
                      </a>)}
                  </Button>
                  {p.id === 'its-school' ? (<p className="flex items-center justify-center gap-1 text-xs text-teal-700 font-medium mt-2">
                      <ChevronRight className="w-3 h-3 text-teal-600"/>{cmsText("pages/SklepPage.tsx", "913295d34f748c", "Przejd\u017A do pe\u0142nej oferty dla plac\u00F3wek")}</p>) : !p.internal ? (<p className="flex items-center justify-center gap-1 text-xs text-muted-foreground mt-2">
                      <Lock className="w-3 h-3"/>{cmsText("pages/SklepPage.tsx", "079789423a6101", "Bezpieczna p\u0142atno\u015B\u0107 przez Automater.pl")}</p>) : null}
                </div>
              </motion.div>))}
          </motion.div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="py-20 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <ChevronRight className="w-4 h-4"/>
              <span>{cmsText("pages/SklepPage.tsx", "3d981aa6b94236", "Wygl\u0105d sesji treningowej")}</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold text-foreground mb-4">{cmsText("pages/SklepPage.tsx", "ee2b0cdb2da965", "Jak wygl\u0105da interaktywny trening s\u0142uchowy?")}</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">{cmsText("pages/SklepPage.tsx", "f702bebe04b7d7", "Atrakcyjna grafika i anga\u017Cuj\u0105ce \u0107wiczenia \u2014 dziecko \u0107wiczy, nie zdaj\u0105c sobie sprawy, \u017Ce pracuje.")}</motion.p>
          </motion.div>

          <div className="overflow-hidden -mx-4">
            <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} className="flex gap-4 w-max">
              {[
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-1.webp"), alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptakami na półkach" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-2.webp"), alt: "GoBrain interaktywny trening słuchowy — zadanie z domkami i chłopcem" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-3.png"), alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z krową i owcą" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-4.webp"), alt: "GoBrain interaktywny trening słuchowy — zadanie z kulami na półkach w cyrku" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-5.webp"), alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptaszkiem przy zamkach" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-6.png"), alt: "GoBrain interaktywny trening słuchowy — wyniki Hall of Fame po treningu" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-1.webp"), alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptakami na półkach" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-2.webp"), alt: "GoBrain interaktywny trening słuchowy — zadanie z domkami i chłopcem" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-3.png"), alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z krową i owcą" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-4.webp"), alt: "GoBrain interaktywny trening słuchowy — zadanie z kulami na półkach w cyrku" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-5.webp"), alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptaszkiem przy zamkach" },
            { src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-6.png"), alt: "GoBrain interaktywny trening słuchowy — wyniki Hall of Fame po treningu" },
        ].map((img, i) => (<div key={i} className="flex-shrink-0 w-72 rounded-2xl overflow-hidden border border-border shadow-md">
                  <img src={img.src} alt={img.alt} className="w-full h-44 object-cover" loading="lazy"/>
                </div>))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsCarousel title="Co mówią nasi klienci?" subtitle="Dołącz do ponad 5 000 rodzin i setek terapeutów, którzy już zaufali GoBrain."/>

      {/* How to buy */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center">
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-foreground mb-10">{cmsText("pages/SklepPage.tsx", "29d54cf3c7e589", "Jak kupi\u0107 i zacz\u0105\u0107?")}</motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              {[
            { n: "1", title: "Wybierz produkt", desc: "Kliknij 'Kup teraz' przy wybranym programie. Zostaniesz przekierowany na bezpieczną platformę płatności." },
            { n: "2", title: "Opłać i odbierz kod", desc: "Po opłaceniu zamówienia otrzymasz mailem unikalny kod aktywacyjny — natychmiast po zaksięgowaniu płatności." },
            { n: "3", title: "Zainstaluj i trenuj", desc: "Pobierz aplikację na Android lub PC, albo korzystaj przez przeglądarkę. Wpisz kod i zacznij trening!" },
        ].map((step) => (<motion.div key={step.n} variants={fadeInUp} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold">{step.n}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>))}
            </div>

            <motion.div variants={fadeInUp} className="mt-12 pt-8 border-t border-border text-sm text-muted-foreground">{cmsText("pages/SklepPage.tsx", "0e3285c7068ac1", "Masz pytania?")}{" "}
              <Link to="/pytania_faq" className="text-primary hover:underline font-medium">{cmsText("pages/SklepPage.tsx", "7a223a7b56f51e", "Sprawd\u017A FAQ")}</Link>{" "}{cmsText("pages/SklepPage.tsx", "aea8f9042bbb58", "lub")}{" "}
              <Link to="/pomoc" className="text-primary hover:underline font-medium">{cmsText("pages/SklepPage.tsx", "46d62e5e9b33ff", "skontaktuj si\u0119 z nami")}</Link>{cmsText("pages/SklepPage.tsx", "7982294a9eb61e", ".")}</motion.div>
          </motion.div>
        </div>
      </section>

      {/* Provider Section */}
      <section className="py-16 md:py-24 border-t border-border bg-gradient-to-br from-slate-900 via-primary/90 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"/>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"/>
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-semibold mb-6">
                <Building2 className="w-4 h-4"/>{cmsText("pages/SklepPage.tsx", "b0723c9f0f162f", "Program partnerski")}</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{cmsText("pages/SklepPage.tsx", "4ad4249c9299e3", "Zosta\u0144 Providerem GoBrain")}</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">{cmsText("pages/SklepPage.tsx", "2f4b49b02ad165", "Do\u0142\u0105cz do sieci plac\u00F3wek i terapeut\u00F3w korzystaj\u0105cych z GoBrain na co dzie\u0144. Uzyskaj dost\u0119p do specjalnych warunk\u00F3w, wsparcia i narz\u0119dzi dla profesjonalist\u00F3w.")}</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
            {
                icon: <Users className="w-6 h-6"/>,
                title: "Licencje grupowe",
                desc: "Pakietowy dostęp do programu dla całej placówki lub gabinetu — wygodnie, bez limitów stanowisk.",
            },
            {
                icon: <Star className="w-6 h-6"/>,
                title: "Preferencyjne ceny",
                desc: "Specjalne warunki handlowe, rabaty i pierwszeństwo dostępu do nowych modułów programu.",
            },
            {
                icon: <School className="w-6 h-6"/>,
                title: "Wsparcie merytoryczne",
                desc: "Szkolenia, materiały dydaktyczne i bezpośredni kontakt z zespołem GoBrain dla Twoich pracowników.",
            },
        ].map((item, i) => (<div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15">
                  <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                </div>))}
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/15 flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <p className="font-semibold text-lg mb-1">{cmsText("pages/SklepPage.tsx", "64c63e1b16049a", "Zainteresowany programem Provider?")}</p>
                <p className="text-white/70 text-sm">{cmsText("pages/SklepPage.tsx", "7b9c7261a320ea", "Skontaktuj si\u0119 z nami \u2014 przygotujemy ofert\u0119 dopasowan\u0105 do potrzeb Twojej plac\u00F3wki lub gabinetu.")}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold h-12 px-6" asChild>
                  <a href="mailto:gobrainterapeuta@gmail.com?subject=Program%20Provider%20GoBrain">
                    <Mail className="w-4 h-4 mr-2"/>{cmsText("pages/SklepPage.tsx", "88a955959923bc", "Napisz do nas")}</a>
                </Button>
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 h-12 px-6 bg-transparent" asChild>
                  <a href="tel:+48608650435">{cmsText("pages/SklepPage.tsx", "fe4af08085d12d", "tel. 608 650 435")}</a>
                </Button>
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 h-12 px-6 bg-transparent" asChild>
                  <a href="tel:+48572557326">{cmsText("pages/SklepPage.tsx", "86d294f5a1a17c", "tel. 572 557 326")}</a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary/5 border-t border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-foreground mb-3">{cmsText("pages/SklepPage.tsx", "8cac912dde6bf4", "Gotowy na zmian\u0119?")}</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-8 max-w-xl mx-auto">{cmsText("pages/SklepPage.tsx", "7cf352d2a0fd4e", "Do\u0142\u0105cz do tysi\u0119cy rodzin, kt\u00F3re ju\u017C poprawi\u0142y koncentracj\u0119 i wyniki edukacyjne swoich dzieci.")}</motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="font-semibold shadow-lg shadow-primary/20 h-14 px-8 text-base" asChild>
                <a href={AUTOMATER_PRODUCTS.itsEtap1} target="_blank" rel="noopener noreferrer">
                  <ShoppingCart className="w-5 h-5 mr-2"/>{cmsText("pages/SklepPage.tsx", "0d9aa03fc0b66b", "Kup kod aktywacyjny")}</a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base bg-background" asChild>
                <Link to="/its">{cmsText("pages/SklepPage.tsx", "779198af8bab8b", "Dowiedz si\u0119 wi\u0119cej ")}<ChevronRight className="w-4 h-4 ml-1"/>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>);
}
