import { DecisionNote } from "@/components/site/kit";
import { withBase } from "@/lib/asset";
import { priceOf, fillPrices } from "@/config/prices";
import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { CheckCircle2, School, Users, ShieldCheck, BarChart3, Clock, ChevronRight, Mail, Phone, GraduationCap, Stethoscope, Building2, Heart, Sparkles, Brain, Volume2, BookOpen, Ear, TrendingUp, Activity, FileText, FileDown, SlidersHorizontal, Puzzle, BadgeCheck, Zap, Laptop, Printer, Target, Check, Gift, Calculator, } from "lucide-react";
import { Button } from "@/components/ui/button";
import childrenClassroomImg from "@/assets/children-classroom.webp";
import itsSchoolBoyTabletImg from "@/assets/its-school-boy-tablet.webp";
import therapistDashboardImg from "@/assets/therapist-dashboard.webp";
import childTabletGame1Img from "@/assets/child-tablet-game1.jpg";
import { gb } from "@/components/site/brand";
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
export default function ItsSchoolPage() {
    return (<div className="min-h-screen bg-background font-sans pt-16">
      <SEO title="ITS GoBrain dla szkół – trening słuchowy w edukacji" description="Wdraż ITS GoBrain w swojej szkole. Program treningu słuchowego wspierający uczniów z trudnościami w koncentracji, czytaniu i pisaniu." canonical="/its-preschool"/>
      <Helmet>
        <link rel="preload" as="image" href={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/children-classroom-1280w.webp"))} imageSrcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/children-classroom-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/children-classroom-1280w.webp 1280w"))} imageSizes="(max-width: 1024px) 100vw, 50vw"/>
        <script type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "ITS GoBrain Pre & School",
            "url": "https://gobrain.pl/its-preschool/",
            "description": "Program treningu sluchowego dla szkol i przedszkoli — bez limitu uzytkownikow. Wspiera uczniow z trudnosciami w koncentracji, czytaniu i pisaniu.",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "Windows, macOS, ChromeOS, Android, iOS",
            "inLanguage": "pl",
            "availableOnDevice": "Desktop, Mobile, Tablet",
            "offers": {
                "@type": "Offer",
                "name": "Licencja szkolna ITS GoBrain Pre & School",
                "url": "https://gobrain.pl/its-preschool/",
                "price": String(priceOf("its-school")),
                "priceCurrency": "PLN",
                "priceSpecification": {
                    "@type": "UnitPriceSpecification",
                    "price": String(priceOf("its-school")),
                    "priceCurrency": "PLN",
                    "unitText": "rok"
                },
                "availability": "https://schema.org/InStock",
                "seller": { "@id": "https://gobrain.pl/#organization" }
            },
            "publisher": { "@id": "https://gobrain.pl/#organization" },
            "brand": { "@id": "https://gobrain.pl/#organization" },
            "audience": {
                "@type": "Audience",
                "audienceType": "Szkoly podstawowe, przedszkola, poradnie psychologiczno-pedagogiczne"
            }
        })}</script>
      </Helmet>

      {/* ─── FULL-WIDTH HERO: DUŻE ZDJĘCIE W TLE (JAK NA INNYCH STRONACH) ─── */}
      <section className="relative min-h-[620px] lg:min-h-[720px] flex items-center overflow-hidden bg-slate-950 text-white">
        {/* DUŻE ZDJĘCIE W TLE */}
        <div className="absolute inset-0 z-0">
          <img src={childrenClassroomImg} srcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/children-classroom-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/children-classroom-1280w.webp 1280w"))} sizes="100vw" alt="Dzieci w klasie szkolnej korzystają z programu ITS GoBrain Pre & School — trening słuchowy w placówce" className="w-full h-full object-cover object-center lg:object-[center_35%] scale-105" fetchPriority="high" decoding="async"/>
          {/* Wielowarstwowy gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-teal-950/45 lg:from-slate-950/95 lg:via-slate-950/75 lg:to-transparent"/>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40"/>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Tekst Hero */}
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="lg:col-span-7">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md">
                <School className="w-4 h-4 text-teal-300"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "bb41f98bf81e09", "Dla gabinet\u00F3w, szk\u00F3\u0142, przedszkoli i poradni \u2022 Bez limitu dzieci"))}</motion.div>

              <motion.h1 variants={fadeInUp} className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "0582947026a39c", "ITS GoBrain"))}{" "}
                <span className="whitespace-nowrap bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-200 bg-clip-text text-transparent">{gb(cmsText("pages/ItsSchoolPage.tsx", "bc38a581c6c690", "Pre & School"))}</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg sm:text-xl font-semibold text-teal-200 mb-4 leading-snug">{gb(cmsText("pages/ItsSchoolPage.tsx", "5ce914e3aa1dd2", "Program, kt\u00F3ry wychodzi poza stary schemat terapii."))}</motion.p>

              <motion.p variants={fadeInUp} className="text-base text-slate-300 mb-8 leading-relaxed max-w-xl">{gb(cmsText("pages/ItsSchoolPage.tsx", "a6dbbce2da948d", "Po\u0142\u0105czenie neuroaktywnej stymulacji s\u0142uchowej, bogatego pakietu program\u00F3w edukacyjno-logopedycznych oraz gotowych pomocy i scenariuszy do druku (PDF). Zbudowany, by anga\u017Cowa\u0107 dziecko i przynosi\u0107 natychmiastowe rezultaty."))}</motion.p>

              {/* Cena i CTA */}
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 mb-8">
                <Button size="lg" className="h-14 px-8 text-base font-bold bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-xl shadow-teal-900/40 border-0" asChild>
                  <a href="https://automater.pl/rest/order-viewer/buy/979412" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/ItsSchoolPage.tsx", "c9dcbff51636f0", "Zam\u00F3w licencj\u0119 \u2014 {cena:its-school}"))}<ChevronRight className="ml-2 w-4 h-4"/>
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-base font-medium border-white/25 text-white hover:bg-white/10 bg-black/20 backdrop-blur-sm" asChild>
                  <Link to="/strefa-terapeuty">{gb(cmsText("pages/ItsSchoolPage.tsx", "be4edd8a706c94", "Strefa terapeuty"))}</Link>
                </Button>
              </motion.div>

              {/* Pigułka korzyści */}
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-5 py-2.5 text-sm text-slate-200">
                <span className="font-extrabold text-teal-300 text-base">{gb(cmsPrice("its-school", "1499 PLN / rok"))}</span>
                <span className="text-slate-400">{gb(cmsText("pages/ItsSchoolPage.tsx", "60b40be2fb4bdd", "\u2022"))}</span>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "fdf740e8096083", "Nielimitowana liczba uczni\u00F3w"))}</span>
                <span className="text-slate-400">{gb(cmsText("pages/ItsSchoolPage.tsx", "725539bbd90c7b", "\u2022"))}</span>
                <span className="text-emerald-300 font-semibold">{gb(cmsText("pages/ItsSchoolPage.tsx", "bb3795b038ed31", "Faktura VAT"))}</span>
              </motion.div>
            </motion.div>

            {/* Prawa kolumna Hero: Szklane kafelki z kluczowymi atutami */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="lg:col-span-5 flex flex-col gap-3.5">
              {gb([
            {
                icon: Brain,
                title: "Neuroaktywny trening adaptacyjny",
                desc: "Dopasowuje się do poziomu dziecka — idealny tam, gdzie inne metody są za trudne.",
                color: "text-teal-300 bg-teal-500/20 border-teal-400/30",
            },
            {
                icon: Puzzle,
                title: "Programy edukacyjne & logopedyczne",
                desc: "Słuch fonemowy, nauka liter, płynne czytanie, ćwiczenia pamięci i koncentracji.",
                color: "text-blue-300 bg-blue-500/20 border-blue-400/30",
            },
            {
                icon: FileDown,
                title: "Pomoce PDF & scenariusze zajęć",
                desc: "Gotowe materiały do druku budujące owocną relację dziecko-terapeuta.",
                color: "text-emerald-300 bg-emerald-500/20 border-emerald-400/30",
            },
            {
                icon: Users,
                title: "Gabinet, grupa i cała klasa",
                desc: "Praca 1:1 na tablecie lub zespołowa na tablicy interaktywnej — bez limitu dzieci.",
                color: "text-purple-300 bg-purple-500/20 border-purple-400/30",
            },
        ].map((card, i) => (<div key={i} className="bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-4 hover:border-teal-400/40 transition-colors shadow-xl">
                  <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center shrink-0 border mt-0.5`}>
                    <card.icon className="w-5 h-5"/>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base leading-snug mb-1">{gb(card.title)}</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{gb(card.desc)}</p>
                  </div>
                </div>)))}
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── DLA KOGO: PRECYZYJNE GRUPY DOCELOWE (PREMIUM KAFELKI) ─── */}
      <section className="py-20 md:py-28 bg-slate-50/80 bg-glow">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4 border border-teal-200">
              <Users className="w-4 h-4 text-teal-600"/>
              <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "555ba604968a08", "Dedykowane \u015Brodowisko dla specjalist\u00F3w"))}</span>
            </div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "7a88b5c9e5f6d4", "Dla kogo stworzyli\u015Bmy "))}<span className="whitespace-nowrap text-teal-600">{gb(cmsText("pages/ItsSchoolPage.tsx", "4ccf33443e914b", "Pre & School"))}</span>{gb(cmsText("pages/ItsSchoolPage.tsx", "a4d537d678f610", "?"))}</motion.h2>
            <motion.p variants={fadeInUp} className="text-base sm:text-lg text-muted-foreground leading-relaxed">{gb(cmsText("pages/ItsSchoolPage.tsx", "e65d57603ea145", "Elastyczna licencja plac\u00F3wkowa zaprojektowana do pracy indywidualnej 1:1, w ma\u0142ych grupach terapeutycznych oraz z ca\u0142ymi klasami."))}</motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gb([
            {
                icon: Stethoscope,
                color: "bg-teal-100 text-teal-700 border-teal-200",
                tag: "Gabinety & Poradnie",
                title: "Gabinety Logopedyczne i Terapeutyczne",
                desc: "Dla logopedów, neurologopedów i terapeutów pedagogicznych. Praca z dziesiątkami pacjentów bez dodatkowych opłat, urozmaicenie ćwiczeń tradycyjnych.",
                bullets: ["Praca 1:1 na tablecie/laptopie", "Generowanie raportów dla rodziców", "Pomoce PDF do stolika"],
            },
            {
                icon: School,
                color: "bg-blue-100 text-blue-700 border-blue-200",
                tag: "Edukacja wczesnoszkolna",
                title: "Szkoły Podstawowe & Świetlice",
                desc: "Zajęcia korekcyjno-kompensacyjne, rewalidacja, wsparcie uczniów ze SPE oraz dynamiczne zajęcia grupowe na tablicach interaktywnych.",
                bullets: ["Praca z całą klasą na tablicy", "Zajęcia wyrównawcze ze SPE", "Lepsza uwaga na lekcjach"],
            },
            {
                icon: GraduationCap,
                color: "bg-purple-100 text-purple-700 border-purple-200",
                tag: "Specjaliści w oświacie",
                title: "Szkolni Logopedzi i Pedagodzy",
                desc: "Kompletne narzędzie metodyczne do diagnozy i codziennej terapii. Dostęp do gotowych scenariuszy zajęć i testów przesiewowych (Pre/PostTest).",
                bullets: ["Gotowe konspekty zajęć", "Oszczędność czasu na przygotowaniach", "Diagnoza przesiewowa"],
            },
            {
                icon: Sparkles,
                color: "bg-amber-100 text-amber-800 border-amber-200",
                tag: "Wczesny start (od 5 lat)",
                title: "Przedszkola & Oddziały Przedszkolne",
                desc: "Wczesna profilaktyka wad wymowy, nauka liter, stymulacja uwagi i percepcji słuchowej w formie angażujących gier i animacji.",
                bullets: ["Nauka liter i alfabetu", "Zapobieganie wadom wymowy", "Forma kolorowej gry"],
            },
            {
                icon: Building2,
                color: "bg-emerald-100 text-emerald-700 border-emerald-200",
                tag: "Terapia specjalistyczna",
                title: "Ośrodki Wczesnej Interwencji & SPE",
                desc: "Dla placówek pracujących z dziećmi z autyzmem, alalią, ORM, niedosłuchem, CAPD i ADHD. Adaptacyjny poziom trudności radzi sobie w najtrudniejszych przypadkach.",
                bullets: ["Niski próg wejścia (bez frustracji)", "Adaptacja do możliwości dziecka", "Stałe monitorowanie postępów"],
            },
            {
                icon: BadgeCheck,
                color: "bg-rose-100 text-rose-700 border-rose-200",
                tag: "Licencja nielimitowana",
                title: "Poradnie Psychologiczno-Pedagogiczne",
                desc: "Wieloaspektowa diagnoza i trening słuchowy dla rejonu. Jedna opłata roczna pokrywa wszystkich specjalistów i pacjentów w placówce.",
                bullets: ["1 licencja = wszyscy specjaliści", "Brak limitów stanowiskowych", "Faktura VAT na placówkę"],
            },
        ].map((item, idx) => (<motion.div key={idx} variants={fadeInUp} className="bg-white ring-1 ring-slate-200/80 rounded-3xl shadow-sm p-7 shadow-sm hover:shadow-xl hover:border-teal-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl ${item.color} border flex items-center justify-center`}>
                      <item.icon className="w-6 h-6"/>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                      {gb(item.tag)}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2.5 leading-snug">{gb(item.title)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{gb(item.desc)}</p>
                </div>
                <div className="pt-4 border-t border-border/80 space-y-2">
                  {gb(item.bullets.map((bullet, bIdx) => (<div key={bIdx} className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0"/>
                      <span>{gb(bullet)}</span>
                    </div>)))}
                </div>
              </motion.div>)))}
          </motion.div>
        </div>
      </section>

      {/* ─── CO ZAWIERA LICENCJA PRE & SCHOOL (3 KONTENERY W TYM BONUS TERAPEUTA 799 ZŁ) ─── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold uppercase tracking-wider mb-3">
              <Gift className="w-4 h-4 text-teal-600"/>
              <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "dfe8892f4762d8", "Platforma Terapeuta o warto\u015Bci {cena:terapeuta} w cenie licencji"))}</span>
            </div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-3">{gb(cmsText("pages/ItsSchoolPage.tsx", "ca88b89e6fd887", "Co dok\u0142adnie zawiera licencja "))}<span className="whitespace-nowrap text-teal-600">{gb(cmsText("pages/ItsSchoolPage.tsx", "0abbb3dce3cb5a", "Pre & School"))}</span>{gb(cmsText("pages/ItsSchoolPage.tsx", "e6683ad13d11ff", "?"))}</motion.h2>
            <motion.p variants={fadeInUp} className="text-base text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/ItsSchoolPage.tsx", "0659df0146990f", "Wszystko, czego potrzebuje nowoczesny gabinet, przedszkole lub szko\u0142a \u2014 w\u0142\u0105cznie z pe\u0142n\u0105 licencj\u0105 terapeutyczn\u0105 w pakiecie."))}</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Kontener 1: Narzędzia interaktywne */}
            <div className="bg-card rounded-3xl p-7 border border-border shadow-sm flex flex-col justify-between hover:border-teal-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
                    <Laptop className="w-6 h-6"/>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{gb(cmsText("pages/ItsSchoolPage.tsx", "66032639adc5b0", "Platforma Cyfrowa"))}</h3>
                    <p className="text-xs text-muted-foreground">{gb(cmsText("pages/ItsSchoolPage.tsx", "b16d892040eaf9", "Dost\u0119p w chmurze 24/7"))}</p>
                  </div>
                </div>
                <ul className="space-y-3.5 text-xs sm:text-sm text-foreground/90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "e2541cc33dec17", "Trening stymulacji s\u0142uchowej"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "0c169be99f52e8", "z adaptacyjnym poziomem trudno\u015Bci"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "d8b950b1722d95", "Dost\u0119p do program\u00F3w edukacyjnych:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "06462797300e26", "s\u0142uch fonemowy, litery, czytanie, pami\u0119\u0107 i uwaga"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "d433a5f4c64032", "Panel diagnostyczny:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "c9afba8fa0269c", "monitoring wynik\u00F3w i historia sesji podopiecznych"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "5907eeb6d8bbbc", "Raporty do druku:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "88755322b08a58", "automatyczne podsumowania dla rodzica i dyrekcji"))}</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "7e2f4c7e729cc8", "Komputery, tablety, tablice"))}</span>
                <span className="font-bold text-teal-700">{gb(cmsText("pages/ItsSchoolPage.tsx", "caf4ce3487a2d6", "Dost\u0119p 24/7"))}</span>
              </div>
            </div>

            {/* Kontener 2: Pomoce do druku i warunki licencyjne */}
            <div className="bg-card rounded-3xl p-7 border border-border shadow-sm flex flex-col justify-between hover:border-emerald-300 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Printer className="w-6 h-6"/>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{gb(cmsText("pages/ItsSchoolPage.tsx", "760192f1083554", "Materia\u0142y do Druku"))}</h3>
                    <p className="text-xs text-muted-foreground">{gb(cmsText("pages/ItsSchoolPage.tsx", "c7a9234435b653", "Gwarancja ekonomiczna dla plac\u00F3wki"))}</p>
                  </div>
                </div>
                <ul className="space-y-3.5 text-xs sm:text-sm text-foreground/90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "fbaee9fde6bbfc", "Baza pomocy terapeutycznych (PDF):"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "047a1d50df9c62", "karty pracy do pobrania i druku"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "0bc8d4b59e1e34", "Gotowe scenariusze zaj\u0119\u0107:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "329c54b5b5dda3", "konspekty metodyczne dla logoped\u00F3w i nauczycieli"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "eb7bcdbc82b804", "Bez limitu dzieci:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "c50877a0eb133a", "nielimitowana liczba uczni\u00F3w na 1 rocznej licencji"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "ba02b6847e0cb3", "Brak limit\u00F3w dobowych:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "201dbbe2289150", "trenuj z dowoln\u0105 liczb\u0105 dzieci w grafiku"))}</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "c787095dc11ed2", "Faktura VAT automatycznie"))}</span>
                <span className="font-bold text-emerald-700">{gb(cmsText("pages/ItsSchoolPage.tsx", "9517f494260039", "Licencja plac\u00F3wkowa"))}</span>
              </div>
            </div>

            {/* Kontener 3: BONUS — Produkt Terapeuta (Wartość {cena:terapeuta}) */}
            <div className="bg-gradient-to-b from-teal-50/80 via-card to-emerald-50/60 rounded-3xl p-7 border-2 border-teal-500 shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-teal-600 transition-all">
              {/* Odznaka bonusu */}
              <div className="absolute top-0 right-0 bg-gradient-to-l from-teal-600 to-emerald-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-bl-2xl shadow-sm flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "46fa8694deaeef", "Bonus w pakiecie"))}</span>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-6 mt-1">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white flex items-center justify-center shadow-md shadow-teal-600/30">
                    <Stethoscope className="w-6 h-6"/>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{gb(cmsText("pages/ItsSchoolPage.tsx", "01e5a1392b06b0", "Produkt Terapeuta"))}</h3>
                    <p className="text-xs font-bold text-teal-700">{gb(cmsText("pages/ItsSchoolPage.tsx", "ac84a943010832", "Warto\u015B\u0107 regularna: {cena:terapeuta}"))}</p>
                  </div>
                </div>
                <ul className="space-y-3.5 text-xs sm:text-sm text-foreground/90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "f6150c787cd925", "Pe\u0142na licencja terapeutyczna:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "123df800c7551e", "profesjonalne narz\u0119dzie do gabinetu w cenie pakietu"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "4bf7bd19eda52c", "Diagnoza PreTest & PostTest:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "eccba3c60090f2", "obiektywny pomiar percepcji s\u0142uchowej przed i po cyklu"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "a5b10a8124002b", "Nadz\u00F3r nad treningami w domu:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "177ec44f78eb07", "mo\u017Cliwo\u015B\u0107 zlecania i podgl\u0105du \u0107wicze\u0144 domowych"))}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                    <span><strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "f85b7f7b8a9197", "Komplet narz\u0119dzi Providera:"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "9ac17c57bb5594", "indywidualne \u015Bcie\u017Cki i dokumentacja kliniczna"))}</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 pt-4 border-t border-teal-200 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{gb(cmsText("pages/ItsSchoolPage.tsx", "7f16c89ed12231", "Warto\u015B\u0107: "))}<span className="line-through font-semibold text-slate-400">{gb(cmsPrice("terapeuta", "799 z\u0142"))}</span></span>
                <span className="font-black text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-lg">{gb(cmsText("pages/ItsSchoolPage.tsx", "b2727b4bc08181", "W pakiecie: GRATIS"))}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PANEL TERAPEUTY & DANE KLINICZNE (NOWOCZESNY DASHBOARD SHOWCASE) ─── */}
      <section className="py-20 md:py-28 bg-slate-50/80 bg-glow">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-6 order-2 lg:order-1">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4 border border-teal-200">
                <BarChart3 className="w-4 h-4 text-teal-600"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "657a8664109ef8", "Panel Diagnostyczny Terapeuty"))}</motion.div>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "22f575b8474d59", "Pe\u0142ny wgl\u0105d w post\u0119py ka\u017Cdego dziecka"))}</motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground text-base leading-relaxed mb-6">{gb(cmsText("pages/ItsSchoolPage.tsx", "8c5bbb28f78405", "Intuicyjny pulpit w chmurze pozwala b\u0142yskawicznie monitorowa\u0107 wyniki prowadzonych terapii. Masz dost\u0119p do dok\u0142adnej historii sesji, czasu reakcji i procentowej skuteczno\u015Bci r\u00F3\u017Cnicowania bod\u017Ac\u00F3w s\u0142uchowych."))}</motion.p>

              {/* 4 konkretne metryki wartości */}
              <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4">
                {gb([
            { value: "100%", label: "Obiektywizmu diagnozy", desc: "Twarde dane z PreTestów i PostTestów" },
            { value: "PDF", label: "Raporty do druku", desc: "Gotowe zestawienia postępów dla rodzica" },
            { value: "∞", label: "Bez limitu dzieci", desc: "1 licencja dla wszystkich uczniów placówki" },
            { value: "24/7", label: "Dostęp w chmurze", desc: "Komputer, tablet i tablica interaktywna" },
        ].map((stat, sIdx) => (<motion.div key={sIdx} variants={fadeInUp} className="bg-card rounded-2xl border border-border p-4 hover:border-teal-300 transition-colors shadow-sm">
                    <p className="text-2xl sm:text-3xl font-black text-teal-600 mb-1">{gb(stat.value)}</p>
                    <p className="text-xs font-bold text-foreground mb-1">{gb(stat.label)}</p>
                    <p className="text-[11px] text-muted-foreground leading-tight">{gb(stat.desc)}</p>
                  </motion.div>)))}
              </motion.div>
            </motion.div>

            {/* Dashboard Screenshot */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-6 order-1 lg:order-2 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-teal-100 bg-white">
                <img src={therapistDashboardImg} alt="Panel terapeuty ITS GoBrain Pre & School" className="w-full object-cover" loading="lazy" decoding="async"/>
              </div>
              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2.5 bg-slate-950 text-white rounded-2xl px-4 py-2.5 shadow-xl border border-teal-500/30 text-xs font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "bec3cdca6a0e7c", "Pulpit dost\u0119pny na \u017Cywo"))}</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── SUPER ZALETA: ROZWINIĘCIE PROGRAMÓW EDUKACYJNYCH I LOGOPEDYCZNYCH ─── */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background via-teal-50/20 to-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4 border border-teal-200 shadow-sm">
              <Sparkles className="w-4 h-4 text-teal-600"/>
              <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "a3392247f8055c", "Najwi\u0119kszy atut platformy dla terapeut\u00F3w i nauczycieli"))}</span>
            </div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "f8a78b7bfa11be", "Zintegrowane Programy "))}<span className="text-teal-600">{gb(cmsText("pages/ItsSchoolPage.tsx", "c60a6f57205bb5", "Edukacyjne & Logopedyczne"))}</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-base sm:text-lg leading-relaxed">{gb(cmsText("pages/ItsSchoolPage.tsx", "80246174985787", "Opr\u00F3cz treningu s\u0142uchowego otrzymujesz gotowe, interaktywne modu\u0142y do natychmiastowego wykorzystania na zaj\u0119ciach logopedycznych, pedagogicznych i rewalidacyjnych. Koniec ze \u017Cmudnym szukaniem materia\u0142\u00F3w."))}</motion.p>
          </motion.div>

          {/* Pełny pakiet 6 modułów w nowoczesnej siatce 3x2 */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* Moduł 1: Zabawy z Głoskami & Słuch Fonemowy */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-white border border-teal-100 p-7 shadow-sm lift hover:shadow-xl hover:border-teal-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shadow-sm">
                    <Volume2 className="w-6 h-6"/>
                  </div>
                  <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">{gb(cmsText("pages/ItsSchoolPage.tsx", "c0d4598482226a", "S\u0142uch & Artykulacja"))}</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-2.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "5ca16799c6fba1", "1. Zabawy z G\u0142oskami & S\u0142uch Fonemowy"))}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{gb(cmsText("pages/ItsSchoolPage.tsx", "f8579523a7f30f", "Precyzyjny trening s\u0142uchu fonematycznego, ucz\u0105cy m\u00F3zg dziecka b\u0142yskawicznego rozr\u00F3\u017Cniania najdrobniejszych niuans\u00F3w brzmieniowych mowy."))}</p>
                <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 mb-5 text-xs">
                  <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">{gb(cmsText("pages/ItsSchoolPage.tsx", "d6527da9544c17", "Zakres \u0107wicze\u0144 na zaj\u0119ciach:"))}</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "429304c57bf148", "R\u00F3\u017Cnicowanie g\u0142osek opozycyjnych d\u017Awi\u0119czne/bezd\u017Awi\u0119czne (b-p, d-t, g-k, w-f)"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "6d0a766aa68a39", "Odr\u00F3\u017Cnianie szereg\u00F3w dentalizowanych (szumi\u0105ce, sycz\u0105ce, cisz\u0105ce: sz-s, cz-c, \u017C-z)"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "3d2c83b14d5c90", "Analiza i synteza g\u0142oskowa w nag\u0142osie, \u015Br\u00F3dg\u0142osie i wyg\u0142osie"))}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center gap-2 text-xs font-bold text-teal-700">
                <Target className="w-4 h-4 shrink-0"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "f5e456fc6ebfdd", "Korzy\u015B\u0107: Autokontrola artykulacji, skracaj\u0105ca terapi\u0119 o miesi\u0105ce."))}</span>
              </div>
            </motion.div>

            {/* Moduł 2: Zabawy z Literkami */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-white border border-blue-100 p-7 shadow-sm lift hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shadow-sm">
                    <BookOpen className="w-6 h-6"/>
                  </div>
                  <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200">{gb(cmsText("pages/ItsSchoolPage.tsx", "d4e5b512a32300", "Gotowo\u015B\u0107 Szkolna \u2022 Pisanie"))}</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-2.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "5fa27fde5daacd", "2. Zabawy z Literkami"))}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{gb(cmsText("pages/ItsSchoolPage.tsx", "3f11c70afcff9f", "Multisensoryczny modu\u0142 wprowadzaj\u0105cy dzieci w \u015Bwiat alfabetu, pisania i wzorc\u00F3w literowych poprzez obraz, d\u017Awi\u0119k i zadania logiczne."))}</p>
                <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 mb-5 text-xs">
                  <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">{gb(cmsText("pages/ItsSchoolPage.tsx", "d070f3d2d165c8", "Zakres \u0107wicze\u0144 na zaj\u0119ciach:"))}</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "acfd216e787f46", "Tr\u00F3jstronne kojarzenie: kszta\u0142t litery \u2194 brzmienie fonetyczne \u2194 ilustracja desygnatu"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "7c7e5fb72f853d", "Eliminacja mylenia liter o podobnym kszta\u0142cie przestrzennym (b-d, p-g, m-w, n-u)"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "85417902ada0d1", "Gry dopasowywania liter w wyrazach i przygotowanie motoryczne do pisania"))}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center gap-2 text-xs font-bold text-blue-700">
                <Target className="w-4 h-4 shrink-0"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "d984c02a946e47", "Korzy\u015B\u0107: Nauka liter naturalnie przez zabaw\u0119, bez zniech\u0119cenia i wkuwania."))}</span>
              </div>
            </motion.div>

            {/* Moduł 3: Wsparcie Nauki Czytania */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-white border border-emerald-100 p-7 shadow-sm lift hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm">
                    <GraduationCap className="w-6 h-6"/>
                  </div>
                  <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">{gb(cmsText("pages/ItsSchoolPage.tsx", "807bd6507d6cab", "P\u0142ynno\u015B\u0107 i Zrozumienie"))}</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-2.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "87aa776f8dc6d0", "3. Wsparcie Nauki Czytania"))}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{gb(cmsText("pages/ItsSchoolPage.tsx", "64b5cfb2da15a0", "Innowacyjne wsparcie procesu czytania oparte na synchronizacji wzrokowo-s\u0142uchowej. Skutecznie likwiduje problem \u201Ezgadywania\u201D s\u0142\u00F3w."))}</p>
                <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 mb-5 text-xs">
                  <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">{gb(cmsText("pages/ItsSchoolPage.tsx", "ba92af1b635071", "Zakres \u0107wicze\u0144 na zaj\u0119ciach:"))}</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "cee5cb2c59d903", "Czytanie sylabowe i synteza wyrazowa w 4 poziomach trudno\u015Bci"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "65886dc30bd40e", "Czytanie ze zrozumieniem \u2014 dopasowywanie zda\u0144 do sytuacji"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "3b954da2e2790e", "Skuteczna profilaktyka dysleksji i likwidacja nawyku \u201Ezgadywania\u201D s\u0142\u00F3w"))}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center gap-2 text-xs font-bold text-emerald-700">
                <Target className="w-4 h-4 shrink-0"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "a42970fafef3d5", "Korzy\u015B\u0107: P\u0142ynne czytanie z rado\u015Bci\u0105 i natychmiastowy skok ocen."))}</span>
              </div>
            </motion.div>

            {/* Moduł 4: Zabawy na Pamięć & Koncentrację */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-white border border-purple-100 p-7 shadow-sm lift hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center shadow-sm">
                    <Brain className="w-6 h-6"/>
                  </div>
                  <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-200">{gb(cmsText("pages/ItsSchoolPage.tsx", "40980e351eb403", "Funkcje Poznawcze"))}</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-2.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "62a7340a9472b9", "4. Zabawy na Pami\u0119\u0107 & Koncentracj\u0119"))}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{gb(cmsText("pages/ItsSchoolPage.tsx", "eea882a36da508", "Intensywny trening pami\u0119ci operacyjnej i selektywno\u015Bci uwagi. Uczy skupienia na g\u0142osie prowadz\u0105cego mimo rozprosze\u0144."))}</p>
                <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 mb-5 text-xs">
                  <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">{gb(cmsText("pages/ItsSchoolPage.tsx", "2e9ee68e8f5a31", "Zakres \u0107wicze\u0144 na zaj\u0119ciach:"))}</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "2abaa60dccf84e", "Pami\u0119\u0107 sekwencyjna s\u0142uchowa i wzrokowa \u2014 ci\u0105gi s\u0142\u00F3w, liczb i polece\u0144"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "0217f49424d405", "Uwa\u017Cne s\u0142uchanie w szumie akustycznym (trening w warunkach szkolnych)"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "3f3c201f606138", "Wyd\u0142u\u017Canie czasu aktywnego skupienia (kluczowe przy ADHD, CAPD i SPE)"))}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center gap-2 text-xs font-bold text-purple-700">
                <Target className="w-4 h-4 shrink-0"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "f8c69e4023008a", "Korzy\u015B\u0107: Dziecko s\u0142yszy, rozumie i wykonuje zadanie za 1. razem."))}</span>
              </div>
            </motion.div>

            {/* Moduł 5: Kreatywne BRZDĄC */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-white border border-amber-100 p-7 shadow-sm lift hover:shadow-xl hover:border-amber-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shadow-sm">
                    <Puzzle className="w-6 h-6"/>
                  </div>
                  <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">{gb(cmsText("pages/ItsSchoolPage.tsx", "725b03187371c8", "Najm\u0142odsi & Przedszkole"))}</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-2.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "084e78eb8b75de", "5. Kreatywne BRZD\u0104C \u2014 Dla Najm\u0142odszych"))}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{gb(cmsText("pages/ItsSchoolPage.tsx", "ca46cb5ee4fad2", "Specjalnie zaprojektowane gry edukacyjne dla przedszkolak\u00F3w i dzieci o specjalnych potrzebach edukacyjnych (SPE)."))}</p>
                <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 mb-5 text-xs">
                  <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">{gb(cmsText("pages/ItsSchoolPage.tsx", "03ee43a397e661", "Zakres \u0107wicze\u0144 na zaj\u0119ciach:"))}</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "bdd84df59c72c4", "Przyjazne gry edukacyjne dla przedszkolak\u00F3w (od 4 r.\u017C.) i dzieci SPE"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "59a4edce8357a8", "Percepcja s\u0142uchowo-wzrokowa, orientacja w przestrzeni i koordynacja oko-r\u0119ka na tabletach"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "cf913391fe9845", "Bezstresowa formu\u0142a z natychmiastowym feedbackiem d\u017Awi\u0119kowym, buduj\u0105ca entuzjazm"))}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center gap-2 text-xs font-bold text-amber-700">
                <Target className="w-4 h-4 shrink-0"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "327133d10103ab", "Korzy\u015B\u0107: Idealne tam, gdzie tradycyjne \u0107wiczenia s\u0105 za trudne \u2014 100% motywacji."))}</span>
              </div>
            </motion.div>

            {/* Moduł 6: Zabawy z Małą Matematyką & Logika */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-white border border-rose-100 p-7 shadow-sm lift hover:shadow-xl hover:border-rose-300 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center shadow-sm">
                    <Calculator className="w-6 h-6"/>
                  </div>
                  <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">{gb(cmsText("pages/ItsSchoolPage.tsx", "91f14b6863a98d", "My\u015Blenie Logiczne & Liczby"))}</span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground mb-2.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "f504ee8836f330", "6. Zabawy z Ma\u0142\u0105 Matematyk\u0105 & Logika"))}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">{gb(cmsText("pages/ItsSchoolPage.tsx", "04e08bbc4f87fc", "Rozw\u00F3j my\u015Blenia przyczynowo-skutkowego, intuicji matematycznej, orientacji przestrzennej oraz poj\u0119\u0107 liczbowych."))}</p>
                <div className="space-y-2.5 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/60 mb-5 text-xs">
                  <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">{gb(cmsText("pages/ItsSchoolPage.tsx", "724087a81729e8", "Zakres \u0107wicze\u0144 na zaj\u0119ciach:"))}</p>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "8395abb7ac0ca1", "Przeliczanie obiekt\u00F3w i por\u00F3wnywanie liczebno\u015Bci zbior\u00F3w (mniej, wi\u0119cej, tyle samo)"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "ec5d681b81779f", "Rozpoznawanie sekwencji, wzorc\u00F3w rytmicznych i relacji przestrzennych (lewa/prawa, g\u00F3ra/d\u00F3\u0142)"))}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "18ec9166009c54", "Budowanie intuicji matematycznej i my\u015Blenia przyczynowo-skutkowego bez l\u0119ku przed liczbami"))}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pt-3.5 border-t border-border flex items-center gap-2 text-xs font-bold text-rose-700">
                <Target className="w-4 h-4 shrink-0"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "1b769fd49d6d03", "Korzy\u015B\u0107: Budowa fundament\u00F3w logicznego my\u015Blenia bez oporu i stresu."))}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Baner: Wychodzi poza stary schemat terapii */}
          <motion.div variants={fadeInUp} className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-teal-900 via-slate-900 to-emerald-950 text-white shadow-2xl border border-teal-500/30 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider border border-teal-400/30">
                <Printer className="w-4 h-4"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "98a5d1f9d7f159", "Materia\u0142y do druku (PDF) & Gotowe scenariusze"))}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">{gb(cmsText("pages/ItsSchoolPage.tsx", "315480c0261472", "Program, kt\u00F3ry wychodzi poza stary schemat terapii"))}</h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{gb(cmsText("pages/ItsSchoolPage.tsx", "a5961456c071da", "Stary schemat to dziecko zamkni\u0119te sam na sam przed ekranem monitora. "))}<strong className="text-white">{gb(cmsText("pages/ItsSchoolPage.tsx", "25b0c61d422867", "ITS GoBrain Pre & School"))}</strong>{gb(cmsText("pages/ItsSchoolPage.tsx", "cff0c653c50190", "\u0142\u0105czy nowoczesn\u0105 technologi\u0119 z bezpo\u015Bredni\u0105 interakcj\u0105 z terapeut\u0105. Otrzymujesz baz\u0119 gotowych kart pracy do wydruku oraz metodyczne scenariusze zaj\u0119\u0107, kt\u00F3re buduj\u0105 autentyczn\u0105, owocn\u0105 relacj\u0119 dziecko-terapeuta."))}</p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-teal-200">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "eb04f807fe002f", "Gotowe karty pracy do druku (PDF)"))}</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "08160e4fe0c5ab", "Scenariusze zaj\u0119\u0107 1:1 i grupowych"))}</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "5cb7122bba31fe", "Oszcz\u0119dno\u015B\u0107 godzin przygotowa\u0144"))}</span>
              </div>
            </div>
            <Button size="lg" className="shrink-0 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold h-14 px-8 text-base shadow-lg shadow-teal-500/30" asChild>
              <a href="https://automater.pl/rest/order-viewer/buy/979412" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/ItsSchoolPage.tsx", "674aea6fa4b445", "Zainwestuj w licencj\u0119 ({cena:its-school})"))}<ChevronRight className="ml-2 w-4 h-4"/>
              </a>
            </Button>
          </motion.div>

        </div>
      </section>

      {/* ─── PROFESJONALNE NARZĘDZIE DLA TERAPEUTÓW (NOWOCZESNY SPLIT FEATURE) ─── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Lewa kolumna: Zdjęcie z pływającymi odznakami */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-teal-100">
                <img src={itsSchoolBoyTabletImg} alt="Chłopiec ćwiczący interaktywny trening słuchowy GoBrain na tablecie" className="w-full object-cover" loading="lazy" decoding="async"/>
              </div>

              {/* Pływająca odznaka 1 */}
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -right-4 sm:right-4 bg-slate-950 text-white rounded-2xl p-4 shadow-2xl border border-teal-500/30 max-w-xs">
                <div className="flex items-center gap-3 mb-1">
                  <Brain className="w-5 h-5 text-teal-400 shrink-0"/>
                  <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">{gb(cmsText("pages/ItsSchoolPage.tsx", "411789398f6ea7", "Adaptacyjna uwaga"))}</span>
                </div>
                <p className="text-xs text-slate-300 leading-snug">{gb(cmsText("pages/ItsSchoolPage.tsx", "d8e2fbacb3d209", "D\u017Awi\u0119k t\u0142a dynamicznie dostosowuje si\u0119 do poprawno\u015Bci odpowiedzi dziecka."))}</p>
              </motion.div>
            </motion.div>

            {/* Prawa kolumna: 4 filary profesjonalnej terapii */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-7">
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4 border border-teal-200">
                <Stethoscope className="w-4 h-4 text-teal-600"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "6597e08cd0f83e", "Dla profesjonalist\u00F3w i plac\u00F3wek"))}</motion.div>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "830a57ce624dd4", "Maksymalna kontrola nad procesem terapeutycznym"))}</motion.h2>
              <motion.p variants={fadeInUp} className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">{gb(cmsText("pages/ItsSchoolPage.tsx", "381914059de80b", "ITS GoBrain Pre & School uwalnia terapeut\u0119 od rutyny. Automatyzuje proces doboru trudno\u015Bci, archiwizuje dane i pozwala skupi\u0107 si\u0119 na owocnej relacji z dzieckiem."))}</motion.p>

              {/* Siatka 4 profesjonalnych atutów */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {gb([
            {
                icon: Target,
                title: "Inteligentna uwaga kierunkowa",
                desc: "Dźwięk zakłócający w tle zmienia głośność zależnie od poprawności — mózg uczy się filtrować szum.",
            },
            {
                icon: BarChart3,
                title: "PreTest & PostTest",
                desc: "Twarde dane diagnostyczne przed i po cyklu treningowym — czarno na białym pokazujesz sukces rodzicom.",
            },
            {
                icon: FileDown,
                title: "Pomoce PDF & scenariusze",
                desc: "Gotowe karty pracy i konspekty zajęć do druku. Idealna symbioza pracy na ekranie i przy stoliku.",
            },
            {
                icon: SlidersHorizontal,
                title: "Automatyczna adaptacja",
                desc: "System sam dobiera poziom trudności w czasie rzeczywistym. Zero frustracji, stała motywacja.",
            },
        ].map((feat, i) => (<motion.div key={i} variants={fadeInUp} className="p-4 rounded-2xl bg-card border border-border/80 hover:border-teal-300 transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-2.5">
                      <feat.icon className="w-4 h-4"/>
                    </div>
                    <h4 className="font-bold text-foreground text-sm mb-1">{gb(feat.title)}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{gb(feat.desc)}</p>
                  </motion.div>)))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── SHOWCASE: TRENING W FORMIE ZABAWY (KINOWY BANER) ─── */}
      <section className="py-16 md:py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="rounded-3xl overflow-hidden shadow-2xl relative min-h-[420px] flex items-center bg-slate-950 text-white border border-slate-800">
            {/* Zdjęcie w tle */}
            <div className="absolute inset-0 z-0">
              <img src={childTabletGame1Img} alt="Dziewczynka gra w ITS GoBrain Pre & School na tablecie — interaktywny trening słuchowy w placówce" className="w-full h-full object-cover object-[center_30%]" loading="lazy"/>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-teal-950/30 lg:from-slate-950/95 lg:via-slate-950/70 lg:to-transparent"/>
            </div>

            {/* Treść banera */}
            <div className="relative z-10 p-8 sm:p-14 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5"/>
                <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "12b449d0a6ac24", "Zero opor\u00F3w, 100% motywacji"))}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "1cb408900e51a3", "Trening s\u0142uchowy ju\u017C od przedszkola \u2014 w formie wci\u0105gaj\u0105cej zabawy"))}</h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">{gb(cmsText("pages/ItsSchoolPage.tsx", "b6398be8189dc1", "Dzieci nie chc\u0105 \u017Cmudnych \u0107wicze\u0144 przy biurku. W ITS GoBrain wykonuj\u0105 zadania s\u0142uchowe z u\u015Bmiechem, zdobywaj\u0105c punkty i przechodz\u0105c kolorowe misje. Program adaptuje tempo do mo\u017Cliwo\u015Bci malucha \u2014 bez stresu, p\u0142aczu i poczucia pora\u017Cki."))}</p>
              <div className="flex flex-wrap gap-3 text-xs text-teal-200">
                <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">{gb(cmsText("pages/ItsSchoolPage.tsx", "de5bb0c0d1e64b", "Intuicyjna obs\u0142uga dotykowa"))}</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">{gb(cmsText("pages/ItsSchoolPage.tsx", "eb228d112070d5", "Wsparcie wizualne mowy"))}</span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">{gb(cmsText("pages/ItsSchoolPage.tsx", "0a1f4be3003692", "Rekomendowane od 5 r.\u017C."))}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl"><DecisionNote id={5}>Sekcja niżej obiecuje m.in. „skrócenie czasu terapii nawet o połowę” i „działa tam, gdzie inne treningi okazały się za trudne”. Zostawiamy, łagodzimy czy usuwamy?</DecisionNote></div>

      {/* ─── EFEKTY W JĘZYKU KORZYŚCI: EFEKT WOW (LUKSUSOWY BENTO GRID) ─── */}
      <section className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden">
        {/* Delikatne tła świetlne */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"/>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4 border border-teal-400/30 backdrop-blur-md">
              <Zap className="w-4 h-4 text-teal-300"/>
              <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "a967daa7c99894", "Realne rezultaty w codziennej praktyce"))}</span>
            </div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "0840c7bd7d1994", "Co zyskuje Tw\u00F3j gabinet, plac\u00F3wka i dziecko?"))}</motion.h2>
            <motion.p variants={fadeInUp} className="text-slate-300 text-base sm:text-lg leading-relaxed">{gb(cmsText("pages/ItsSchoolPage.tsx", "a44ff2c5306dc4", "Rezultaty, kt\u00F3re zauwa\u017Cysz od pierwszych tygodni stosowania. Napisane j\u0119zykiem konkretnych korzy\u015Bci."))}</motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Duża karta 1 */}
            <motion.div variants={fadeInUp} className="md:col-span-2 rounded-3xl bg-slate-900/90 border border-teal-500/30 p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-teal-400/60 transition-all">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl group-hover:bg-teal-500/20 transition-all"/>
              <div>
                <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 mb-4 inline-block">{gb(cmsText("pages/ItsSchoolPage.tsx", "95c7fb265ada14", "Efektywno\u015B\u0107 i oszcz\u0119dno\u015B\u0107 czasu"))}</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-snug">{gb(cmsText("pages/ItsSchoolPage.tsx", "20bcca0591ab7f", "Skr\u00F3cenie czasu tradycyjnej terapii nawet o po\u0142ow\u0119"))}</h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">{gb(cmsText("pages/ItsSchoolPage.tsx", "a08119c2bc4559", "Przetwarzanie s\u0142uchowe to fundament mowy i nauki. Gdy m\u00F3zg dziecka zaczyna bezb\u0142\u0119dnie filtrowa\u0107 d\u017Awi\u0119ki, tradycyjne \u0107wiczenia logopedyczne i pedagogiczne przynosz\u0105 spektakularne efekty znacznie szybciej. Zamiast rocznego impasu \u2014 widoczne post\u0119py z miesi\u0105ca na miesi\u0105c."))}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-teal-200">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0"/>
                  <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "1c5a5589e4963c", "Szybsze wywo\u0142ywanie g\u0142osek"))}</span>
                </div>
                <div className="flex items-center gap-2 text-teal-200">
                  <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0"/>
                  <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "c86828f0b84a63", "Mniej frustracji u rodzica"))}</span>
                </div>
              </div>
            </motion.div>

            {/* Karta 2 */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-slate-900/90 border border-slate-800 p-8 flex flex-col justify-between shadow-2xl hover:border-teal-500/40 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-6 border border-amber-500/30">
                  <Sparkles className="w-6 h-6"/>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 leading-snug">{gb(cmsText("pages/ItsSchoolPage.tsx", "814ba56497fb95", "100% zaanga\u017Cowania: Koniec z oporem dziecka"))}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "5a044b52a1111e", "Dzieci nie chc\u0105 nudnych \u0107wicze\u0144 przy biurku. W ITS GoBrain \u0107wicz\u0105 z u\u015Bmiechem, zdobywaj\u0105c punkty w grach. Sami dopytuj\u0105, kiedy kolejne zaj\u0119cia!"))}</p>
              </div>
              <div className="pt-4 border-t border-slate-800 text-xs font-semibold text-amber-300">{gb(cmsText("pages/ItsSchoolPage.tsx", "bee00dda980e6a", "Zero p\u0142aczu i opor\u00F3w na sesjach terapeutycznych."))}</div>
            </motion.div>

            {/* Karta 3 */}
            <motion.div variants={fadeInUp} className="rounded-3xl bg-slate-900/90 border border-slate-800 p-8 flex flex-col justify-between shadow-2xl hover:border-teal-500/40 transition-all">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-300 flex items-center justify-center mb-6 border border-blue-500/30">
                  <Ear className="w-6 h-6"/>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 leading-snug">{gb(cmsText("pages/ItsSchoolPage.tsx", "b8e0ca4de15751", "Uwa\u017Cne s\u0142uchanie w ha\u0142asie szkolnym"))}</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "a47b5062d3014a", "Ucze\u0144 przestaje \u201Ewy\u0142\u0105cza\u0107 si\u0119\u201D w g\u0142o\u015Bnej klasie. Zaczyna natychmiast wy\u0142apywa\u0107 polecenia nauczyciela i nie gubi w\u0105tku podczas lekcji."))}</p>
              </div>
              <div className="pt-4 border-t border-slate-800 text-xs font-semibold text-blue-300">{gb(cmsText("pages/ItsSchoolPage.tsx", "ea7f649fb511d6", "Koniec powtarzania polece\u0144 po 5 razy."))}</div>
            </motion.div>

            {/* Duża karta 4 */}
            <motion.div variants={fadeInUp} className="md:col-span-2 rounded-3xl bg-gradient-to-br from-slate-900 to-teal-950/80 border border-teal-500/30 p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-teal-400/60 transition-all">
              <div>
                <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 mb-4 inline-block">{gb(cmsText("pages/ItsSchoolPage.tsx", "306c2a4745b280", "Ratunek dla trudnych przypadk\u00F3w (SPE)"))}</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-snug">{gb(cmsText("pages/ItsSchoolPage.tsx", "e0ee1d7bb5fbb9", "Dzia\u0142a tam, gdzie inne treningi okaza\u0142y si\u0119 za trudne"))}</h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl">{gb(cmsText("pages/ItsSchoolPage.tsx", "1948b393acc34f", "Wiele program\u00F3w stymulacji s\u0142uchowej frustruje dzieci z op\u00F3\u017Anionym rozwojem mowy (ORM), alali\u0105, spektrum autyzmu czy CAPD ze wzgl\u0119du na zbyt wyg\u00F3rowany pr\u00F3g wej\u015Bcia. ITS GoBrain adaptacyjnie dopasowuje trudno\u015B\u0107, daj\u0105c dziecku poczucie natychmiastowego sukcesu i odbudowuj\u0105c wiar\u0119 we w\u0142asne mo\u017Cliwo\u015Bci."))}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-200">
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "d61f892583d64a", "CAPD / APD"))}</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "ec49bf25051efd", "Autyzm / Zesp\u00F3\u0142 Aspergera"))}</span>
                <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "e8d0dbf1971b7c", "Ryzyko dysleksji & ADHD"))}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── PORÓWNANIE: PRE & SCHOOL VS DOMOWA (ELEGANCKA KARTA PORÓWNAWCZA) ─── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold uppercase tracking-wider mb-4">
              <BadgeCheck className="w-4 h-4 text-teal-600"/>
              <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "a3229a4a6b2c10", "Dopasowane do skali Twojej dzia\u0142alno\u015Bci"))}</span>
            </div>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">{gb(cmsText("pages/ItsSchoolPage.tsx", "acc3b5efd2b633", "ITS "))}<span className="whitespace-nowrap text-teal-600">{gb(cmsText("pages/ItsSchoolPage.tsx", "2bd345bf2b2fd4", "Pre & School"))}</span>{gb(cmsText("pages/ItsSchoolPage.tsx", "8a6e5bc90a4432", "vs. licencja domowa"))}</motion.h2>
            <motion.p variants={fadeInUp} className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/ItsSchoolPage.tsx", "65e606965ca795", "Zobacz, dlaczego wersja Pre & School to najbardziej op\u0142acalna inwestycja dla gabinetu, szko\u0142y i przedszkola."))}</motion.p>
          </motion.div>

          <div className="overflow-hidden rounded-3xl border-2 border-teal-200/80 shadow-xl bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[540px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 sm:p-5 font-bold text-foreground bg-muted/30">{gb(cmsText("pages/ItsSchoolPage.tsx", "39ab2c2ece047d", "Funkcja & Mo\u017Cliwo\u015Bci"))}</th>
                    <th className="text-center p-4 sm:p-5 font-semibold text-muted-foreground bg-muted/20 w-1/3">{gb(cmsText("pages/ItsSchoolPage.tsx", "87dcb485a507a8", "GoBrain Domowy"))}</th>
                    <th className="text-center p-4 sm:p-5 font-extrabold text-white bg-gradient-to-r from-teal-600 to-emerald-600 w-1/3 shadow-sm">
                      <div className="text-xs uppercase tracking-widest text-teal-200 font-bold mb-0.5">{gb(cmsText("pages/ItsSchoolPage.tsx", "b521d9975084b4", "Wyb\u00F3r Plac\u00F3wek"))}</div>
                      <div className="text-base sm:text-lg">{gb(cmsText("pages/ItsSchoolPage.tsx", "cb31ee5598fe85", "Pre & School"))}</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {gb([
            ["Liczba podopiecznych / uczniów", "Tylko 1 dziecko", "Nieograniczona (bez limitu)"],
            ["Dostęp do programów edukacyjnych (4 moduły)", "Ograniczony", "Pełny dostęp do wszystkich gier i modułów"],
            ["Baza materiałów PDF i scenariuszy do druku", "Brak", "Kompletna biblioteka kart pracy"],
            ["Diagnoza słuchowa (PreTest & PostTest)", "Brak", "Precyzyjne testy przesiewowe w pakiecie"],
            ["Raporty postępów dla rodziców i dyrekcji", "Brak", "Automatyczne generowanie do PDF"],
            ["Praca na tablicy interaktywnej z grupą / klasą", "Niedozwolona", "Pełna licencja na pracę grupową"],
            ["Licencja komercyjna & Faktura VAT", "Tylko użytek prywatny", "Pełna licencja komercyjna + Faktura VAT"],
            ["Wsparcie techniczne & merytoryczne", "Standardowe", "Priorytetowe wsparcie opiekuna"],
        ].map(([feature, home, school], i) => (<tr key={feature} className={i % 2 === 0 ? "bg-background" : "bg-muted/10"}>
                      <td className="p-4 sm:p-4.5 font-medium text-foreground">{gb(feature)}</td>
                      <td className="p-4 sm:p-4.5 text-center text-muted-foreground text-xs sm:text-sm">{gb(home)}</td>
                      <td className="p-4 sm:p-4.5 text-center font-bold text-teal-800 bg-teal-50/70 text-xs sm:text-sm">
                        <div className="inline-flex items-center gap-1.5 text-teal-900">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0"/>
                          <span>{gb(school)}</span>
                        </div>
                      </td>
                    </tr>)))}
                </tbody>
              </table>
            </div>
            <div className="p-5 sm:p-6 bg-gradient-to-r from-teal-50 via-white to-emerald-50 border-t border-teal-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-bold text-teal-950 text-sm">{gb(cmsText("pages/ItsSchoolPage.tsx", "1e31fc64d19f40", "Warto\u015B\u0107 bonus\u00F3w i program\u00F3w przewy\u017Csza koszt licencji"))}</p>
                <p className="text-xs text-teal-800">{gb(cmsText("pages/ItsSchoolPage.tsx", "eba3bfdacbbda6", "Sta\u0142a op\u0142ata roczna \u2014 {cena:its-school} brutto bez \u017Cadnych ukrytych koszt\u00F3w."))}</p>
              </div>
              <Button className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 h-12 shrink-0 shadow-md shadow-teal-600/20" asChild>
                <a href="https://automater.pl/rest/order-viewer/buy/979412" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/ItsSchoolPage.tsx", "e46450689ca81b", "Zainwestuj w licencj\u0119"))}<ChevronRight className="ml-1.5 w-4 h-4"/>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINALNE CTA: ELEGANCKI, PERSWAZYJNY BANER SPRZEDAŻOWY ─── */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 text-white relative overflow-hidden border-t border-teal-500/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"/>

        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
              <Heart className="w-4 h-4 text-teal-400"/>
              <span>{gb(cmsText("pages/ItsSchoolPage.tsx", "c1bc7a826b3d7b", "Inwestycja w rozw\u00F3j Twojego gabinetu i plac\u00F3wki"))}</span>
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-5 leading-tight">{gb(cmsText("pages/ItsSchoolPage.tsx", "5374484002a0bc", "Zainwestuj w ITS "))}<span className="whitespace-nowrap bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-200 bg-clip-text text-transparent">{gb(cmsText("pages/ItsSchoolPage.tsx", "a2f7783d306274", "Pre & School"))}</span>
            </motion.h2>

            <motion.p variants={fadeInUp} className="text-slate-300 text-base sm:text-xl leading-relaxed mb-4 max-w-2xl mx-auto">{gb(cmsText("pages/ItsSchoolPage.tsx", "fa380d568f3476", "Wzboga\u0107 ofert\u0119 swojej plac\u00F3wki o nowoczesn\u0105 neurostymulacj\u0119, gotowe programy logopedyczno-edukacyjne i bogat\u0105 baz\u0119 materia\u0142\u00F3w PDF."))}</motion.p>

            <motion.p variants={fadeInUp} className="text-teal-200 font-semibold text-sm sm:text-base mb-8">{gb(cmsText("pages/ItsSchoolPage.tsx", "be0a602f3299ba", "Warto\u015B\u0107 bonus\u00F3w, program\u00F3w i bazy materia\u0142\u00F3w wielokrotnie przewy\u017Csza koszt licencji."))}</motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
              <Button size="lg" className="h-14 px-8 text-base font-extrabold bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-xl shadow-teal-900/50 border-0" asChild>
                <a href="https://automater.pl/rest/order-viewer/buy/979412" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/ItsSchoolPage.tsx", "a609840e7aa800", "Zainwestuj w licencj\u0119 ({cena:its-school} brutto)"))}<ChevronRight className="w-4 h-4 ml-2"/>
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-7 text-base font-semibold border-white/30 text-white hover:bg-white/10 bg-black/20 backdrop-blur-sm" asChild>
                <a href="tel:+48608650435">
                  <Phone className="w-4 h-4 mr-2 text-teal-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "c65613ccbebe34", "608 650 435"))}</a>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-7 text-base font-semibold border-white/30 text-white hover:bg-white/10 bg-black/20 backdrop-blur-sm" asChild>
                <a href="tel:+48572557326">
                  <Phone className="w-4 h-4 mr-2 text-teal-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "bc0d69e9508464", "572 557 326"))}</a>
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400 pt-4 border-t border-slate-800/80">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-teal-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "ec24e7b4b96103", "Bezpieczna p\u0142atno\u015B\u0107 online"))}</span>
              <span className="flex items-center gap-1.5"><BadgeCheck className="w-4 h-4 text-teal-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "86d3da0224ecbd", "Automatyczna faktura VAT"))}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-teal-400"/>{gb(cmsText("pages/ItsSchoolPage.tsx", "e9030adf18cccb", "Aktywacja w kilka minut"))}</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>);
}
