import { DecisionNote } from "@/components/site/kit";
import { withBase } from "@/lib/asset";
import { priceOf, fillPrices } from "@/config/prices";
import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants, useInView } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { CheckCircle2, BarChart2, ClipboardList, Users, Monitor, Smartphone, Download, ChevronRight, GraduationCap, Activity, TrendingUp, Star, Award, Target, Brain, ArrowRight, Zap, FileText, Eye, Headphones, Play, } from "lucide-react";
import { Button } from "@/components/ui/button";
import therapistDashboardImg from "@/assets/therapist-dashboard.webp";
import therapistPortraitHeroImg from "@/assets/therapist-portrait-hero.webp";
import testResultsImg from "@/assets/test-results-screen.webp";
import dashboardPrePostImg from "@/assets/dashboard-pretest-posttest.webp";
import childSuccessImg from "@/assets/DSC01020.jpg";
import therapistOfficeImg from "@/assets/therapist-office.webp";
import { gb } from "@/components/site/brand";
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
function AnimatedBar({ label, before, after, color, barColor, delay = 0 }: {
    label: string;
    before: number;
    after: number;
    color: string;
    barColor: string;
    delay?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    return (<div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-foreground">{gb(label)}</span>
        <div className="flex gap-4 text-xs font-bold">
          <span className="text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "b80c4b2f050c5f", "Przed: "))}{gb(before)}{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "a8e8351e2526a2", "%"))}</span>
          <span className={color}>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "6788c9c4e2fda7", "Po: "))}{gb(after)}{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "bc5683c375cef5", "%"))}</span>
        </div>
      </div>
      <div className="relative h-5 bg-muted rounded-full overflow-hidden">
        <div className="absolute left-0 top-0 h-full bg-muted-foreground/30 rounded-full" style={{ width: `${before}%` }}/>
        <motion.div className={`absolute left-0 top-0 h-full rounded-full ${barColor}`} initial={{ width: 0 }} animate={{ width: inView ? `${after}%` : 0 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: inView ? delay + 0.1 : 0 }}/>
        <div className="absolute inset-0 flex items-center justify-end pr-2">
          <motion.span className="text-[10px] font-black text-white drop-shadow" initial={{ opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 0.3, delay: 0.8 }}>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "dc8f805e2b5d3c", "+"))}{gb(after - before)}{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "de362e9dd1fc95", "%"))}</motion.span>
        </div>
      </div>
    </div>);
}
function CountUp({ to, suffix = "" }: {
    to: number;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!inView)
            return;
        let start = 0;
        const step = to / 60;
        const timer = setInterval(() => {
            start += step;
            if (start >= to) {
                setVal(to);
                clearInterval(timer);
            }
            else
                setVal(Math.round(start));
        }, 25);
        return () => clearInterval(timer);
    }, [inView, to]);
    return <span ref={ref}>{gb(val)}{gb(suffix)}</span>;
}
export default function StrefaTerapeutyPage() {
    const videoRef = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => { });
        }
    }, []);
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="Strefa Terapeuty – ITS GoBrain dla specjalistów" description="ITS GoBrain w gabinecie terapeutycznym. Narzędzie dla logopedów, pedagogów i terapeutów SI. Panel zarządzania, raporty postępów, wsparcie merytoryczne." canonical="/strefa-terapeuty"/>
      <Helmet>
        <link rel="preload" as="image" href={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/therapist-portrait-hero-1280w.webp"))} imageSrcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/therapist-portrait-hero-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/therapist-portrait-hero-1280w.webp 1280w"))} imageSizes="100vw"/>
        <script type="application/ld+json">{JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Platforma TERAPEUTA — ITS GoBrain",
            "url": "https://gobrain.pl/strefa-terapeuty",
            "description": "Profesjonalna platforma terapeutyczna ITS GoBrain dla logopedow, pedagogow i terapeutow SI. Panel zarzadzania pacjentami, raporty postepu, testy diagnostyczne.",
            "applicationCategory": "MedicalApplication",
            "operatingSystem": "Windows, macOS, ChromeOS, Android, iOS",
            "inLanguage": "pl",
            "availableOnDevice": "Desktop, Mobile, Tablet",
            "featureList": "Panel terapeuty, Raporty postepu, Zarzadzanie profilami pacjentow, Testy diagnostyczne pre i post",
            "offers": {
                "@type": "Offer",
                "name": "Licencja terapeutyczna Platforma TERAPEUTA",
                "url": "https://gobrain.pl/strefa-terapeuty",
                "price": String(priceOf("terapeuta")),
                "priceCurrency": "PLN",
                "availability": "https://schema.org/InStock",
                "seller": { "@id": "https://gobrain.pl/#organization" }
            },
            "publisher": { "@id": "https://gobrain.pl/#organization" },
            "brand": { "@id": "https://gobrain.pl/#organization" },
            "audience": {
                "@type": "Audience",
                "audienceType": "Logopedzi, pedagodzy, terapeuci SI, specjalisci z zakresu przetwarzania sluchowego"
            }
        })}</script>
      </Helmet>
      <div className="pt-16">

        {/* ─── HERO ─── */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-navy text-white grain">
          <div className="absolute inset-0">
            <img src={therapistPortraitHeroImg} srcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/therapist-portrait-hero-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/therapist-portrait-hero-1280w.webp 1280w"))} sizes="100vw" alt="Terapeutka logopedka pracuje z platformą interaktywnego treningu słuchowego GoBrain" className="w-full h-full object-cover opacity-60" style={{ objectPosition: "100% 15%" }} fetchPriority="high" decoding="async"/>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a3a] via-[#0a1a3a]/70 to-[#0a1a3a]/15"/>
          </div>

          {/* Floating icons */}
          {gb([
            { icon: TrendingUp, x: "80%", y: "15%", delay: 0 },
            { icon: BarChart2, x: "88%", y: "60%", delay: 0.6 },
            { icon: Award, x: "75%", y: "80%", delay: 1.1 },
        ].map((item, i) => (<motion.div key={i} className="absolute text-white/20 pointer-events-none hidden lg:block" style={{ left: item.x, top: item.y }} animate={{ y: [0, -14, 0], rotate: [0, 6, -6, 0] }} transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: item.delay }}>
              <item.icon className="w-16 h-16"/>
            </motion.div>)))}

          <div className="relative z-10 container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
              <motion.div variants={fadeInUp} className="eyebrow eyebrow-light">
                <ClipboardList className="w-4 h-4"/>
                <span>{'Dla terapeutów: logopedów, pedagogów, psychologów'}</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "5a12ab93313426", "Platforma"))}<br /><span className="text-orange-300">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "0683c9590f4366", "TERAPEUTA"))}</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/85 mb-10 max-w-2xl leading-relaxed">
                {'Profesjonalne narzędzie do diagnozy, monitorowania postępów i porównywania wyników '}
                <strong className="text-white">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "103f7f07294f43", "przed i po terapii"))}</strong>
                {'. Zwiększ efektywność swojej pracy — dane mówią same za siebie.'}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-base font-semibold bg-white text-primary hover:bg-white/90" asChild>
                  <a href="https://automater.pl/rest/order-viewer/buy/979413" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "eec38f56419981", "Kup dost\u0119p do Platformy \u2014 {cena:terapeuta}"))}<ChevronRight className="ml-2 w-4 h-4"/>
                  </a>
                </Button>
                <Button size="lg" className="h-14 px-8 text-base font-semibold bg-orange-500 hover:bg-orange-600 text-white border-0" asChild>
                  <Link to="/szkolenia-i-webinary">{'Szkolenia dla terapeutów'}</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── WYBÓR OFERTY (z audytu: jasna ścieżka terapeuty) ─── */}
        <section className="py-12 bg-white border-b border-slate-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mb-6">Co chcesz zrobić?</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {gb([
                { t: "Pracować z GoBrain w gabinecie", d: "Platforma Terapeuta: diagnoza PreTest/PostTest, profile dzieci, raporty postępów.", href: "#platforma", cta: "Poznaj Platformę" },
                { t: "Zostać Providerem GoBrain", d: "Szkolenie certyfikacyjne – najbliższe otwarte szkolenie: 27 lutego 2027, Warszawa.", href: "/szkolenia-i-webinary#provider", cta: "Zobacz szkolenie" },
                { t: "Wdrożyć GoBrain w placówce", d: "Pre & School: licencja dla szkoły, przedszkola, poradni lub gabinetu – bez limitu dzieci.", href: "/its-preschool", cta: "Poznaj Pre & School" },
              ].map((o) => (
                <div key={o.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900">{gb(o.t)}</h3>
                  <p className="mt-2 text-slate-600 flex-1">{gb(o.d)}</p>
                  {gb(o.href.startsWith("#") ? <a href={o.href} className="mt-4 font-semibold text-primary hover:underline">{gb(o.cta)} →</a> : <Link to={o.href} className="mt-4 font-semibold text-primary hover:underline">{gb(o.cta)} →</Link>)}
                </div>
              )))}
            </div>
            <DecisionNote id={5}>Liczniki niżej („100+ Providerów”, „98%”, „100% skuteczność terapii”, „5000+ dzieci”) – na które mamy źródło?</DecisionNote>
          </div>
        </section>

        {/* ─── STATS ─── */}
        <section className="py-12 bg-navy text-white">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-primary-foreground">
              {gb([
            { to: 100, suffix: "+", label: "Certyfikowanych Providerów" },
            { to: 8, suffix: "", label: "Obszarów diagnostycznych" },
            { to: 98, suffix: "%", label: "Terapeutów poleca platformę" },
            { to: 100, suffix: "%", label: "Skuteczność terapii" },
        ].map((s, i) => (<motion.div key={i} variants={fadeInUp} className="flex flex-col items-center gap-1">
                  <span className="text-4xl md:text-5xl font-black">
                    <CountUp to={s.to} suffix={s.suffix}/>
                  </span>
                  <span className="text-primary-foreground/80 text-sm font-medium">{gb(s.label)}</span>
                </motion.div>)))}
            </motion.div>
          </div>
        </section>

        <div id="platforma" className="scroll-mt-20" />
        {/* ─── VIDEO ─── */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-10">
              <motion.div variants={fadeInUp} className="eyebrow">
                <span>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "b132f869825e3b", "\u25B6"))}</span>
                <span>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "bf85c0dd581d16", "Zobacz platform\u0119 w dzia\u0142aniu"))}</span>
              </motion.div>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "9d37afc9cb8560", "Platforma TERAPEUTA \u2014 prezentacja"))}</motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "a23801228ab391", "Obejrzyj jak wygl\u0105da praca z platform\u0105 \u2014 od diagnozy, przez sesje treningowe, a\u017C po raporty wynik\u00F3w."))}</motion.p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="rounded-3xl overflow-hidden shadow-2xl bg-black">
              <video ref={videoRef} loop playsInline autoPlay muted className="w-full" style={{ maxHeight: "560px", transform: "scale(1.08)", transformOrigin: "center center" }}>
                <source src={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/platforma-terapeuta.mp4"))} type="video/mp4"/>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "0750a6feb60ca8", "Twoja przegl\u0105darka nie obs\u0142uguje odtwarzacza wideo."))}</video>
            </motion.div>
          </div>
        </section>

        {/* ─── BEFORE / AFTER ─── */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <div className="eyebrow !text-emerald-600">
                <TrendingUp className="w-4 h-4"/>
                <span>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "f8e3be7e8583f2", "Wyniki treningu"))}</span>
              </div>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "cbc7ce7fd50384", "Por\u00F3wnanie wynik\u00F3w: przed i po terapii"))}</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "0a7f4075b8f30b", "Platforma TERAPEUTA automatycznie generuje por\u00F3wnanie PreTest i PostTest. Poka\u017C rodzicom mierzalny post\u0119p dziecka."))}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Animated bars */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-6">
                <motion.h3 variants={fadeInUp} className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-primary"/>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "ac9ce9f1e11e30", "\u015Arednie wyniki po 8 tygodniach treningu"))}</motion.h3>
                {gb([
            { label: "Pamięć słuchowa", before: 41, after: 78, color: "text-blue-600", barColor: "bg-blue-500", delay: 0 },
            { label: "Koncentracja uwagi", before: 35, after: 74, color: "text-green-600", barColor: "bg-green-500", delay: 0.15 },
            { label: "Rozróżnianie dźwięków", before: 48, after: 82, color: "text-purple-600", barColor: "bg-purple-500", delay: 0.3 },
            { label: "Czas reakcji słuchowej", before: 39, after: 71, color: "text-orange-500", barColor: "bg-orange-500", delay: 0.45 },
            { label: "Odporność na rozpraszanie", before: 30, after: 68, color: "text-pink-600", barColor: "bg-pink-500", delay: 0.6 },
            { label: "Rozumienie poleceń", before: 44, after: 80, color: "text-teal-600", barColor: "bg-teal-500", delay: 0.75 },
        ].map((bar, i) => (<motion.div key={i} variants={fadeInUp}>
                    <AnimatedBar {...bar}/>
                  </motion.div>)))}

                <motion.div variants={fadeInUp} className="flex gap-4 pt-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded bg-muted-foreground/30"/>
                    <span className="text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "7d975d0f2f3c91", "Wynik przed terapi\u0105 (PreTest)"))}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded bg-green-500"/>
                    <span className="text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "941fdd3ac04346", "Wynik po terapii (PostTest)"))}</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Screen photo + success card */}
              <div className="space-y-6">
                <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img src={testResultsImg} alt="Ekran wyników interaktywnego treningu słuchowego w platformie GoBrain" className="w-full object-cover" loading="lazy" decoding="async"/>
                  <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-4 right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2">
                    <span className="text-2xl">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "46e7715aef8c25", "\uD83D\uDCC8"))}</span>
                    <div>
                      <p className="text-xs text-gray-500">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "d239a0c2e4f38e", "\u015Aredni przyrost"))}</p>
                      <p className="font-black text-green-600 text-lg">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "ee33bcd18fec5d", "+35%"))}</p>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="relative rounded-2xl overflow-hidden shadow-lg">
                  <img src={childSuccessImg} alt="Dziecko świętuje sukces z terapeutą" className="w-full object-cover max-h-52" loading="lazy" decoding="async"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 to-transparent flex items-end p-5">
                    <div>
                      <p className="text-white font-bold text-lg">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "d9a33376abe6df", "Widoczny post\u0119p ju\u017C po 4 tygodniach!"))}</p>
                      <p className="text-white/80 text-sm">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "a9b6ac76500eeb", "Potwierdzone badaniami na 5000+ dzieci"))}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── WORKFLOW ─── */}
        <section className="py-24 md:py-32 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "86e3014a6ce4f8", "Jak dzia\u0142a platforma?"))}</h2>
              <p className="text-xl text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "7cac14114b0fc8", "Cztery etapy do mierzalnych wynik\u00F3w"))}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              {/* Steps */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-3 space-y-4">
                {/* ETAP 01 */}
                <motion.div variants={fadeInUp} whileHover={{ x: 4 }} className="rounded-2xl bg-background border border-blue-200 hover:shadow-md transition-all overflow-hidden">
                  <div className="flex gap-5 p-5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <ClipboardList className="w-5 h-5"/>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-black text-muted-foreground tracking-widest">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "149619fa22a485", "ETAP 01"))}</span>
                        <ArrowRight className="w-3 h-3 text-muted-foreground"/>
                      </div>
                      <h3 className="font-bold text-foreground mb-1">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "5d131c7852d619", "Diagnoza \u2014 PreTest"))}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "f06ff87ebaba24", "PreTest sk\u0142ada si\u0119 z o\u015Bmiu zada\u0144 testuj\u0105cych podstawowe funkcje s\u0142uchowe dziecka. Dodatkowo terapeuta mo\u017Ce przeprowadza\u0107 szereg specjalistycznych ankiet i test\u00F3w, m.in. ocen\u0119 lateralizacji, ocen\u0119 gotowo\u015Bci szkolnej oraz ankiet\u0119 wst\u0119pn\u0105. Wszystkie te narz\u0119dzia pozwalaj\u0105 zidentyfikowa\u0107 mocne i s\u0142abe obszary funkcjonowania dziecka."))}</p>
                      <ul className="space-y-2">
                        {gb([
            { icon: Brain, label: "Ocena lateralizacji", sub: "preferencje stronne słuchu, wzroku i ruchu" },
            { icon: GraduationCap, label: "Ocena gotowości szkolnej", sub: "kluczowe obszary rozwojowe" },
            { icon: Target, label: "Identyfikacja mocnych i słabych stron", sub: "podstawa do planowania terapii" },
        ].map((item, j) => (<li key={j} className="flex items-start gap-2 text-sm">
                            <item.icon className="w-4 h-4 text-blue-500 shrink-0 mt-0.5"/>
                            <span><span className="font-semibold text-foreground">{gb(item.label)}</span> <span className="text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "4f59bbecc87341", "\u2014 "))}{gb(item.sub)}</span></span>
                          </li>)))}
                      </ul>
                    </div>
                  </div>
                </motion.div>

                {/* ETAP 02 */}
                <motion.div variants={fadeInUp} whileHover={{ x: 4 }} className="flex gap-5 p-5 rounded-2xl bg-background border border-green-200 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5"/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-muted-foreground tracking-widest">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "ef8bb5ee31ec2e", "ETAP 02"))}</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground"/>
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "0b2905acd169e4", "Przygotowanie planu terapii"))}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "37036077e4ab4f", "Na podstawie wynik\u00F3w diagnozy terapeuta, wraz z platform\u0105, przygotowuje indywidualny plan dzia\u0142a\u0144 terapeutycznych. Dzi\u0119ki precyzyjnej ocenie mocnych i s\u0142abych stron dziecka mo\u017Ce zaplanowa\u0107 skuteczne, celowe dzia\u0142ania terapeutyczne \u2014 a program GoBrain sam dostosuje poziom trudno\u015Bci do potrzeb dziecka."))}</p>
                  </div>
                </motion.div>

                {/* ETAP 03 */}
                <motion.div variants={fadeInUp} whileHover={{ x: 4 }} className="flex gap-5 p-5 rounded-2xl bg-background border border-purple-200 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                    <Activity className="w-5 h-5"/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-muted-foreground tracking-widest">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "bb1d9c624dfb7b", "ETAP 03"))}</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground"/>
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "7ec4bd9d1562ee", "Monitoring post\u0119p\u00F3w"))}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "4835d1ec55bc36", "Terapeuta ma pe\u0142n\u0105 kontrol\u0119 nad treningiem prowadzonym w domu \u2014 mo\u017Ce sprawdzi\u0107, kiedy trening zosta\u0142 wykonany, ile trwa\u0142 oraz jakie dziecko osi\u0105gn\u0119\u0142o wyniki. Platforma automatycznie por\u00F3wnuje poszczeg\u00F3lne zadania, wskazuj\u0105c obszary wymagaj\u0105ce wi\u0119kszej uwagi. Na podstawie wynik\u00F3w terapeuta mo\u017Ce te\u017C dostosowa\u0107 terapi\u0119 poza systemem GoBrain."))}</p>
                  </div>
                </motion.div>

                {/* ETAP 04 */}
                <motion.div variants={fadeInUp} whileHover={{ x: 4 }} className="flex gap-5 p-5 rounded-2xl bg-background border border-indigo-200 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5"/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-muted-foreground tracking-widest">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "e628a837e25cb9", "ETAP 04"))}</span>
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "ff40bbf7e2cdcd", "PostTest \u2014 mierzalny post\u0119p"))}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "5f4950b0aa0eae", "Po zako\u0144czeniu treningu terapeuta mo\u017Ce wykona\u0107 PostTest, kt\u00F3ry automatycznie por\u00F3wna wyniki przed i po treningu. Pozwala to na precyzyjne pokazanie tego, co i jak si\u0119 zmieni\u0142o w funkcjonowaniu dziecka. Rodzic otrzymuje wykresy w formie PDF prezentuj\u0105ce mierzalny post\u0119p \u2014 pe\u0142ny obraz efekt\u00F3w terapii."))}</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Images column */}
              <div className="lg:col-span-2 space-y-5">
                <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
                  <div className="rounded-3xl overflow-hidden shadow-2xl">
                    <img src={therapistOfficeImg} srcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/therapist-office-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/therapist-office-1280w.webp 1280w"))} sizes="(max-width: 768px) 100vw, 50vw" alt="Terapeutka logopedka przy biurku z platformą interaktywnego treningu słuchowego GoBrain" className="w-full object-cover" loading="lazy" decoding="async"/>
                  </div>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-4 -left-4 bg-background rounded-2xl border border-border shadow-xl p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-primary"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "197fe00817e1f4", "Monitoring w czasie rzeczywistym"))}</p>
                      <p className="font-bold text-foreground text-sm">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "c8c747ce268c77", "Ka\u017Cda sesja pod kontrol\u0105"))}</p>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="relative mt-6">
                  <div className="rounded-3xl overflow-hidden shadow-xl bg-muted">
                    <img src={dashboardPrePostImg} alt="Porównanie wyników PreTest i PostTest w platformie GoBrain — wykresy przed i po terapii słuchowej" className="w-full object-contain p-2" loading="lazy" decoding="async"/>
                  </div>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute -bottom-4 -right-4 bg-background rounded-2xl border border-border shadow-xl p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-green-600"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "65c883aad42e9f", "PreTest vs PostTest"))}</p>
                      <p className="font-bold text-foreground text-sm">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "fb2397be79ab36", "Mierzalny wynik terapii"))}</p>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.4 }} className="relative mt-6">
                  <div className="rounded-3xl overflow-hidden shadow-2xl">
                    <img src={childSuccessImg} alt="Dziecko po udanej terapii GoBrain" className="w-full object-cover" loading="lazy" decoding="async"/>
                  </div>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -bottom-4 -left-4 bg-background rounded-2xl border border-border shadow-xl p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
                      <Star className="w-4 h-4 text-indigo-600"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "5556cf1cf29235", "Efekty terapii"))}</p>
                      <p className="font-bold text-foreground text-sm">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "1fa5d6f6b7212c", "Mierzalny post\u0119p dziecka"))}</p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FEATURES ─── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "c7c1ea343a88fe", "Co zawiera Platforma TERAPEUTA?"))}</h2>
              <p className="text-lg text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "24bfe68cb432b1", "Kompletny zestaw diagnostyczny i monitoruj\u0105cy dla profesjonalist\u00F3w"))}</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gb([
            {
                icon: BarChart2, emoji: "📊",
                title: "Test 8 obszarów",
                desc: "PreTest i PostTest do badania pamięci słuchowej, czasu reakcji, odporności na rozpraszanie i rozumienia poleceń.",
                color: "bg-blue-50 border-blue-200",
            },
            {
                icon: ClipboardList, emoji: "📋",
                title: "Kwestionariusze i ankiety",
                desc: "Kwestionariusze, wywiad, próby diagnostyczne dziecka — ocena przygotowania do nauki, karta lateralizacji i pomoce do ćwiczeń.",
                color: "bg-purple-50 border-purple-200",
            },
            {
                icon: Activity, emoji: "📈",
                title: "Porównanie przed/po",
                desc: "Automatyczne porównanie PreTest i PostTest — precyzyjnie pokaż rodzicom postęp ich dziecka.",
                color: "bg-green-50 border-green-200",
            },
            {
                icon: Users, emoji: "👥",
                title: "Śledzenie postępów",
                desc: "Data i godzina aktywności, rodzaj zadań i wyniki każdego podopiecznego w czasie rzeczywistym. Monitorowanie aktywności terapeutycznej poza gabinetem oraz wsparcie rodziców w prowadzeniu terapii w domu.",
                color: "bg-orange-50 border-orange-200",
            },
            {
                icon: FileText, emoji: "📄",
                title: "Scenariusze i pomoce",
                desc: "Biblioteka scenariuszy terapeutycznych, planów działań i materiałów dydaktycznych do pracy z dziećmi.",
                color: "bg-pink-50 border-pink-200",
            },
            {
                icon: Award, emoji: "🏆",
                title: "Certyfikat Providera",
                desc: "Po zakupie i szkoleniu certyfikacyjnym zyskujesz tytuł Providera GoBrain i trafiasz na mapę terapeutów.",
                color: "bg-yellow-50 border-yellow-200",
            },
        ].map((feat, i) => (<motion.div key={i} variants={fadeInUp} whileHover={{ y: -4, scale: 1.01 }} className={`rounded-2xl p-6 border ${feat.color} transition-all`}>
                  <div className="text-3xl mb-4">{gb(feat.emoji)}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{gb(feat.title)}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{gb(feat.desc)}</p>
                </motion.div>)))}
            </motion.div>
          </div>
        </section>

        {/* ─── TESTIMONIAL strip ─── */}
        <section className="py-16 md:py-28 bg-primary/5 border-y border-primary/10">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gb([
            {
                quote: "Porównanie PreTest/PostTest robi ogromne wrażenie na rodzicach. Widzą czarno na białym, że terapia działa.",
                name: "mgr Katarzyna W.", role: "Logopeda, Warszawa",
            },
            {
                quote: "Platforma oszczędza mi godziny pracy administracyjnej. Wszystkie raporty i postępy dzieci w jednym miejscu.",
                name: "mgr Joanna K.", role: "Terapeuta SI, Kraków",
            },
            {
                quote: "Jako Provider GoBrain mam stały dopływ nowych pacjentów — rodzice znajdują mnie na mapie terapeutów.",
                name: "mgr Anna P.", role: "Pedagog specjalny, Gdańsk",
            },
        ].map((t, i) => (<motion.div key={i} variants={fadeInUp} className="bg-background rounded-2xl p-6 border border-border shadow-sm">
                  <div className="flex mb-3">
                    {gb([...Array(5)].map((_, s) => (<Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400"/>)))}
                  </div>
                  <blockquote className="text-sm text-muted-foreground leading-relaxed mb-4 italic">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "2d44c7a5849f01", "\""))}{gb(t.quote)}{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "ff4e6f23e70572", "\""))}</blockquote>
                  <div>
                    <p className="font-bold text-foreground text-sm">{gb(t.name)}</p>
                    <p className="text-xs text-muted-foreground">{gb(t.role)}</p>
                  </div>
                </motion.div>)))}
            </motion.div>
          </div>
        </section>

        {/* ─── SYSTEM REQUIREMENTS ─── */}
        <section className="py-20 md:py-28 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "a186ac07b21051", "Wymagania systemowe"))}</h2>
              <p className="text-lg text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "6a1b44a19caaaf", "Platforma Terapeuta dzia\u0142a na Windows (PC) i Android"))}</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="bg-background rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Monitor className="w-5 h-5 text-primary"/>
                  </div>
                  <h3 className="font-bold text-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "64f8ebc42049a0", "Windows PC"))}</h3>
                </div>
                <ul className="space-y-2">
                  {gb([
            "System: Windows 8 / 10 / 11",
            "Procesor: 2-rdzeniowy 1.8 GHz",
            "Pamięć RAM: min. 4 GB",
            "Karta graficzna: DirectX 11",
            "Wolne miejsce: min. 1 GB",
            "Rozdzielczość: 1280 × 720",
        ].map((req, i) => (<li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0"/>
                      {gb(req)}
                    </li>)))}
                </ul>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-background rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-green-600"/>
                  </div>
                  <h3 className="font-bold text-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "3038d394e3edd8", "Android"))}</h3>
                </div>
                <ul className="space-y-2">
                  {gb([
            "System: Android 7.0 lub nowszy",
            "Procesor: 4-rdzeniowy 1.5 GHz",
            "Pamięć RAM: min. 2 GB",
            "Wolne miejsce: min. 500 MB",
            "Rozdzielczość: min. 1280 × 720",
            "Słuchawki nauszne (zalecane)",
        ].map((req, i) => (<li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0"/>
                      {gb(req)}
                    </li>)))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── PROVIDER CTA ─── */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <GraduationCap className="w-7 h-7 text-primary"/>
                  </div>
                  <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "93a2b97b3f56a1", "Do\u0142\u0105cz do sieci"))}<br />{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "3c485ea4f5e18f", "Provider\u00F3w GoBrain"))}</h2>
                  <p className="text-lg text-muted-foreground mb-4 leading-relaxed">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "581b92db545329", "Kup Platform\u0119, uko\u0144cz szkolenie certyfikacyjne i zyskaj tytu\u0142 "))}<strong className="text-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "8dbb594727561e", "Providera GoBrain"))}</strong>{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "fe29a7db6c7649", ". Trafiasz na map\u0119 terapeut\u00F3w w ca\u0142ej Polsce."))}</p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="h-12 px-8" asChild>
                      <Link to="/szkolenia-i-webinary">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "c603bbc3bedafb", "Zapisz si\u0119 na szkolenie"))}</Link>
                    </Button>
                    <Button size="lg" variant="outline" className="h-12 px-8" asChild>
                      <a href="mailto:gobrainterapeuta@gmail.com">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "eac3e405cf3563", "Skontaktuj si\u0119"))}</a>
                    </Button>
                  </div>
                </div>
                <div className="space-y-3">
                  {gb([
            { icon: Target, text: "Certyfikat Providera GoBrain" },
            { icon: Users, text: "Widoczność na mapie terapeutów w Polsce" },
            { icon: Zap, text: "Indywidualny kod do zakupu kodów aktywacyjnych" },
            { icon: Brain, text: "Pełny dostęp do platformy diagnostycznej" },
            { icon: Star, text: "Wsparcie merytoryczne i szkoleniowe" },
        ].map((item, i) => (<motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border">
                      <item.icon className="w-5 h-5 text-primary shrink-0"/>
                      <span className="text-sm font-medium text-foreground">{gb(item.text)}</span>
                    </motion.div>)))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── MAP ─── */}
        <section id="mapa-terapeutow" className="py-20 bg-card border-t border-border">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-4">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "594d93aa72d8ac", "Mapa terapeut\u00F3w GoBrain"))}</h2>
              <p className="text-lg text-muted-foreground">{gb(cmsText("pages/StrefaTerapeutyPage.tsx", "1243793dd0d24f", "Znajd\u017A Providera GoBrain w Twoim mie\u015Bcie"))}</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="rounded-2xl overflow-hidden border border-border shadow-lg">
              <iframe title="Mapa terapeutów GoBrain" src="https://www.google.com/maps/d/embed?mid=1vzg81TvhC_-i_qYRo5o-VZ05K6dSfcy-" width="100%" height="450" style={{ border: 0, display: "block" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
            </motion.div>
          </div>
        </section>

      </div>
    </div>);
}
