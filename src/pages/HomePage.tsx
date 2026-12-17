import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants, animate, useInView } from "framer-motion";
import { SEO } from "@/components/SEO";
import ProblemCyclerComponent from "@/components/ProblemCycler";
import ProblemMindMapComponent from "@/components/ProblemMindMap";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import anetaPakielaImg from "@/assets/aneta-pakiela-new.webp";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import heroChildImg from "@/assets/hero-child-headphones.webp";
import childTabletImg from "@/assets/child-tablet-fun.webp";
import therapistChildImg from "@/assets/therapist-child.webp";
import childrenClassroomImg from "@/assets/children-classroom.webp";
import parentChildImg from "@/assets/parent-child-home.webp";
import productItsImg from "@/assets/product-its-gobrain.webp";
import productSchoolImg from "@/assets/product-its-school-ai.webp";
import productTerapeutaImg from "@/assets/product-terapeuta.webp";
import heroGobrainVideo from "@/assets/hero-gobrain.mp4";
import szkoleniaHeaderImg from "@/assets/aneta-pakiela.jpg";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { CheckCircle2, Brain, School, Stethoscope, GraduationCap, Home, Sparkles, Activity, Ear, Quote, ChevronRight, Music, Star, Zap, Heart, Target, BookOpen, Headphones, Smile, Trophy, Users, Shield, BarChart2, TrendingUp, Mic, Award, Volume2, VolumeX, Gamepad2, Play, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
function AnimatedCounter({ target, suffix = "" }: {
    target: number;
    suffix?: string;
}) {
    const [value, setValue] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        const controls = animate(0, target, {
            duration: 2,
            ease: "easeOut",
            onUpdate: (v) => setValue(Math.round(v)),
        });
        return controls.stop;
    }, [target]);
    return <span ref={ref}>{value}{suffix}</span>;
}
function ProgressBar({ label, before, after, color, bgColor, delay = 0 }: {
    label: string;
    before: number;
    after: number;
    color: string;
    bgColor: string;
    delay?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    return (<div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-foreground">{label}</span>
        <span className={`font-black ${color}`}>{cmsText("pages/HomePage.tsx", "205c011ec3d5cf", "+")}{after - before}{cmsText("pages/HomePage.tsx", "0b0f58e8a20b61", "pkt")}</span>
      </div>
      <div className="relative h-6 bg-muted rounded-full overflow-hidden">
        <div className="absolute h-full bg-muted-foreground/20 rounded-full" style={{ width: `${before}%` }}/>
        <motion.div className={`absolute h-full rounded-full ${bgColor}`} initial={{ width: 0 }} animate={inView ? { width: `${after}%` } : { width: 0 }} transition={{ duration: 1.3, ease: "easeOut", delay }}/>
        <div className="absolute inset-0 flex items-center px-3">
          <motion.span className="text-xs font-black text-white drop-shadow ml-auto" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: delay + 0.9 }}>
            {after}{cmsText("pages/HomePage.tsx", "d90c13c5575819", "%")}</motion.span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{cmsText("pages/HomePage.tsx", "5b1b0d7ada82ed", "Przed: ")}{before}{cmsText("pages/HomePage.tsx", "7e848b42aaedb4", "%")}</span>
        <span className={color}>{cmsText("pages/HomePage.tsx", "57c4f191eb8112", "Po 8 tygodniach: ")}{after}{cmsText("pages/HomePage.tsx", "374e6718454804", "%")}</span>
      </div>
    </div>);
}
function RingChart({ percent, color, label, sublabel }: {
    percent: number;
    color: string;
    label: string;
    sublabel: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true });
    const r = 38;
    const circ = 2 * Math.PI * r;
    return (<div ref={ref} className="flex flex-col items-center gap-2">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-muted"/>
          <motion.circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={circ} initial={{ strokeDashoffset: circ }} animate={inView ? { strokeDashoffset: circ - (circ * percent) / 100 } : { strokeDashoffset: circ }} transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}/>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span className="text-xl font-black text-foreground" initial={{ opacity: 0, scale: 0.5 }} animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }} transition={{ delay: 1, type: "spring" }}>
            {percent}{cmsText("pages/HomePage.tsx", "1191763a367edb", "%")}</motion.span>
        </div>
      </div>
      <p className="font-bold text-foreground text-sm text-center leading-tight">{label}</p>
      <p className="text-xs text-muted-foreground text-center">{sublabel}</p>
    </div>);
}
export default function HomePage() {
    const [pricingTab, setPricingTab] = useState<"all" | "home" | "school" | "therapist">("all");
    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };
    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };
    const heroVideoRef = useRef<HTMLVideoElement>(null);
    const [heroVideoMuted, setHeroVideoMuted] = useState(true);
    const toggleHeroVideoSound = (e?: React.MouseEvent) => {
        if (e)
            e.stopPropagation();
        if (!heroVideoRef.current)
            return;
        const newMuted = !heroVideoRef.current.muted;
        heroVideoRef.current.muted = newMuted;
        if (!newMuted) {
            heroVideoRef.current.volume = 1;
            heroVideoRef.current.play().catch(() => { });
        }
        setHeroVideoMuted(newMuted);
    };
    useEffect(() => {
        // Automatyczne odblokowanie dźwięku przy pierwszej interakcji na stronie (zgodnie z polityką przeglądarek)
        const handleFirstInteraction = () => {
            if (heroVideoRef.current) {
                heroVideoRef.current.muted = false;
                heroVideoRef.current.volume = 1;
                heroVideoRef.current.play().catch(() => { });
                setHeroVideoMuted(false);
            }
            window.removeEventListener("click", handleFirstInteraction);
            window.removeEventListener("touchstart", handleFirstInteraction);
        };
        window.addEventListener("click", handleFirstInteraction, { once: true });
        window.addEventListener("touchstart", handleFirstInteraction, { once: true });
        return () => {
            window.removeEventListener("click", handleFirstInteraction);
            window.removeEventListener("touchstart", handleFirstInteraction);
        };
    }, []);
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="ITS GoBrain – Trening słuchowy dla dzieci" description="GoBrain to innowacyjny trening słuchowy dla dzieci od 5 lat. Poprawia koncentrację, pamięć słuchową i mowę. Efekty widoczne po 4–8 tygodniach. Wypróbuj!" canonical="/"/>
      <div className="pt-16">
        {/* SECTION 1 - Hero */}
        <section className="relative py-12 md:py-16 overflow-hidden bg-primary text-white">
          <div className="absolute inset-0 z-0">
            <img src={heroChildImg} alt="Dziecko korzystające z interaktywnego treningu słuchowego ITS GoBrain w słuchawkach" className="w-full h-full object-cover opacity-60" style={{ objectPosition: "80% top", filter: "brightness(1.05)" }} fetchPriority="high" decoding="async"/>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-primary/10 lg:from-primary/90 lg:via-primary/60 lg:to-primary/5"/>
          </div>

          {/* Floating animated icons */}
          {[
            { icon: Music, x: "8%", y: "15%", color: "text-blue-200/40", delay: 0, size: "w-8 h-8" },
            { icon: Star, x: "85%", y: "20%", color: "text-yellow-200/40", delay: 0.5, size: "w-6 h-6" },
            { icon: Headphones, x: "90%", y: "70%", color: "text-purple-200/40", delay: 1, size: "w-7 h-7" },
            { icon: Heart, x: "5%", y: "75%", color: "text-pink-200/40", delay: 0.8, size: "w-6 h-6" },
            { icon: Zap, x: "15%", y: "45%", color: "text-orange-200/40", delay: 1.2, size: "w-5 h-5" },
            { icon: Smile, x: "78%", y: "45%", color: "text-green-200/40", delay: 0.3, size: "w-7 h-7" },
        ].map((item, i) => (<motion.div key={i} className={`absolute ${item.color} pointer-events-none hidden lg:block`} style={{ left: item.x, top: item.y }} animate={{ y: [0, -12, 0], rotate: [0, 8, -8, 0] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}>
              <item.icon className={item.size}/>
            </motion.div>))}

          <div className="relative z-10 container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Tekst 'Poprawa koncentracji' — LEWA STRONA */}
              <div className="lg:col-span-5 order-1">
                <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
                  <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full mb-6 font-black text-base uppercase tracking-widest border border-white/20 shadow-md" style={{ background: "linear-gradient(90deg, #0066cc, #7c3aed, #ea580c)", color: "#fff", letterSpacing: "0.12em" }}>
                    <Brain className="w-5 h-5 shrink-0"/>
                    <span>{cmsText("pages/HomePage.tsx", "3e8904e0e5b40b", "ITS GoBrain")}</span>
                  </motion.div>
                  
                  <motion.h1 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 uppercase">{cmsText("pages/HomePage.tsx", "80c6488f51c741", "Poprawa koncentracji i pami\u0119ci s\u0142uchowej")}</motion.h1>

                  <motion.p variants={fadeInUp} className="text-lg md:text-xl font-semibold text-orange-300 mb-6">{cmsText("pages/HomePage.tsx", "9ace0036442711", "Interaktywny Trening GoBrain dla dzieci (od 5 roku \u017Cycia)")}</motion.p>

                  <motion.p variants={fadeInUp} className="text-base md:text-lg text-white/90 mb-4 leading-relaxed">{cmsText("pages/HomePage.tsx", "e2fcbf03124a5b", "Zauwa\u017Casz, \u017Ce Twoje dziecko \"s\u0142yszy, ale nie s\u0142ucha\"? Ma problemy z czytaniem, pisaniem lub rozumieniem polece\u0144?")}</motion.p>

                  <motion.p variants={fadeInUp} className="text-base md:text-lg text-white/80 mb-8 leading-relaxed">{cmsText("pages/HomePage.tsx", "224c0fb177fe67", "GoBrain to innowacyjne narz\u0119dzie stworzone, by wspiera\u0107 terapi\u0119 uwagi i koncentracji s\u0142uchowej najm\u0142odszych poprzez anga\u017Cuj\u0105c\u0105 zabaw\u0119.")}</motion.p>
                  
                  <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-4">
                    <Button size="lg" className="text-base h-14 px-8 bg-white text-primary hover:bg-white/90 shadow-xl shadow-black/10" asChild data-testid="hero-buy-btn">
                      <Link to="/sklep">{cmsText("pages/HomePage.tsx", "6424168d76efc3", "Przejd\u017A do sklepu")}</Link>
                    </Button>
                    <Button size="lg" variant="outline" className="text-base h-14 px-8 border-white/30 text-white hover:bg-white/10 bg-transparent" asChild data-testid="hero-learn-btn">
                      <Link to="/its">{cmsText("pages/HomePage.tsx", "b5e7fbea44c9c4", "Dowiedz si\u0119 wi\u0119cej")}</Link>
                    </Button>
                  </motion.div>

                </motion.div>
              </div>

              {/* Natywne Wideo MP4 — PRAWA STRONA (PEŁNY EKRAN BEZ OBCINANIA NAPISÓW, ZERO IKON YOUTUBE) */}
              <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-7 order-2 w-full">
                <div onClick={toggleHeroVideoSound} className="cursor-pointer relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] border-2 border-white/25 bg-black group ring-1 ring-white/10 aspect-video flex items-center justify-center">
                  <video ref={heroVideoRef} src={heroGobrainVideo} autoPlay loop muted={heroVideoMuted} playsInline className="w-full h-full object-contain bg-black"/>

                  {/* Przycisk kontroli dźwięku */}
                  <button type="button" onClick={toggleHeroVideoSound} className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-black/85 hover:bg-black text-white text-xs font-bold border border-white/30 shadow-2xl backdrop-blur-md transition-all hover:scale-105 active:scale-95">
                    {heroVideoMuted ? (<>
                        <VolumeX className="w-4 h-4 text-orange-400 animate-pulse"/>
                        <span>{cmsText("pages/HomePage.tsx", "bf263b4c58eb39", "W\u0142\u0105cz d\u017Awi\u0119k \uD83D\uDD0A")}</span>
                      </>) : (<>
                        <Volume2 className="w-4 h-4 text-emerald-400"/>
                        <span>{cmsText("pages/HomePage.tsx", "fb60eca26ae39f", "D\u017Awi\u0119k w\u0142\u0105czony")}</span>
                      </>)}
                  </button>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* STATS BAR */}
        <section className="py-12 bg-primary">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-primary-foreground">
              {[
            { target: 5000, suffix: "+", label: "Dzieci skorzystało" },
            { target: 98, suffix: "%", label: "Zadowolonych rodziców" },
            { target: 750, suffix: "+", label: "Zdań treningowych" },
            { target: 4, suffix: "", label: "Poziomy trudności" },
        ].map((stat, i) => (<motion.div key={i} variants={fadeInUp} className="flex flex-col items-center gap-1">
                  <span className="text-4xl md:text-5xl font-black">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix}/>
                  </span>
                  <span className="text-primary-foreground/80 text-sm font-medium">{stat.label}</span>
                </motion.div>))}
            </motion.div>
          </div>
        </section>

        {/* SECTION - For whom? */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Lewa strona */}
              <div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    <Users className="w-4 h-4"/>
                    <span>{cmsText("pages/HomePage.tsx", "80f0c6f551977e", "Dla kogo?")}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{cmsText("pages/HomePage.tsx", "af8b21e36de64d", "Dla kogo jest program ITS GoBrain?")}</h2>
                  <p className="text-xl text-muted-foreground">{cmsText("pages/HomePage.tsx", "4e995d802e3cea", "Program dla dzieci od pi\u0105tego roku \u017Cycia")}</p>
                </motion.div>

                <ProblemCyclerComponent />
              </div>

              {/* Prawa strona — zdjęcie */}
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative h-full min-h-[350px]">
                <div className="rounded-3xl overflow-hidden shadow-2xl h-full">
                  <img src={therapistChildImg} srcSet={"/wp-content/themes/gobrain-faithful/dist/img/therapist-child-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/therapist-child-1280w.webp 1280w".split("/wp-content/themes/gobrain-faithful/dist/").join(import.meta.env.BASE_URL)} sizes="(max-width: 1024px) 100vw, 50vw" alt="Terapeutka logopedka pracuje z dzieckiem z interaktywnym treningiem słuchowym GoBrain" className="w-full h-full object-cover" loading="lazy" decoding="async"/>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -left-6 bg-background rounded-2xl border border-border shadow-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <Target className="w-6 h-6 text-green-600"/>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{cmsText("pages/HomePage.tsx", "cccd51e88af258", "Skuteczno\u015B\u0107")}</p>
                    <p className="font-bold text-foreground">{cmsText("pages/HomePage.tsx", "03d5c4ba00dc59", "Potwierdzona klinicznie")}</p>
                  </div>
                </motion.div>
              </motion.div>

            </div>
          </div>
        </section>




        {/* SECTION 8 - Pricing (Merged with Products) */}
        <section className="py-24 bg-[#f7f9fc] border-t border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            {/* Header banner with girl image */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="relative overflow-hidden rounded-[32px] bg-background border border-border/80 shadow-xl mb-16 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[320px]">
              {/* Left side: Image of the girl */}
              <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-auto">
                <img src={childTabletImg} srcSet={"/wp-content/themes/gobrain-faithful/dist/img/child-tablet-fun-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/child-tablet-fun-1280w.webp 1280w".split("/wp-content/themes/gobrain-faithful/dist/").join(import.meta.env.BASE_URL)} sizes="(max-width: 1024px) 100vw, 35vw" alt="Dziecko ćwiczy interaktywny trening słuchowy ITS GoBrain na tablecie" className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async"/>
              </div>
              
              {/* Right side: Text details */}
              <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 w-fit">
                  <Brain className="w-3.5 h-3.5"/>
                  <span>{cmsText("pages/HomePage.tsx", "d7745ec3faf182", "Rozwi\u0105zania i cennik")}</span>
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground mb-4 tracking-tight">{cmsText("pages/HomePage.tsx", "4b5ef677164480", "Wybierz odpowiednie rozwi\u0105zanie GoBrain")}</h2>
                <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed max-w-xl">{cmsText("pages/HomePage.tsx", "e55e26a867c489", "Programy treningowe, narz\u0119dzia diagnostyczne oraz szkolenia dopasowane do Twoich potrzeb \u2014 dla domu, szko\u0142y i gabinetu terapeutycznego.")}</p>
              </div>
            </motion.div>

            {/* Category Filter Tabs */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {[
            { id: "all", label: "Wszystkie kategorie", count: 5, icon: Sparkles },
            { id: "home", label: "Do zastosowania w domu", count: 1, icon: Home },
            { id: "school", label: "Dla Szkół, Przedszkoli, Poradni, Gabinetów", count: 1, icon: School },
            { id: "therapist", label: "Dla Terapeuty, Psychologa, Logopedy", count: 3, icon: Stethoscope },
        ].map((tab) => {
            const Icon = tab.icon;
            const isActive = pricingTab === tab.id;
            return (<button key={tab.id} onClick={() => setPricingTab(tab.id as any)} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-200 ${isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-[1.02]"
                    : "bg-background text-foreground/80 hover:bg-accent border border-border/80 hover:border-primary/40"}`}>
                    <Icon className={`w-4 h-4 ${isActive ? "text-primary-foreground" : "text-primary"}`}/>
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
                      {tab.count}
                    </span>
                  </button>);
        })}
            </motion.div>

            {/* CATEGORY 1 & 2: DO DOMU & DLA SZKÓŁ */}
            {(pricingTab === "all" || pricingTab === "home" || pricingTab === "school") && (<div className={`mb-14 ${pricingTab === "all"
                ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
                : "max-w-xl mx-auto"}`}>
                
                {/* Category 1: Do zastosowania w domu */}
                {(pricingTab === "all" || pricingTab === "home") && (<div className="flex flex-col">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-sm border border-primary/20">
                        <Home className="w-5 h-5"/>
                      </div>
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider mb-0.5">{cmsText("pages/HomePage.tsx", "49f3db922f367e", "Do zastosowania w domu")}</div>
                        <h3 className="text-lg font-bold text-foreground">{cmsText("pages/HomePage.tsx", "46352f1798ef24", "Dla dzieci i rodzic\u00F3w")}</h3>
                      </div>
                    </div>

                    <motion.div variants={fadeInUp} className="bg-background rounded-3xl border-2 border-primary shadow-xl relative flex flex-col overflow-hidden h-full">
                      <div className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{cmsText("pages/HomePage.tsx", "fac168a1468cad", "Najpopularniejszy")}</div>
                      <div className="aspect-[16/10] w-full overflow-hidden relative">
                        <img src={productItsImg} alt="ITS GoBrain" className="w-full h-full object-cover object-center" loading="lazy"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-lg font-bold text-foreground">{cmsText("pages/HomePage.tsx", "a2013263a634de", "ITS GoBrain")}</h4>
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">{cmsText("pages/HomePage.tsx", "1891475a01ccca", "Do domu")}</span>
                        </div>
                        <p className="text-muted-foreground mb-4 text-xs leading-relaxed min-h-[36px]">{cmsText("pages/HomePage.tsx", "1b5baed3dec812", "Indywidualny trening dla dziecka, do domu \u2014 dla dzieci od pi\u0105tego roku \u017Cycia")}</p>
                        <div className="flex gap-2 mb-4 flex-wrap">
                          <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">{cmsPrice("its-etap1", "390 PLN")}</span>
                        </div>
                        <ul className="space-y-2 mb-6 flex-1">
                          {["Interaktywny trening słuchowy (1 z 2 etapów)", "Zabawy z dźwiękami", "PC (Windows) i Android"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-xs font-medium text-foreground/90">
                              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5"/>
                              {feat}
                            </li>))}
                        </ul>
                        <Button className="w-full h-11 text-xs font-semibold mt-auto" asChild data-testid="pricing-main-btn">
                          <a href={AUTOMATER_PRODUCTS.itsEtap1} target="_blank" rel="noopener noreferrer">{cmsText("pages/HomePage.tsx", "7d6ad789f02675", "Kup kod aktywacyjny")}</a>
                        </Button>
                      </div>
                    </motion.div>
                  </div>)}

                {/* Category 2: Dla Szkół, Przedszkoli, Poradni, Gabinetów */}
                {(pricingTab === "all" || pricingTab === "school") && (<div className="flex flex-col">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-700 shrink-0 shadow-sm border border-teal-200">
                        <School className="w-5 h-5"/>
                      </div>
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-0.5 border border-teal-200/60">{cmsText("pages/HomePage.tsx", "554a0a8ced7988", "Dla Szk\u00F3\u0142, Przedszkoli, Poradni, Gabinet\u00F3w")}</div>
                        <h3 className="text-lg font-bold text-foreground">{cmsText("pages/HomePage.tsx", "794be83164c61a", "Dla instytucji i plac\u00F3wek")}</h3>
                      </div>
                    </div>

                    <motion.div variants={fadeInUp} className="bg-background rounded-3xl border-2 border-teal-500 shadow-xl relative flex flex-col overflow-hidden h-full">
                      <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{cmsText("pages/HomePage.tsx", "16a326927ec2a9", "Grupowe")}</div>
                      <div className="aspect-[16/10] w-full overflow-hidden relative">
                        <img src={productSchoolImg} alt="ITS GoBrain Pre & School" className="w-full h-full object-cover object-center" loading="lazy"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-lg font-bold text-foreground">{cmsText("pages/HomePage.tsx", "7cb46ef4d6f291", "ITS GoBrain Pre & School")}</h4>
                          <span className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200/70 px-2.5 py-1 rounded-full">{cmsText("pages/HomePage.tsx", "fdbb2f8d3697b5", "Plac\u00F3wki")}</span>
                        </div>
                        <p className="text-muted-foreground mb-4 text-xs leading-relaxed min-h-[36px]">{cmsText("pages/HomePage.tsx", "ec1aab687463f7", "Dla terapeut\u00F3w, szk\u00F3\u0142, przedszkoli, poradni i instytucji")}</p>
                        <div className="flex gap-2 mb-4">
                          <span className="text-xs bg-teal-50 text-teal-700 border border-teal-200/80 px-3 py-1 rounded-full font-bold">{cmsPrice("its-school", "1499 PLN / rok")}</span>
                        </div>
                        <ul className="space-y-2 mb-6 flex-1">
                          {["Wieloużytkownikowy dostęp", "Panel terapeuty", "Monitoring postępu"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-xs font-medium text-foreground/90">
                              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                              {feat}
                            </li>))}
                        </ul>
                        <Button variant="outline" className="w-full h-11 text-xs font-bold border-teal-500 text-teal-700 hover:bg-teal-50 hover:border-teal-600 mt-auto" asChild data-testid="pricing-school-btn">
                          <Link to="/its-preschool">{cmsText("pages/HomePage.tsx", "75c14357d27607", "Zam\u00F3w licencj\u0119")}</Link>
                        </Button>
                      </div>
                    </motion.div>
                  </div>)}

              </div>)}

            {/* CATEGORY 3: DLA TERAPEUTY, PSYCHOLOGA, LOGOPEDY */}
            {(pricingTab === "all" || pricingTab === "therapist") && (<div>
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0 shadow-sm border border-purple-200">
                    <Stethoscope className="w-5 h-5"/>
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold uppercase tracking-wider mb-0.5">{cmsText("pages/HomePage.tsx", "7e32d9daa75997", "Dla Terapeuty, Psychologa, Logopedy")}</div>
                    <h3 className="text-xl font-bold text-foreground">{cmsText("pages/HomePage.tsx", "b76a3c58bc9825", "Narz\u0119dzia diagnostyczne, gabinetowe i szkolenia")}</h3>
                  </div>
                </div>

                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {/* Card 1: Platforma Terapeuty */}
                  <motion.div variants={fadeInUp} className="bg-background rounded-3xl border-2 border-purple-400 shadow-lg relative flex flex-col overflow-hidden">
                    <div className="absolute top-3 left-3 z-10 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{cmsText("pages/HomePage.tsx", "26f12dc1bc7730", "Narz\u0119dzia")}</div>
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img src={productTerapeutaImg} alt="Platforma Terapeuty" className="w-full h-full object-cover object-[center_10%]" loading="lazy"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-foreground">{cmsText("pages/HomePage.tsx", "fdc6b5dcec066d", "Platforma Terapeuty")}</h4>
                        <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">{cmsText("pages/HomePage.tsx", "64fa6253592b6d", "Gabinet")}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 text-xs leading-relaxed min-h-[36px]">{cmsText("pages/HomePage.tsx", "2784969c452b6e", "Dla terapeut\u00F3w: logoped\u00F3w, pedagog\u00F3w, psycholog\u00F3w, itp.")}</p>
                      <div className="flex gap-2 mb-4">
                        <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full font-bold">{cmsPrice("terapeuta", "799 z\u0142")}</span>
                      </div>
                      <ul className="space-y-2 mb-6 flex-1">
                        {["Platforma diagnostyczna", "Test 8 obszarów", "Kwestionariusze i ankiety"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-xs font-medium text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5"/>
                            {feat}
                          </li>))}
                      </ul>
                      <Button variant="outline" className="w-full h-10 text-xs border-purple-400 text-purple-700 hover:bg-purple-50 mt-auto" asChild data-testid="pricing-therapist-btn">
                        <Link to="/strefa-terapeuty">{cmsText("pages/HomePage.tsx", "2f6841580e468e", "Dowiedz si\u0119 wi\u0119cej")}</Link>
                      </Button>
                    </div>
                  </motion.div>

                  {/* Card 2: Szkolenia */}
                  <motion.div variants={fadeInUp} className="bg-background rounded-3xl border-2 border-teal-400 shadow-lg relative flex flex-col overflow-hidden">
                    <div className="absolute top-3 left-3 z-10 bg-teal-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{cmsText("pages/HomePage.tsx", "03e273cc86a2d0", "Kursy")}</div>
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img src={szkoleniaHeaderImg} alt="Szkolenia" className="w-full h-full object-cover object-[center_10%]" loading="lazy"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-foreground">{cmsText("pages/HomePage.tsx", "c10b9915619926", "Szkolenia")}</h4>
                        <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">{cmsText("pages/HomePage.tsx", "63366bf992434f", "Edukacja")}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 text-xs leading-relaxed min-h-[36px]">{cmsText("pages/HomePage.tsx", "ea290a8bf0f7ca", "Kursy i webinary dla terapeut\u00F3w, logoped\u00F3w i pedagog\u00F3w")}</p>
                      <div className="flex gap-2 mb-4">
                        <span className="text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full font-bold">{cmsText("pages/HomePage.tsx", "f71901682b2f3b", "Online")}</span>
                      </div>
                      <ul className="space-y-2 mb-6 flex-1">
                        {["Kursy dla specjalistów", "Webinary i nagrania", "Certyfikat GoBrain"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-xs font-medium text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5"/>
                            {feat}
                          </li>))}
                      </ul>
                      <Button variant="outline" className="w-full h-10 text-xs border-teal-400 text-teal-700 hover:bg-teal-50 mt-auto" asChild data-testid="pricing-training-btn">
                        <Link to="/szkolenia-i-webinary">{cmsText("pages/HomePage.tsx", "e8b6c4c093aea9", "Zobacz szkolenia")}</Link>
                      </Button>
                    </div>
                  </motion.div>

                  {/* Card 3: Karta Mowy */}
                  <motion.div variants={fadeInUp} className="bg-background rounded-3xl border-2 border-green-400 shadow-lg relative flex flex-col overflow-hidden">
                    <div className="absolute top-3 left-3 z-10 bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{cmsText("pages/HomePage.tsx", "b286a650f6e8d7", "Nowo\u015B\u0107")}</div>
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img src={therapistChildImg} alt="Karta Mowy" className="w-full h-full object-cover object-[center_15%]" loading="lazy"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-foreground">{cmsText("pages/HomePage.tsx", "965cd808ae876e", "Karta Mowy")}</h4>
                        <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{cmsText("pages/HomePage.tsx", "699a91b37cff11", "Diagnostyka")}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 text-xs leading-relaxed min-h-[36px]">{cmsText("pages/HomePage.tsx", "610ccea0af698c", "Cyfrowe narz\u0119dzie diagnostyczne dla logoped\u00F3w i terapeut\u00F3w")}</p>
                      <div className="flex gap-2 mb-4 flex-wrap">
                        <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-bold">{cmsPrice("karty-mowy", "389 PLN")}</span>
                      </div>
                      <ul className="space-y-2 mb-6 flex-1">
                        {["Karta badania mowy", "Gry logopedyczne online", "Materiały PDF do druku"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-xs font-medium text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5"/>
                            {feat}
                          </li>))}
                      </ul>
                      <Button className="w-full h-10 text-xs font-semibold bg-green-600 hover:bg-green-700 text-white mt-auto" asChild data-testid="pricing-karta-btn">
                        <Link to="/kartamowy">{cmsText("pages/HomePage.tsx", "bc662d67d5c878", "Dowiedz si\u0119 wi\u0119cej")}</Link>
                      </Button>
                    </div>
                  </motion.div>

                </motion.div>
              </div>)}

            {/* Link to other educational programs */}
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-12 flex justify-center">
              <Link to="/pegobrain" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors border border-primary/20 hover:border-primary/40 px-6 py-3 rounded-full bg-primary/5 hover:bg-primary/10" data-testid="link-programy-edukacyjne">
                <BookOpen className="w-4 h-4"/>{cmsText("pages/HomePage.tsx", "73bc337927699d", "Zobacz te\u017C: Programy edukacyjne \u2014 gry logopedyczne i \u0107wiczenia dla dzieci")}<ChevronRight className="w-4 h-4"/>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CO NAS WYRÓZNIA */}
        <section className="py-24 bg-gray-50/40 border-b border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-12 text-center lg:text-left">
              <motion.h2 variants={fadeInUp} className="text-3xl font-extrabold text-foreground tracking-tight mb-4">{cmsText("pages/HomePage.tsx", "ddb8a3c53f78cb", "Co wyr\u00F3\u017Cnia metod\u0119 ITS GoBrain?")}</motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl">{cmsText("pages/HomePage.tsx", "99154e95a9ba08", "Poznaj cechy i rozwi\u0105zania, kt\u00F3re sprawiaj\u0105, \u017Ce trening s\u0142uchowy jest tak anga\u017Cuj\u0105cy i skuteczny.")}</motion.p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="relative z-10 grid grid-cols-6 gap-4">
              {/* Card 1: 100% (Col-span 2) */}
              <motion.div variants={fadeInUp} className="col-span-full lg:col-span-2 flex">
                <Card className="relative w-full flex overflow-hidden rounded-3xl bg-background border border-border/80 hover:shadow-lg transition-all duration-300">
                  <CardContent className="relative m-auto size-fit pt-8 pb-8 flex flex-col items-center">
                    <div className="relative flex h-24 w-56 items-center">
                      <svg className="text-primary/10 absolute inset-0 size-full" viewBox="0 0 254 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M112.891 97.7022C140.366 97.0802 171.004 94.6715 201.087 87.5116C210.43 85.2881 219.615 82.6412 228.284 78.2473C232.198 76.3179 235.905 73.9942 239.348 71.3124C241.85 69.2557 243.954 66.7571 245.555 63.9408C249.34 57.3235 248.281 50.5341 242.498 45.6109C239.033 42.7237 235.228 40.2703 231.169 38.3054C219.443 32.7209 207.141 28.4382 194.482 25.534C184.013 23.1927 173.358 21.7755 162.64 21.2989C161.376 21.3512 160.113 21.181 158.908 20.796C158.034 20.399 156.857 19.1682 156.962 18.4535C157.115 17.8927 157.381 17.3689 157.743 16.9139C158.104 16.4588 158.555 16.0821 159.067 15.8066C160.14 15.4683 161.274 15.3733 162.389 15.5286C179.805 15.3566 196.626 18.8373 212.998 24.462C220.978 27.2494 228.798 30.4747 236.423 34.1232C240.476 36.1159 244.202 38.7131 247.474 41.8258C254.342 48.2578 255.745 56.9397 251.841 65.4892C249.793 69.8582 246.736 73.6777 242.921 76.6327C236.224 82.0192 228.522 85.4602 220.502 88.2924C205.017 93.7847 188.964 96.9081 172.738 99.2109C153.442 101.949 133.993 103.478 114.506 103.79C91.1468 104.161 67.9334 102.97 45.1169 97.5831C36.0094 95.5616 27.2626 92.1655 19.1771 87.5116C13.839 84.5746 9.1557 80.5802 5.41318 75.7725C-0.54238 67.7259 -1.13794 59.1763 3.25594 50.2827C5.82447 45.3918 9.29572 41.0315 13.4863 37.4319C24.2989 27.5721 37.0438 20.9681 50.5431 15.7272C68.1451 8.8849 86.4883 5.1395 105.175 2.83669C129.045 0.0992292 153.151 0.134761 177.013 2.94256C197.672 5.23215 218.04 9.01724 237.588 16.3889C240.089 17.3418 242.498 18.5197 244.933 19.6446C246.627 20.4387 247.725 21.6695 246.997 23.615C246.455 25.1105 244.814 25.5605 242.63 24.5811C230.322 18.9961 217.233 16.1904 204.117 13.4376C188.761 10.3438 173.2 8.36665 157.558 7.52174C129.914 5.70776 102.154 8.06792 75.2124 14.5228C60.6177 17.8788 46.5758 23.2977 33.5102 30.6161C26.6595 34.3329 20.4123 39.0673 14.9818 44.658C12.9433 46.8071 11.1336 49.1622 9.58207 51.6855C4.87056 59.5336 5.61172 67.2494 11.9246 73.7608C15.2064 77.0494 18.8775 79.925 22.8564 82.3236C31.6176 87.7101 41.3848 90.5291 51.3902 92.5804C70.6068 96.5773 90.0219 97.7419 112.891 97.7022Z" fill="currentColor"/>
                      </svg>
                      <span className="mx-auto block w-fit text-5xl font-black text-primary">{cmsText("pages/HomePage.tsx", "7fb1301379d11a", "100%")}</span>
                    </div>
                    <div className="text-center mt-6">
                      <h3 className="text-lg font-bold text-foreground transition">{cmsText("pages/HomePage.tsx", "bd2d6339d846dc", "Bez frustracji")}</h3>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{cmsText("pages/HomePage.tsx", "321dac24248ae7", "Program sam rozpoznaje, kiedy dziecku jest za trudno lub za \u0142atwo, i dostosowuje zadania na bie\u017C\u0105co. Dziecko nie musi wo\u0142a\u0107 rodzica \u2014 radzi sobie samo.")}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Card 2: Dial (Col-span 2) */}
              <motion.div variants={fadeInUp} className="col-span-full sm:col-span-3 lg:col-span-2">
                <Card className="relative overflow-hidden bg-background border border-border/80 hover:shadow-lg transition-all duration-300 rounded-3xl h-full flex flex-col justify-between">
                  <CardContent className="pt-8 pb-8 flex-1 flex flex-col justify-between">
                    <div className="relative mx-auto flex aspect-square size-32 rounded-full border before:absolute before:-inset-2 before:rounded-full before:border dark:border-white/10 dark:before:border-white/5">
                      <svg className="m-auto size-20" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M 10 50 A 40 40 0 0 1 90 50" stroke="currentColor" strokeWidth="8" className="text-zinc-200 dark:text-zinc-800" strokeLinecap="round"/>
                        <path d="M 10 50 A 40 40 0 0 1 70 18" stroke="url(#dialGradient)" strokeWidth="8" strokeLinecap="round"/>
                        <line x1="50" y1="50" x2="65" y2="25" stroke="currentColor" strokeWidth="4" className="text-primary-600 dark:text-primary-500" strokeLinecap="round"/>
                        <circle cx="50" cy="50" r="6" stroke="currentColor" strokeWidth="3" className="text-primary-600 dark:text-primary-500 fill-background"/>
                        <defs>
                          <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="currentColor" className="text-primary-600/40"/>
                            <stop offset="100%" stopColor="currentColor" className="text-primary-600 dark:text-primary-500"/>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <div className="text-center mt-6">
                      <h3 className="text-lg font-bold text-foreground transition">{cmsText("pages/HomePage.tsx", "23e95c7238d2c7", "Adaptacja w czasie rzeczywistym")}</h3>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{cmsText("pages/HomePage.tsx", "86d73ab5ac173a", "System automatycznie i na bie\u017C\u0105co dopasowuje poziom trudno\u015Bci zada\u0144 do mo\u017Cliwo\u015Bci dziecka \u2013 bez potrzeby r\u0119cznej korekty.")}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Card 3: Wave/Line chart (Col-span 2) */}
              <motion.div variants={fadeInUp} className="col-span-full sm:col-span-3 lg:col-span-2">
                <Card className="relative overflow-hidden bg-background border border-border/80 hover:shadow-lg transition-all duration-300 rounded-3xl h-full flex flex-col justify-between">
                  <CardContent className="pt-8 pb-8 flex-1 flex flex-col justify-between">
                    <div className="pt-6 lg:px-6">
                      <svg className="text-muted-foreground w-full h-auto" viewBox="0 0 386 123" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="386" height="123" rx="10"/>
                        <g>
                          <circle className="text-primary/20" cx="29" cy="29" r="15" fill="currentColor"/>
                          <circle className="text-primary/50" cx="29" cy="29" r="10" fill="currentColor"/>
                          <circle className="text-primary" cx="29" cy="29" r="5" fill="currentColor"/>
                          <text x="52" y="34" fill="currentColor" className="text-foreground text-sm font-semibold" style={{ fontFamily: 'inherit' }}>{cmsText("pages/HomePage.tsx", "6f3a6654172339", "Motywacja")}</text>
                          <text x="370" y="34" textAnchor="end" fill="currentColor" className="text-primary text-sm font-semibold" style={{ fontFamily: 'inherit' }}>{cmsText("pages/HomePage.tsx", "27a7a54d7d72d4", "92% skupienia")}</text>
                        </g>
                        <path fillRule="evenodd" clipRule="evenodd" d="M3 123C3 123 14.3298 94.153 35.1282 88.0957C55.9266 82.0384 65.9333 80.5508 65.9333 80.5508C65.9333 80.5508 80.699 80.5508 92.1777 80.5508C103.656 80.5508 100.887 63.5348 109.06 63.5348C117.233 63.5348 117.217 91.9728 124.78 91.9728C132.343 91.9728 142.264 78.03 153.831 80.5508C165.398 83.0716 186.825 91.9728 193.761 91.9728C200.697 91.9728 206.296 63.5348 214.07 63.5348C221.844 63.5348 238.653 93.7771 244.234 91.9728C249.814 90.1684 258.8 60 266.19 60C272.075 60 284.1 88.057 286.678 88.0957C294.762 88.2171 300.192 72.9284 305.423 72.9284C312.323 72.9284 323.377 65.2437 335.553 63.5348C347.729 61.8259 348.218 82.07 363.639 80.5508C367.875 80.1335 372.949 82.2017 376.437 87.1008C379.446 91.3274 381.054 97.4325 382.521 104.647C383.479 109.364 382.521 123 382.521 123" fill="url(#paint0_linear_0_106_new)"/>
                        <path className="text-primary" d="M3 121.077C3 121.077 15.3041 93.6691 36.0195 87.756C56.7349 81.8429 66.6632 80.9723 66.6632 80.9723C66.6632 80.9723 80.0327 80.9723 91.4656 80.9723C102.898 80.9723 100.415 64.2824 108.556 64.2824C116.696 64.2824 117.693 92.1332 125.226 92.1332C132.759 92.1332 142.07 78.5115 153.591 80.9723C165.113 83.433 186.092 92.1332 193 92.1332C199.908 92.1332 205.274 64.2824 213.017 64.2824C220.76 64.2824 237.832 93.8946 243.39 92.1332C248.948 90.3718 257.923 60.5 265.284 60.5C271.145 60.5 283.204 87.7182 285.772 87.756C293.823 87.8746 299.2 73.0802 304.411 73.0802C311.283 73.0802 321.425 65.9506 333.552 64.2824C345.68 62.6141 346.91 82.4553 362.27 80.9723C377.629 79.4892 383 106.605 383 106.605" stroke="currentColor" strokeWidth="3"/>
                        <defs>
                          <linearGradient id="paint0_linear_0_106_new" x1="3" y1="60" x2="3" y2="123" gradientUnits="userSpaceOnUse">
                            <stop className="text-primary/10" stopColor="currentColor"/>
                            <stop className="text-transparent" offset="1" stopColor="currentColor" stopOpacity="0.103775"/>
                          </linearGradient>
                          <clipPath id="clip0_0_106">
                            <rect width="358" height="30" fill="white" transform="translate(14 14)"/>
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                    <div className="text-center mt-8">
                      <h3 className="text-lg font-bold text-foreground transition">{cmsText("pages/HomePage.tsx", "174f520ef38377", "Skuteczny tam, gdzie inne zawodz\u0105")}</h3>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{cmsText("pages/HomePage.tsx", "49794a99b3e273", "Dzia\u0142a nawet przy braku motywacji dziecka \u2014 nie wymaga, \u017Ceby rodzic stale nadzorowa\u0142 i zaznacza\u0142 odpowiedzi za dziecko.")}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Card 4: Shield with lines (Col-span 3) */}
              <motion.div variants={fadeInUp} className="col-span-full lg:col-span-3">
                <Card className="relative overflow-hidden bg-background border border-border/80 hover:shadow-lg transition-all duration-300 rounded-3xl h-full flex flex-col justify-between">
                  <CardContent className="grid h-full pt-8 pb-8 sm:grid-cols-2 items-center">
                    <div className="relative z-10 flex flex-col justify-between h-full space-y-12 lg:space-y-6">
                      <div className="relative flex aspect-square size-12 rounded-full border before:absolute before:-inset-2 before:rounded-full before:border dark:border-white/10 dark:before:border-white/5">
                        <Shield className="m-auto size-5 text-primary" strokeWidth={1.5}/>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-foreground transition">{cmsText("pages/HomePage.tsx", "22c31d6e460e95", "Unikalne podej\u015Bcie")}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{cmsText("pages/HomePage.tsx", "bc7c3855a19e25", "Zaczynamy od prostszego \u0142\u0105czenia patrzenia ze s\u0142uchaniem. Wizualne podpowiedzi z czasem stopniowo zanikaj\u0105, stymuluj\u0105c sam s\u0142uch.")}</p>
                      </div>
                    </div>
                    <div className="relative -mb-8 -mr-8 mt-6 h-fit border-l border-t p-6 py-6 sm:ml-6 rounded-tl-3xl bg-gray-50/50">
                      <div className="absolute left-3 top-2 flex gap-1">
                        <span className="block size-2 rounded-full border border-border bg-gray-200"></span>
                        <span className="block size-2 rounded-full border border-border bg-gray-200"></span>
                        <span className="block size-2 rounded-full border border-border bg-gray-200"></span>
                      </div>
                      <svg className="w-full sm:w-[150%]" viewBox="0 0 366 231" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M0.148438 231V179.394L1.92188 180.322L2.94482 177.73L4.05663 183.933L6.77197 178.991L7.42505 184.284L9.42944 187.985L11.1128 191.306V155.455L13.6438 153.03V145.122L14.2197 142.829V150.454V154.842L15.5923 160.829L17.0793 172.215H19.2031V158.182L20.7441 153.03L22.426 148.111V142.407L24.7471 146.86V128.414L26.7725 129.918V120.916L28.1492 118.521L28.4653 127.438L29.1801 123.822L31.0426 120.525V130.26L32.3559 134.71L34.406 145.122V137.548L35.8982 130.26L37.1871 126.049L38.6578 134.71L40.659 138.977V130.26V126.049L43.7557 130.26V123.822L45.972 112.407L47.3391 103.407V92.4726L49.2133 98.4651V106.053L52.5797 89.7556L54.4559 82.7747L56.1181 87.9656L58.9383 89.7556V98.4651L60.7617 103.407L62.0545 123.822L63.8789 118.066L65.631 122.082L68.5479 114.229L70.299 109.729L71.8899 118.066L73.5785 123.822V130.26L74.9446 134.861L76.9243 127.87L78.352 134.71V138.977L80.0787 142.407V152.613L83.0415 142.407V130.26L86.791 123.822L89.0121 116.645V122.082L90.6059 127.87L92.3541 131.77L93.7104 123.822L95.4635 118.066L96.7553 122.082V137.548L99.7094 140.988V131.77L101.711 120.525L103.036 116.645V133.348L104.893 136.218L106.951 140.988L108.933 134.71L110.797 130.26L112.856 140.988V148.111L115.711 152.613L117.941 145.122L119.999 140.988V148.111L123.4 152.613L125.401 158.182L130.547 150.454V156.566L131.578 155.455L134.143 158.182L135.594 168.136L138.329 158.182L140.612 160.829L144.681 169.5L147.011 155.455L148.478 151.787L151.02 152.613L154.886 145.122L158 143.412L159.406 140.637L159.496 133.348L162.295 127.87V122.082L163.855 116.645V109.729L164.83 104.407L166.894 109.729L176.249 98.4651L178.254 106.169L180.77 98.4651V81.045L182.906 69.1641L184.8 56.8669L186.477 62.8428L187.848 79.7483L188.849 106.169L191.351 79.7483L193.485 75.645V98.4651L196.622 94.4523L198.623 87.4228V79.7483L200.717 75.645L202.276 81.045V89.3966L203.638 113.023L205.334 99.8037L207.164 94.4523L208.982 98.4651V102.176L211.267 107.64L212.788 81.045L214.437 66.0083L216.19 62.8428L217.941 56.8669V73.676V79.7483L220.28 75.645L222.516 66.0083V73.676H226.174V84.8662L228.566 98.4651L230.316 75.645L233.61 94.4523V104.25L236.882 102.176L239.543 113.023L241.057 98.4651L243.604 94.4523L244.975 106.169L245.975 87.4228L247.272 89.3966L250.732 84.8662L251.733 96.7549L254.644 94.4523L257.452 99.8037L259.853 91.3111L261.193 84.8662L264.162 75.645L265.808 87.4228L267.247 58.4895L269.757 66.0083L276.625 13.5146L273.33 58.4895L276.25 67.6563L282.377 20.1968L281.37 58.4895V66.0083L283.579 75.645L286.033 56.8669L287.436 73.676L290.628 77.6636L292.414 84.8662L294.214 61.3904L296.215 18.9623L300.826 0.947876L297.531 56.8669L299.973 62.8428L305.548 22.0598L299.755 114.956L301.907 105.378L304.192 112.688V94.9932L308.009 80.0829L310.003 94.9932L311.004 102.127L312.386 105.378L315.007 112.688L316.853 98.004L318.895 105.378L321.257 94.9932L324.349 100.81L325.032 80.0829L327.604 61.5733L329.308 82.3223L333.525 52.7986L334.097 52.145L334.735 55.6812L337.369 59.8108V73.676L340.743 87.9656L343.843 96.3728L348.594 82.7747L349.607 81.045L351 89.7556L352.611 96.3728L355.149 94.9932L356.688 102.176L359.396 108.784L360.684 111.757L365 95.7607V231H148.478H0.148438Z" fill="url(#paint0_linear_0_705_new)"/>
                        <path className="text-primary" d="M1 179.796L4.05663 172.195V183.933L7.20122 174.398L8.45592 183.933L10.0546 186.948V155.455L12.6353 152.613V145.122L15.3021 134.71V149.804V155.455L16.6916 160.829L18.1222 172.195V158.182L19.8001 152.613L21.4105 148.111V137.548L23.6863 142.407V126.049L25.7658 127.87V120.525L27.2755 118.066L29.1801 112.407V123.822L31.0426 120.525V130.26L32.3559 134.71L34.406 145.122V137.548L35.8982 130.26L37.1871 126.049L38.6578 134.71L40.659 138.977V130.26V126.049L43.7557 130.26V123.822L45.972 112.407L47.3391 103.407V92.4726L49.2133 98.4651V106.053L52.5797 89.7556L54.4559 82.7747L56.1181 87.9656L58.9383 89.7556V98.4651L60.7617 103.407L62.0545 123.822L63.8789 118.066L65.631 122.082L68.5479 114.229L70.299 109.729L71.8899 118.066L73.5785 123.822V130.26L74.9446 134.861L76.9243 127.87L78.352 134.71V138.977L80.0787 142.407V152.613L83.0415 142.407V130.26L86.791 123.822L89.0121 116.645V122.082L90.6059 127.87L92.3541 131.77L93.7104 123.822L95.4635 118.066L96.7553 122.082V137.548L99.7094 140.988V131.77L101.711 120.525L103.036 116.645V133.348L104.893 136.218L106.951 140.988L108.933 134.71L110.797 130.26L112.856 140.988V148.111L115.711 152.613L117.941 145.122L119.999 140.988L121.501 148.111L123.4 152.613L125.401 158.182L127.992 152.613L131.578 146.76V155.455L134.143 158.182L135.818 164.629L138.329 158.182L140.612 160.829L144.117 166.757L146.118 155.455L147.823 149.804L151.02 152.613L154.886 145.122L158.496 140.988V133.348L161.295 127.87V122.082L162.855 116.645V109.729L164.83 104.407L166.894 109.729L176.249 98.4651L178.254 106.169L180.77 98.4651V81.045L182.906 69.1641L184.8 56.8669L186.477 62.8428L187.848 79.7483L188.849 106.169L191.351 79.7483L193.485 75.645V98.4651L196.622 94.4523L198.623 87.4228V79.7483L200.717 75.645L202.276 81.045V89.3966L203.638 113.023L205.334 99.8037L207.164 94.4523L208.982 98.4651V102.176L211.267 107.64L212.788 81.045L214.437 66.0083L216.19 62.8428L217.941 56.8669V73.676V79.7483L220.28 75.645L222.516 66.0083V73.676H226.174V84.8662L228.566 98.4651L230.316 75.645L233.61 94.4523V104.25L236.882 102.176L239.543 113.023L241.057 98.4651L243.604 94.4523L244.975 106.169L245.975 87.4228L247.272 89.3966L250.732 84.8662L251.733 96.7549L254.644 94.4523L257.452 99.8037L259.853 91.3111L261.193 84.8662L264.162 75.645L265.808 87.4228L267.247 58.4895L269.757 66.0083L276.625 13.5146L273.33 58.4895L276.25 67.6563L282.377 20.1968L281.37 58.4895V66.0083L283.579 75.645L286.033 56.8669L287.436 73.676L290.628 77.6636L292.414 84.8662L294.214 61.3904L296.215 18.9623L300.826 0.947876L297.531 56.8669L299.973 62.8428L305.548 22.0598L299.755 114.956L301.907 105.378L304.192 112.688V94.9932L308.009 80.0829L310.003 94.9932L311.004 102.127L312.386 105.378L315.007 112.688L316.853 98.004L318.895 105.378L321.257 94.9932L324.349 100.81L325.032 80.0829L327.604 61.5733L329.357 74.9864L332.611 52.6565L334.352 48.5552L335.785 55.2637L338.377 59.5888V73.426L341.699 87.5181L343.843 93.4347L347.714 82.1171L350.229 78.6821L351.974 89.7556L353.323 94.9932L355.821 93.4347L357.799 102.127L360.684 108.794L363.219 98.004L365 89.7556" stroke="currentColor" strokeWidth="2"/>
                        <defs>
                          <linearGradient id="paint0_linear_0_705_new" x1="0.85108" y1="0.947876" x2="0.85108" y2="230.114" gradientUnits="userSpaceOnUse">
                            <stop className="text-primary/10" stopColor="currentColor"/>
                            <stop className="text-transparent" offset="1" stopColor="currentColor" stopOpacity="0.01"/>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Card 5: Avatars / Users (Col-span 3) */}
              <motion.div variants={fadeInUp} className="col-span-full lg:col-span-3">
                <Card className="relative overflow-hidden bg-background border border-border/80 hover:shadow-lg transition-all duration-300 rounded-3xl h-full flex flex-col justify-between">
                  <CardContent className="grid h-full pt-8 pb-8 sm:grid-cols-2 items-center">
                    <div className="relative z-10 flex flex-col justify-between h-full space-y-12 lg:space-y-6">
                      <div className="relative flex aspect-square size-12 rounded-full border before:absolute before:-inset-2 before:rounded-full before:border dark:border-white/10 dark:before:border-white/5">
                        <Gamepad2 className="m-auto size-6 text-primary" strokeWidth={1.5}/>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-foreground transition">{cmsText("pages/HomePage.tsx", "5d33d364df820a", "Trening jak gra")}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{cmsText("pages/HomePage.tsx", "28569a2f6cf091", "Grafika i anga\u017Cuj\u0105ca forma zabawy same przyci\u0105gaj\u0105 uwag\u0119. Dziecko ch\u0119tnie \u0107wiczy samodzielnie bez namawiania.")}</p>
                      </div>
                    </div>
                    <div className="relative mt-6 sm:-my-8 sm:-mr-8 h-full flex flex-col justify-center bg-gray-50/50 p-6 py-6 sm:ml-6 border-l">
                      <div className="relative flex h-full flex-col justify-center space-y-3 py-6">
                        <div className="relative flex items-center gap-3 bg-background border border-border/60 rounded-2xl p-2.5 shadow-sm transform hover:scale-[1.02] transition-transform duration-300">
                          <div className="size-8 rounded-xl bg-green-100 dark:bg-green-950/40 flex items-center justify-center text-green-600 font-bold text-xs">{cmsText("pages/HomePage.tsx", "31780ce8d4dc50", "\u2713")}</div>
                          <div>
                            <div className="text-[11px] font-bold text-foreground">{cmsText("pages/HomePage.tsx", "481dda3176cda0", "Gra: Zwierz\u0119ta (S\u0142uch)")}</div>
                            <div className="text-[9px] text-muted-foreground">{cmsText("pages/HomePage.tsx", "b6c2f9678f827d", "Uko\u0144czono \u2022 +120 XP")}</div>
                          </div>
                        </div>

                        <div className="relative flex items-center gap-3 bg-background border border-border/60 rounded-2xl p-2.5 shadow-sm transform hover:scale-[1.02] transition-transform duration-300">
                          <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xs animate-pulse">{cmsText("pages/HomePage.tsx", "d812eb1904332b", "\uD83C\uDFAE")}</div>
                          <div>
                            <div className="text-[11px] font-bold text-foreground">{cmsText("pages/HomePage.tsx", "b2767b521f78cd", "Gra: Gdzie jest obrazek? (Memo)")}</div>
                            <div className="text-[9px] text-primary font-semibold">{cmsText("pages/HomePage.tsx", "87f12f9126dd01", "Aktualna gra \u2022 W toku")}</div>
                          </div>
                        </div>

                        <div className="relative flex items-center gap-3 bg-background border border-border/60 rounded-2xl p-2.5 shadow-sm opacity-60">
                          <div className="size-8 rounded-xl bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-gray-400 font-bold text-xs">{cmsText("pages/HomePage.tsx", "f713208b56b3dc", "\uD83D\uDD12")}</div>
                          <div>
                            <div className="text-[11px] font-bold text-muted-foreground">{cmsText("pages/HomePage.tsx", "74f0226b2262c5", "Gra: Ile razy?")}</div>
                            <div className="text-[9px] text-muted-foreground">{cmsText("pages/HomePage.tsx", "a46659239d20d0", "Zablokowane")}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

            </motion.div>
          </div>
        </section>




        {/* SECTION - Screenshots Gallery */}
        <section className="py-20 bg-background overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Gamepad2 className="w-4 h-4"/>
                <span>{cmsText("pages/HomePage.tsx", "8b91774155d762", "Wygl\u0105d sesji treningowej")}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{cmsText("pages/HomePage.tsx", "82a92805bfe9f4", "Jak wygl\u0105da interaktywny trening s\u0142uchowy?")}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{cmsText("pages/HomePage.tsx", "c4e97d5c59561e", "Atrakcyjne gry, kt\u00F3re dziecko chce wykonywa\u0107 \u2014 trening s\u0142uchowy w formie zabawy.")}</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
            {
                src: "/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-1.webp",
                alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptakami na półkach",
                badge: "Adaptacja w czasie rzeczywistym",
                badgeColor: "bg-primary text-white",
                caption: "Program automatycznie dopasowuje poziom trudności do możliwości dziecka",
            },
            {
                src: "/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-2.webp",
                alt: "GoBrain interaktywny trening słuchowy — zadanie z domkami i chłopcem",
                badge: "Trening przez zabawę",
                badgeColor: "bg-accent text-white",
                caption: "Atrakcyjna grafika i nagrody motywują dziecko do systematycznego ćwiczenia",
            },
            {
                src: "/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-3.png",
                alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z krową i owcą",
                badge: "Pamięć i koncentracja",
                badgeColor: "bg-green-600 text-white",
                caption: "Ćwiczenia rozwijają uwagę słuchową, pamięć i przetwarzanie bodźców",
            },
            {
                src: "/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-4.webp",
                alt: "GoBrain interaktywny trening słuchowy — zadanie z kulami na półkach w cyrku",
                badge: "Dyskryminacja dźwięków",
                badgeColor: "bg-blue-600 text-white",
                caption: "Zadania z lokalizacją dźwięku uczą precyzyjnego rozróżniania bodźców słuchowych",
            },
            {
                src: "/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-5.webp",
                alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptaszkiem przy zamkach",
                badge: "Uwaga kierunkowa",
                badgeColor: "bg-orange-500 text-white",
                caption: "Dziecko uczy się skupiać uwagę słuchową w wybranym kierunku — kluczowa umiejętność szkolna",
            },
            {
                src: "/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-6.png",
                alt: "GoBrain interaktywny trening słuchowy — wyniki Hall of Fame po treningu",
                badge: "Śledzenie postępów",
                badgeColor: "bg-purple-600 text-white",
                caption: "Hall of Fame i statystyki motywują dziecko i pokazują realne postępy treningowe",
            },
        ].map((item, i) => (<motion.div key={i} variants={fadeInUp} className="group relative flex flex-col">
                  <div className="relative rounded-2xl overflow-hidden shadow-lg border border-border group-hover:shadow-xl transition-shadow">
                    <img src={item.src} alt={item.alt} className="w-full object-cover" loading="lazy"/>
                    <div className="absolute top-3 left-3">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full shadow ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground text-center leading-relaxed px-2">
                    {item.caption}
                  </p>
                </motion.div>))}
            </motion.div>
          </div>
        </section>

        {/* SECTION 5 - Effects */}
        <section className="py-24 bg-card border-y border-border overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                <Trophy className="w-4 h-4"/>
                <span>{cmsText("pages/HomePage.tsx", "90d759881779f1", "Efekty terapii")}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{cmsText("pages/HomePage.tsx", "e4018f75cce686", "Co zyskuje Twoje dziecko?")}</h2>
              <p className="text-xl text-muted-foreground">{cmsText("pages/HomePage.tsx", "cfc26a8eaa4fd6", "Potwierdzone naukowo rezultaty regularnych trening\u00F3w")}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Effects cards */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
            { icon: Ear, emoji: "👂", text: "Poprawa przetwarzania słuchowego", color: "bg-blue-50 border-blue-200", iconColor: "text-blue-600", iconBg: "bg-blue-100" },
            { icon: GraduationCap, emoji: "📚", text: "Lepsze wyniki w nauce i szkole", color: "bg-green-50 border-green-200", iconColor: "text-green-600", iconBg: "bg-green-100" },
            { icon: Activity, emoji: "🗣️", text: "Lepsza wymowa i komunikacja", color: "bg-purple-50 border-purple-200", iconColor: "text-purple-600", iconBg: "bg-purple-100" },
            { icon: Brain, emoji: "🧠", text: "Więcej uwagi, koncentracji i pamięci", color: "bg-orange-50 border-orange-200", iconColor: "text-orange-600", iconBg: "bg-orange-100" },
            { icon: Headphones, emoji: "🎧", text: "Normalizacja wrażliwości na dźwięki", color: "bg-pink-50 border-pink-200", iconColor: "text-pink-600", iconBg: "bg-pink-100" },
            { icon: Smile, emoji: "😊", text: "Wzrost pewności siebie dziecka", color: "bg-yellow-50 border-yellow-200", iconColor: "text-yellow-600", iconBg: "bg-yellow-100" },
        ].map((effect, i) => (<motion.div key={i} variants={fadeInUp} whileHover={{ scale: 1.02, y: -2 }} className={`rounded-2xl p-5 border ${effect.color} flex items-start gap-4 transition-all`}>
                    <div className={`w-12 h-12 ${effect.iconBg} rounded-xl flex items-center justify-center shrink-0 text-2xl`}>
                      {effect.emoji}
                    </div>
                    <p className="font-semibold text-foreground text-sm leading-snug mt-1">{effect.text}</p>
                  </motion.div>))}
              </motion.div>

              {/* Classroom photo */}
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img src={childrenClassroomImg} srcSet={"/wp-content/themes/gobrain-faithful/dist/img/children-classroom-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/children-classroom-1280w.webp 1280w".split("/wp-content/themes/gobrain-faithful/dist/").join(import.meta.env.BASE_URL)} sizes="(max-width: 1024px) 100vw, 50vw" alt="Dzieci uczą się z interaktywnym treningiem słuchowym GoBrain w klasie" className="w-full object-cover" loading="lazy" decoding="async"/>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-5 -left-5 bg-background rounded-2xl border border-border shadow-xl p-4 flex items-center gap-3">
                  <span className="text-3xl">{cmsText("pages/HomePage.tsx", "6f80d72ab33a5c", "\uD83C\uDFC6")}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">{cmsText("pages/HomePage.tsx", "f97379edaeaf70", "Ocena szk\u00F3\u0142")}</p>
                    <p className="font-bold text-foreground">{cmsText("pages/HomePage.tsx", "1220b6325bb73d", "100% poleca!")}</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 5b - Charts & Data */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <TrendingUp className="w-4 h-4"/>
                <span>{cmsText("pages/HomePage.tsx", "b0fd49db8a8838", "Wyniki w liczbach")}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{cmsText("pages/HomePage.tsx", "6baaa10ca6c2a4", "Mierzalne efekty treningu ITS GoBrain")}</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{cmsText("pages/HomePage.tsx", "7c3251e6271201", "Dane zebrane od ponad 5000 dzieci. \u015Arednie wyniki po 8 tygodniach regularnego treningu.")}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

              {/* ── Animated progress bars ── */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-7">
                <motion.h3 variants={fadeInUp} className="text-xl font-bold text-foreground flex items-center gap-2 mb-2">
                  <BarChart2 className="w-5 h-5 text-primary"/>{cmsText("pages/HomePage.tsx", "8d3bdb7962dad3", "Poprawa wynik\u00F3w \u2014 przed i po terapii")}</motion.h3>
                <ProgressBar label="Pamięć słuchowa" before={41} after={78} color="text-blue-600" bgColor="bg-blue-500" delay={0}/>
                <ProgressBar label="Koncentracja uwagi" before={36} after={75} color="text-green-600" bgColor="bg-green-500" delay={0.12}/>
                <ProgressBar label="Rozumienie poleceń" before={44} after={80} color="text-purple-600" bgColor="bg-purple-500" delay={0.24}/>
                <ProgressBar label="Czytanie i pisanie" before={38} after={72} color="text-orange-500" bgColor="bg-orange-400" delay={0.36}/>
                <ProgressBar label="Pewność siebie dziecka" before={33} after={70} color="text-pink-600" bgColor="bg-pink-500" delay={0.48}/>

                <motion.div variants={fadeInUp} className="flex gap-6 pt-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded bg-muted-foreground/25"/>
                    <span className="text-muted-foreground">{cmsText("pages/HomePage.tsx", "7b7545e8f75b35", "Wynik przed treningiem")}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded bg-primary"/>
                    <span className="text-muted-foreground">{cmsText("pages/HomePage.tsx", "5b857c15efb335", "Wynik po 8 tygodniach")}</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* ── Right: rings + timeline ── */}
              <div className="space-y-12">

                {/* Ring charts */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                  <motion.h3 variants={fadeInUp} className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
                    <Target className="w-5 h-5 text-accent"/>{cmsText("pages/HomePage.tsx", "4a16455ec580c0", "Kluczowe wska\u017Aniki skuteczno\u015Bci")}</motion.h3>
                  <motion.div variants={staggerContainer} className="grid grid-cols-3 gap-4">
                    <motion.div variants={fadeInUp}>
                      <RingChart percent={98} color="#0066cc" label="Zadowolonych rodziców" sublabel="po zakończeniu treningu"/>
                    </motion.div>
                    <motion.div variants={fadeInUp}>
                      <RingChart percent={87} color="#00aa55" label="Poprawy koncentracji" sublabel="widocznych u dzieci"/>
                    </motion.div>
                    <motion.div variants={fadeInUp}>
                      <RingChart percent={94} color="#9333ea" label="Polecałoby dalej" sublabel="znajomym i terapeutom"/>
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Timeline */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                  <motion.h3 variants={fadeInUp} className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-500"/>{cmsText("pages/HomePage.tsx", "6098025bb8cfcc", "Kiedy wida\u0107 efekty?")}</motion.h3>
                  <div className="relative pl-7">
                    <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-border"/>
                    {[
            {
                week: "2–4 tyg.",
                title: "Pierwsze zmiany",
                desc: "Dziecko chętniej słucha, lepiej reaguje, poprawia się uwaga słuchowa.",
                dot: "bg-blue-500",
                badge: "bg-blue-500",
            },
            {
                week: "4–8 tyg.",
                title: "Wyraźny postęp",
                desc: "Lepsze rozumienie poleceń, poprawa wymowy, mniejsza wrażliwość na dźwięki.",
                dot: "bg-green-500",
                badge: "bg-green-500",
            },
            {
                week: "8–12 tyg.",
                title: "Trwałe efekty",
                desc: "Znaczna poprawa wyników szkolnych, lepsza koncentracja i pamięć długotrwała.",
                dot: "bg-purple-500",
                badge: "bg-purple-500",
            },
        ].map((item, i) => (<motion.div key={i} variants={fadeInUp} whileHover={{ x: 4 }} className="relative mb-5 last:mb-0">
                        <div className={`absolute -left-5 top-3 w-4 h-4 rounded-full ${item.dot} border-2 border-background shadow-md`}/>
                        <div className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-all">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-black px-2 py-0.5 rounded-full text-white ${item.badge}`}>{item.week}</span>
                            <span className="font-bold text-foreground text-sm">{item.title}</span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                      </motion.div>))}
                  </div>
                </motion.div>

              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 - Reviews Carousel */}
        <ReviewsCarousel />

        {/* SECTION 7 - Founder — skrócona wersja: podstawowe informacje i cytat */}
        <section className="py-20 bg-background overflow-hidden">
          <div className="container mx-auto px-4 max-w-5xl">

            {/* Header */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <GraduationCap className="w-4 h-4"/>
                <span>{cmsText("pages/HomePage.tsx", "238f180065e3ba", "Tw\u00F3rczyni metody")}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{cmsText("pages/HomePage.tsx", "b40aadd6fe143f", "Aneta Pakie\u0142a")}</h2>
              <p className="text-lg text-muted-foreground">{cmsText("pages/HomePage.tsx", "db395c2815116f", "Neurologopeda, surdologopeda, tw\u00F3rczyni metody GoBrain")}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

              {/* Lewa kolumna: Zdjęcie + podstawowe informacje */}
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-5 flex flex-col items-center text-center gap-5">
                <div className="relative">
                  <div className="w-52 h-52 rounded-full overflow-hidden shadow-xl border-4 border-primary/15">
                    <img src={anetaPakielaImg} alt="Aneta Pakieła – twórczyni metody GoBrain" className="w-full h-full object-cover" style={{ objectPosition: "50% 15%", transform: "scale(1.25)", transformOrigin: "50% 15%" }} loading="lazy" decoding="async"/>
                  </div>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-3 -right-2 bg-primary text-primary-foreground rounded-2xl px-3.5 py-1.5 shadow-lg">
                    <p className="text-[10px] font-medium opacity-85">{cmsText("pages/HomePage.tsx", "5df4541c60c6d2", "Do\u015Bwiadczenie")}</p>
                    <p className="font-black text-base">{cmsText("pages/HomePage.tsx", "7984ea9cdf1d28", "20+ lat")}</p>
                  </motion.div>
                </div>

                {/* Tytuły zawodowe */}
                <div className="flex flex-wrap justify-center gap-1.5 max-w-sm">
                  {[
            "Neurologopeda",
            "Surdologopeda",
            "Pedagog specjalny",
            "Twórczyni metody GoBrain",
        ].map((t, i) => (<span key={i} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
                      {t}
                    </span>))}
                </div>

                {/* Podstawowe fakty */}
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>{cmsText("pages/HomePage.tsx", "105652d1178685", "\u2022 Ponad 20 lat praktyki klinicznej i terapeutycznej")}</p>
                  <p>{cmsText("pages/HomePage.tsx", "19521cc6e608d0", "\u2022 Przeszkoli\u0142a ponad 500 terapeut\u00F3w w ca\u0142ej Polsce")}</p>
                  <p>{cmsText("pages/HomePage.tsx", "7e3d61f424c3be", "\u2022 Badania doktoranckie na Warszawskim Uniwersytecie Medycznym")}</p>
                </div>

                {/* Link do szkoleń */}
                <Link to="/szkolenia-i-webinary" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors border border-primary/20 hover:border-primary/40 px-4 py-2 rounded-full bg-primary/5 hover:bg-primary/10 mt-1">
                  <GraduationCap className="w-4 h-4"/>
                  <span>{cmsText("pages/HomePage.tsx", "12fb2724096b7a", "Pe\u0142ny profil i szkolenia")}</span>
                  <ChevronRight className="w-4 h-4"/>
                </Link>
              </motion.div>

              {/* Prawa kolumna: Cytat */}
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-7">
                <div className="bg-card border border-border shadow-lg rounded-3xl p-8 relative">
                  <Quote className="w-10 h-10 text-primary/25 mb-4"/>
                  <blockquote className="text-base text-foreground leading-relaxed font-medium mb-6 space-y-3">
                    <p>{cmsText("pages/HomePage.tsx", "99e50b42878076", "\u201EGoBrain to efekt ponad 20 lat praktyki klinicznej \u2014 metoda \u0142\u0105cz\u0105ca wiedz\u0119 neurologopedyczn\u0105 z nowoczesnymi technologiami. To nie tylko trening s\u0142uchowy, lecz kompleksowe narz\u0119dzie wspieraj\u0105ce prac\u0119 terapeuty i rozw\u00F3j dziecka w domu, szkole i gabinecie.\u201D")}</p>
                    <p className="text-muted-foreground text-sm font-normal">{cmsText("pages/HomePage.tsx", "61887564a60ba0", "\u201EDedykowany dzieciom od pi\u0105tego roku \u017Cycia z deficytami uwagi s\u0142uchowej, trudno\u015Bciami w czytaniu i pisaniu, problemami z wymow\u0105 oraz zaburzeniami przetwarzania s\u0142uchowego (CAPD). Trening GoBrain stymuluje lew\u0105 p\u00F3\u0142kul\u0119, organizuje sekwencyjnie informacje i przyspiesza efekty terapeutyczne.\u201D")}</p>
                  </blockquote>
                  <div className="border-t border-border pt-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">{cmsText("pages/HomePage.tsx", "ad12350ce6bf19", "Aneta Pakie\u0142a")}</p>
                      <p className="text-xs text-muted-foreground">{cmsText("pages/HomePage.tsx", "e58cfc1cd31d07", "Neurologopeda, surdologopeda, tw\u00F3rczyni metody GoBrain")}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* SECTION 7b - Prof. Gałkowski video */}
        <section className="py-20 bg-background border-t border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                <GraduationCap className="w-4 h-4"/>{cmsText("pages/HomePage.tsx", "7617382d46de32", "Rekomendacja naukowa")}</div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left — video */}
              <motion.div variants={fadeInUp} className="rounded-3xl overflow-hidden shadow-2xl border border-border bg-black">
                <video controls preload="metadata" className="w-full aspect-video">
                  <source src="https://gobraintech.pl/current/www/ProfGalkowski01.mp4#t=3" type="video/mp4"/>
                  {'Twoja przeglądarka nie obsługuje odtwarzania wideo.'}
                </video>
              </motion.div>

              {/* Right — quote */}
              <motion.div variants={fadeInUp} className="flex flex-col justify-center">
                <svg className="w-12 h-12 text-primary/20 mb-4" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M10 8C5.6 8 2 11.6 2 16s3.6 8 8 8c1.8 0 3.4-.6 4.7-1.6C13.6 24.9 12 28 8 28v4c8 0 12-5.4 12-12V8H10zm20 0h-12v12c0 6.6-4 12-12 12v-4c4 0 5.6-3.1 6.7-5.6C11.4 23.4 10 21.8 10 20c0-4.4 3.6-8 8-8h2V8h10z"/>
                </svg>
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed font-medium italic mb-6">
                  {'"Chciałbym powiedzieć jako przewodniczący Polskiego Komitetu Audiofonologii, że program Zabawy z dźwiękami to jest pomysł wspaniały dostosowany do potrzeb rozwojowych dzieci mających dość często duże kłopoty z przetwarzaniem bodźców słuchowych. Program GoBrain z czystym sumieniem mogę polecić i zachęcić do stosowania zarówno w domu jak i ośrodkach logopedycznych — program ten ćwiczy uwagę i pamięć słuchową. GoBrain przyczynia się do postępów szkolnych dzieci, zwłaszcza jeśli chodzi o czytanie i pisanie."'}
                </blockquote>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-bold text-foreground text-lg">{cmsText("pages/HomePage.tsx", "f725762b7d29fb", "Prof. dr hab. Tadeusz Ga\u0142kowski (1936-2020)")}</p>
                  <p className="text-sm text-muted-foreground mt-1">{cmsText("pages/HomePage.tsx", "49b9776469a586", "Psycholog, naukowiec, patron merytoryczny GoBrain")}</p>
                  <p className="text-sm text-muted-foreground">{cmsText("pages/HomePage.tsx", "8769565791ee6d", "Wieloletni przewodnicz\u0105cy Polskiego Komitetu Audiofonologii")}</p>
                  <p className="text-sm text-muted-foreground">{cmsText("pages/HomePage.tsx", "cec7a5b3fe3449", "Za\u0142o\u017Cyciel i prezes Zarz\u0105du G\u0142\u00F3wnego Krajowego Towarzystwa Autyzmu")}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* VIDEO SECTION - FILM Z HERO (DRUGIE WYSTĄPIENIE NA STRONIE) */}
        <section className="py-20 bg-background border-t border-border">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="text-center mb-10">
              <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">{cmsText("pages/HomePage.tsx", "a3ad7189e297e5", "Film")}</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">{cmsText("pages/HomePage.tsx", "5d893edf68da31", "Zobacz jak dzia\u0142a GoBrain")}</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">{cmsText("pages/HomePage.tsx", "de7d43eb85fa2e", "Poznaj mo\u017Cliwo\u015Bci interaktywnego treningu s\u0142uchowego w praktyce.")}</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 32, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }} className="mx-auto max-w-4xl rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-border bg-black aspect-video flex items-center justify-center">
              <video src={heroGobrainVideo} controls autoPlay loop muted playsInline preload="metadata" className="w-full h-full object-contain bg-black"/>
            </motion.div>
          </div>
        </section>


        {/* SECTION 10 - Therapist Map */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">{cmsText("pages/HomePage.tsx", "7c97141ab4c0d9", "Rozwijamy potencja\u0142 dzieci w ca\u0142ej Polsce")}</h2>
              <p className="text-lg text-muted-foreground">{cmsText("pages/HomePage.tsx", "ce88198ae8a871", "Nasza sie\u0107 Provider\u00F3w GoBrain obejmuje specjalist\u00F3w w ca\u0142ej Polsce.")}</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="rounded-2xl overflow-hidden border border-border shadow-lg mb-8" style={{ height: 400 }}>
              <iframe title="Mapa terapeutów GoBrain" src="https://www.google.com/maps/d/embed?mid=1vzg81TvhC_-i_qYRo5o-VZ05K6dSfcy-" width="100%" height="400" style={{ border: 0, display: "block" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
            </motion.div>
            <div className="text-center">
              <Button variant="outline" size="lg" asChild data-testid="locations-btn">
                <Link to="/strefa-terapeuty#mapa-terapeutow">{cmsText("pages/HomePage.tsx", "c4e9411f2fd00e", "Sprawd\u017A list\u0119 terapeut\u00F3w")}</Link>
              </Button>
            </div>
          </div>
        </section>


      </div>
    </div>);
}
