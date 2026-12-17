import { withBase } from "@/lib/asset";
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
import heroPoster2 from "@/assets/hero-video-poster-2.jpg";
import videoCover from "@/assets/video-cover-game.webp";
import { VideoCard, CountUp, Expandable, Reveal, Tilt, EASE, fadeUp, stagger } from "@/components/site/motion";
import AdaptationDiagram from "@/components/site/AdaptationDiagram";
import Intro3D from "@/components/site/Intro3D";
import szkoleniaHeaderImg from "@/assets/aneta-pakiela.jpg";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { CheckCircle2, Brain, School, Stethoscope, GraduationCap, Home, Sparkles, Activity, Ear, Quote, ChevronRight, Music, Star, Zap, Heart, Target, BookOpen, Headphones, Smile, Trophy, Users, Shield, BarChart2, TrendingUp, Mic, Award, Volume2, VolumeX, Gamepad2, Play, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
import { Wave, Squiggle, Underline, Arch, CREAM, SAND, NAVY } from "@/components/site/mix";
import { gb } from "@/components/site/brand";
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
        <span className="font-semibold text-foreground">{gb(label)}</span>
        <span className={`font-black ${color}`}>{gb(cmsText("pages/HomePage.tsx", "205c011ec3d5cf", "+"))}{gb(after - before)}{gb(cmsText("pages/HomePage.tsx", "0b0f58e8a20b61", "pkt"))}</span>
      </div>
      <div className="relative h-6 bg-muted rounded-full overflow-hidden">
        <div className="absolute h-full bg-muted-foreground/20 rounded-full" style={{ width: `${before}%` }}/>
        <motion.div className={`absolute h-full rounded-full ${bgColor}`} initial={{ width: 0 }} animate={inView ? { width: `${after}%` } : { width: 0 }} transition={{ duration: 1.3, ease: "easeOut", delay }}/>
        <div className="absolute inset-0 flex items-center px-3">
          <motion.span className="text-xs font-black text-white drop-shadow ml-auto" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: delay + 0.9 }}>
            {gb(after)}{gb(cmsText("pages/HomePage.tsx", "d90c13c5575819", "%"))}</motion.span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{gb(cmsText("pages/HomePage.tsx", "5b1b0d7ada82ed", "Przed: "))}{gb(before)}{gb(cmsText("pages/HomePage.tsx", "7e848b42aaedb4", "%"))}</span>
        <span className={color}>{gb(cmsText("pages/HomePage.tsx", "57c4f191eb8112", "Po 8 tygodniach: "))}{gb(after)}{gb(cmsText("pages/HomePage.tsx", "374e6718454804", "%"))}</span>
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
            {gb(percent)}{gb(cmsText("pages/HomePage.tsx", "1191763a367edb", "%"))}</motion.span>
        </div>
      </div>
      <p className="font-bold text-foreground text-sm text-center leading-tight">{gb(label)}</p>
      <p className="text-xs text-muted-foreground text-center">{gb(sublabel)}</p>
    </div>);
}
export default function HomePage() {
    const [pricingTab, setPricingTab] = useState<"all" | "home" | "school" | "therapist">("all");
    const fadeInUp: Variants = fadeUp;
    const staggerContainer: Variants = stagger;
    return (<div className="mix min-h-screen flex flex-col font-sans">
      <Intro3D />
      <SEO title="ITS GoBrain – Trening słuchowy dla dzieci" description="GoBrain to innowacyjny trening słuchowy dla dzieci od 5 lat. Poprawia koncentrację, pamięć słuchową i mowę. Efekty widoczne po 4–8 tygodniach. Wypróbuj!" canonical="/"/>
      <div className="pt-16">
        {/* HERO – mix: kremowe tło, szeryfowy tytuł, odręczny akcent, zdjęcie w łuku + film */}
        <section className="relative overflow-hidden" style={{ background: CREAM }}>
          <div className="relative z-10 container mx-auto px-4 max-w-7xl pt-10 md:pt-16 pb-16 md:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="lg:col-span-6 order-1">
                <motion.p variants={fadeInUp} className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#0a1a3a]/60">{gb(cmsText("pages/HomePage.tsx", "3e8904e0e5b40b", "ITS GoBrain"))}</motion.p>

                <motion.h1 variants={fadeInUp} className="mix-display text-[2.9rem] sm:text-6xl lg:text-[4.6rem] text-[#0a1a3a] mb-3">{gb(cmsText("pages/HomePage.tsx", "80c6488f51c741", "Poprawa koncentracji i pamięci słuchowej"))}</motion.h1>

                <motion.div variants={fadeInUp} className="relative mb-7 max-w-xl">
                  <p className="mix-hand text-[1.85rem] sm:text-4xl leading-tight text-[#0066cc]">{gb(cmsText("pages/HomePage.tsx", "9ace0036442711", "Interaktywny Trening GoBrain dla dzieci (od 5 roku życia)"))}</p>
                  <Squiggle className="mt-1 h-5 w-56" color="#f97316" width={300} height={20} d="M3 12 C 70 2, 150 20, 297 8" strokeWidth={3} delay={0.8}/>
                </motion.div>

                <motion.div variants={fadeInUp} className="lg:hidden mb-8">
                  <VideoCard src={heroGobrainVideo} poster={videoCover} className="!rounded-[2rem] ring-8 ring-white shadow-xl" label={cmsText("pages/HomePage.tsx", "5d893edf68da31", "Zobacz jak dzia\u0142a GoBrain")} duration="2 min"/>
                </motion.div>

                <motion.p variants={fadeInUp} className="text-lg md:text-xl text-[#0a1a3a] mb-3 leading-relaxed max-w-xl">{gb(cmsText("pages/HomePage.tsx", "e2fcbf03124a5b", "Zauważasz, że Twoje dziecko \"słyszy, ale nie słucha\"? Ma problemy z czytaniem, pisaniem lub rozumieniem poleceń?"))}</motion.p>

                <motion.p variants={fadeInUp} className="text-base md:text-lg text-[#0a1a3a]/65 mb-9 leading-relaxed max-w-xl">{gb(cmsText("pages/HomePage.tsx", "224c0fb177fe67", "GoBrain to innowacyjne narzędzie stworzone, by wspierać terapię uwagi i koncentracji słuchowej najmłodszych poprzez angażującą zabawę."))}</motion.p>

                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="group text-base h-14 px-8 rounded-full bg-orange-500 text-white hover:bg-orange-600 shadow-[0_14px_30px_-12px_rgba(249,115,22,0.7)] transition-transform hover:-translate-y-0.5" asChild data-testid="hero-buy-btn">
                    <Link to="/sklep">{gb(cmsText("pages/HomePage.tsx", "6424168d76efc3", "Przejdź do sklepu"))}<ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1"/></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="text-base h-14 px-8 rounded-full border-2 border-[#0a1a3a] text-[#0a1a3a] bg-[#FBF7EF] hover:bg-[#0a1a3a] hover:text-white" asChild data-testid="hero-learn-btn">
                    <Link to="/its">{gb(cmsText("pages/HomePage.tsx", "b5e7fbea44c9c4", "Dowiedz się więcej"))}</Link>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Kolaż: dziecko w łuku + film nachodzący na zdjęcie */}
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }} className="hidden lg:block lg:col-span-6 order-2">
                <div className="relative h-[600px]">
                  <div aria-hidden="true" className="absolute right-6 top-10 h-[520px] w-[400px] rounded-t-[999px] rounded-b-[2rem] bg-[#F3E3C6]"/>
                  <Arch src={heroChildImg} alt="" className="absolute right-0 top-0 h-[520px] w-[400px] shadow-[0_30px_60px_-30px_rgba(10,26,58,0.45)]" imgClassName="" style={{ objectPosition: "72% top" }}/>
                  <Squiggle className="absolute -right-4 top-6 h-24 w-40 rotate-12" color="#0066cc" width={160} height={90} d="M6 70 C 30 10, 70 10, 80 45 S 130 90, 154 20" delay={1}/>
                  <Squiggle className="absolute left-8 top-16 h-16 w-28 -rotate-6" color="#f97316" width={120} height={60} d="M4 40 C 20 8, 40 8, 52 30 S 90 56, 116 14" delay={1.3}/>
                  <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.55 }} className="absolute bottom-0 left-0 w-[78%]">
                    <VideoCard src={heroGobrainVideo} poster={videoCover} className="!rounded-[2rem] ring-8 ring-[#FBF7EF] shadow-[0_30px_60px_-25px_rgba(10,26,58,0.55)]" label={cmsText("pages/HomePage.tsx", "5d893edf68da31", "Zobacz jak działa GoBrain")} duration="2 min"/>
                  </motion.div>
                  
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pas liczb – granatowa wstęga z falami (jak w Mightier) */}
        <Wave from={CREAM} to={NAVY}/>
        <section className="relative bg-[#0a1a3a] mix-dark text-white">
          <div className="container mx-auto px-4 max-w-6xl py-10 md:py-14">
            <motion.dl initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-y-8 text-center">
              {gb([
            { target: 5000, suffix: "+", label: "Dzieci skorzystało" },
            { target: 98, suffix: "%", label: "Zadowolonych rodziców" },
            { target: 750, suffix: "+", label: "Zdań treningowych" },
            { target: 4, suffix: "", label: "Poziomy trudności" },
        ].map((stat, i) => (<motion.div key={i} variants={fadeInUp} className="flex flex-col items-center gap-1 px-3">
                  <dd className="order-1 mix-display text-5xl md:text-6xl text-orange-300">
                    <CountUp to={stat.target} suffix={stat.suffix}/>
                  </dd>
                  <dt className="order-2 text-white/70 text-sm font-medium">{gb(stat.label)}</dt>
                </motion.div>)))}
            </motion.dl>
          </div>
        </section>
        <Wave from={NAVY} to={CREAM} flip/>

        {/* SECTION - For whom? */}
        <section className="py-20 md:py-28 bg-[#FBF7EF]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              {/* Lewa strona */}
              <div>
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-8">
                  <div className="eyebrow">
                    <Users className="w-4 h-4"/>
                    <span>{gb(cmsText("pages/HomePage.tsx", "80f0c6f551977e", "Dla kogo?"))}</span>
                  </div>
                  <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/HomePage.tsx", "af8b21e36de64d", "Dla kogo jest program ITS GoBrain?"))}</h2>
                  <p className="mix-hand text-3xl text-[#0066cc]">{gb(cmsText("pages/HomePage.tsx", "4e995d802e3cea", "Program dla dzieci od pi\u0105tego roku \u017Cycia"))}</p>
                </motion.div>

                <ProblemCyclerComponent />
              </div>

              {/* Prawa strona — zdjęcie */}
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative h-full min-h-[350px]">
                <div className="rounded-t-[999px] rounded-b-[2rem] overflow-hidden h-full min-h-[460px] max-w-md mx-auto shadow-[0_30px_60px_-30px_rgba(10,26,58,0.45)]">
                  <img src={therapistChildImg} srcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/therapist-child-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/therapist-child-1280w.webp 1280w"))} sizes="(max-width: 1024px) 100vw, 50vw" alt="Terapeutka logopedka pracuje z dzieckiem z interaktywnym treningiem słuchowym GoBrain" className="w-full h-full object-cover" loading="lazy" decoding="async"/>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 left-4 md:-left-6 bg-white/90 backdrop-blur-xl rounded-2xl ring-1 ring-[#e9dfcc] shadow-xl p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <Target className="w-6 h-6 text-green-600"/>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "cccd51e88af258", "Skuteczno\u015B\u0107"))}</p>
                    <p className="font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "03d5c4ba00dc59", "Potwierdzona klinicznie"))}</p>
                  </div>
                </motion.div>
              </motion.div>

            </div>
          </div>
        </section>




        <Wave from={CREAM} to={SAND}/>
        {/* SECTION 8 - Pricing (Merged with Products) */}
        <section className="py-20 md:py-28 bg-[#F3ECDF]">
          <div className="container mx-auto px-4 max-w-6xl">
            {/* Header banner with girl image */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="relative overflow-hidden rounded-[32px] bg-white ring-1 ring-[#e9dfcc] shadow-lg mb-14 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[320px]">
              {/* Left side: Image of the girl */}
              <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-auto">
                <img src={childTabletImg} srcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/child-tablet-fun-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/child-tablet-fun-1280w.webp 1280w"))} sizes="(max-width: 1024px) 100vw, 35vw" alt="Dziecko ćwiczy interaktywny trening słuchowy ITS GoBrain na tablecie" className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async"/>
              </div>
              
              {/* Right side: Text details */}
              <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-center">
                <div className="eyebrow">
                  <Brain className="w-3.5 h-3.5"/>
                  <span>{gb(cmsText("pages/HomePage.tsx", "d7745ec3faf182", "Rozwi\u0105zania i cennik"))}</span>
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground mb-4 tracking-tight">{gb(cmsText("pages/HomePage.tsx", "4b5ef677164480", "Wybierz odpowiednie rozwi\u0105zanie GoBrain"))}</h2>
                <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed max-w-xl">{gb(cmsText("pages/HomePage.tsx", "e55e26a867c489", "Programy treningowe, narz\u0119dzia diagnostyczne oraz szkolenia dopasowane do Twoich potrzeb \u2014 dla domu, szko\u0142y i gabinetu terapeutycznego."))}</p>
              </div>
            </motion.div>

            {/* Category Filter Tabs */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {gb([
            { id: "all", label: "Wszystkie kategorie", count: 5, icon: Sparkles },
            { id: "home", label: "Do zastosowania w domu", count: 1, icon: Home },
            { id: "school", label: "Dla Szkół, Przedszkoli, Poradni, Gabinetów", count: 1, icon: School },
            { id: "therapist", label: "Dla Terapeuty, Psychologa, Logopedy", count: 3, icon: Stethoscope },
        ].map((tab) => {
            const Icon = tab.icon;
            const isActive = pricingTab === tab.id;
            return (<button key={tab.id} type="button" aria-pressed={isActive} onClick={() => setPricingTab(tab.id as any)} className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-colors duration-200 ${isActive
                    ? "text-primary-foreground"
                    : "text-slate-600 hover:text-slate-900 bg-white ring-1 ring-[#e9dfcc] hover:ring-primary/40"}`}>
                    {gb(isActive && <motion.span layoutId="pricing-pill" className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/25" transition={{ type: "spring", stiffness: 400, damping: 34 }}/>)}
                    <Icon className={`relative w-4 h-4 ${isActive ? "text-primary-foreground" : "text-primary"}`}/>
                    <span className="relative">{gb(tab.label)}</span>
                    <span className={`relative text-[10px] px-2 py-0.5 rounded-full font-bold ${isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
                      {gb(tab.count)}
                    </span>
                  </button>);
        }))}
            </motion.div>

            {/* CATEGORY 1 & 2: DO DOMU & DLA SZKÓŁ */}
            {gb((pricingTab === "all" || pricingTab === "home" || pricingTab === "school") && (<div className={`mb-14 ${pricingTab === "all"
                ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
                : "max-w-xl mx-auto"}`}>
                
                {/* Category 1: Do zastosowania w domu */}
                {gb((pricingTab === "all" || pricingTab === "home") && (<div className="flex flex-col">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-sm border border-primary/20">
                        <Home className="w-5 h-5"/>
                      </div>
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider mb-0.5">{gb(cmsText("pages/HomePage.tsx", "49f3db922f367e", "Do zastosowania w domu"))}</div>
                        <h3 className="text-lg font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "46352f1798ef24", "Dla dzieci i rodzic\u00F3w"))}</h3>
                      </div>
                    </div>

                    <motion.div variants={fadeInUp} className="group lift bg-white rounded-[28px] ring-2 ring-primary/80 shadow-xl shadow-primary/10 relative flex flex-col overflow-hidden h-full">
                      <div className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{gb(cmsText("pages/HomePage.tsx", "fac168a1468cad", "Najpopularniejszy"))}</div>
                      <div className="aspect-[16/10] w-full overflow-hidden relative">
                        <img src={productItsImg} alt="ITS GoBrain" className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" loading="lazy"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-lg font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "a2013263a634de", "ITS GoBrain"))}</h4>
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">{gb(cmsText("pages/HomePage.tsx", "1891475a01ccca", "Do domu"))}</span>
                        </div>
                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed min-h-[40px]">{gb(cmsText("pages/HomePage.tsx", "1b5baed3dec812", "Indywidualny trening dla dziecka, do domu \u2014 dla dzieci od pi\u0105tego roku \u017Cycia"))}</p>
                        <div className="flex gap-2 mb-4 flex-wrap">
                          <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">{gb(cmsPrice("its-etap1", "390 PLN"))}</span>
                        </div>
                        <ul className="space-y-2 mb-6 flex-1">
                          {gb(["Interaktywny trening słuchowy (1 z 2 etapów)", "Zabawy z dźwiękami", "PC (Windows) i Android"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5"/>
                              {gb(feat)}
                            </li>)))}
                        </ul>
                        <Button className="w-full h-12 rounded-full text-sm font-semibold mt-auto" asChild data-testid="pricing-main-btn">
                          <a href={AUTOMATER_PRODUCTS.itsEtap1} target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/HomePage.tsx", "7d6ad789f02675", "Kup kod aktywacyjny"))}</a>
                        </Button>
                      </div>
                    </motion.div>
                  </div>))}

                {/* Category 2: Dla Szkół, Przedszkoli, Poradni, Gabinetów */}
                {gb((pricingTab === "all" || pricingTab === "school") && (<div className="flex flex-col">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-700 shrink-0 shadow-sm border border-teal-200">
                        <School className="w-5 h-5"/>
                      </div>
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-0.5 border border-teal-200/60">{gb(cmsText("pages/HomePage.tsx", "554a0a8ced7988", "Dla Szk\u00F3\u0142, Przedszkoli, Poradni, Gabinet\u00F3w"))}</div>
                        <h3 className="text-lg font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "794be83164c61a", "Dla instytucji i plac\u00F3wek"))}</h3>
                      </div>
                    </div>

                    <motion.div variants={fadeInUp} className="group lift bg-white rounded-[28px] ring-1 ring-[#e9dfcc] shadow-md relative flex flex-col overflow-hidden h-full">
                      <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{gb(cmsText("pages/HomePage.tsx", "16a326927ec2a9", "Grupowe"))}</div>
                      <div className="aspect-[16/10] w-full overflow-hidden relative">
                        <img src={productSchoolImg} alt="ITS GoBrain Pre & School" className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" loading="lazy"/>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-lg font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "7cb46ef4d6f291", "ITS GoBrain Pre & School"))}</h4>
                          <span className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200/70 px-2.5 py-1 rounded-full">{gb(cmsText("pages/HomePage.tsx", "fdbb2f8d3697b5", "Plac\u00F3wki"))}</span>
                        </div>
                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed min-h-[40px]">{gb(cmsText("pages/HomePage.tsx", "ec1aab687463f7", "Dla terapeut\u00F3w, szk\u00F3\u0142, przedszkoli, poradni i instytucji"))}</p>
                        <div className="flex gap-2 mb-4">
                          <span className="text-xs bg-teal-50 text-teal-700 border border-teal-200/80 px-3 py-1 rounded-full font-bold">{gb(cmsPrice("its-school", "1499 PLN / rok"))}</span>
                        </div>
                        <ul className="space-y-2 mb-6 flex-1">
                          {gb(["Wieloużytkownikowy dostęp", "Panel terapeuty", "Monitoring postępu"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                              <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5"/>
                              {gb(feat)}
                            </li>)))}
                        </ul>
                        <Button variant="outline" className="w-full h-12 rounded-full text-sm font-semibold border-teal-500 text-teal-700 hover:bg-teal-50 hover:border-teal-600 mt-auto" asChild data-testid="pricing-school-btn">
                          <Link to="/its-preschool">{gb(cmsText("pages/HomePage.tsx", "75c14357d27607", "Zam\u00F3w licencj\u0119"))}</Link>
                        </Button>
                      </div>
                    </motion.div>
                  </div>))}

              </div>))}

            {/* CATEGORY 3: DLA TERAPEUTY, PSYCHOLOGA, LOGOPEDY */}
            {gb((pricingTab === "all" || pricingTab === "therapist") && (<div>
                <div className="mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0 shadow-sm border border-purple-200">
                    <Stethoscope className="w-5 h-5"/>
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold uppercase tracking-wider mb-0.5">{gb(cmsText("pages/HomePage.tsx", "7e32d9daa75997", "Dla Terapeuty, Psychologa, Logopedy"))}</div>
                    <h3 className="text-xl font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "b76a3c58bc9825", "Narz\u0119dzia diagnostyczne, gabinetowe i szkolenia"))}</h3>
                  </div>
                </div>

                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {/* Card 1: Platforma Terapeuty */}
                  <motion.div variants={fadeInUp} className="group lift bg-white rounded-[28px] ring-1 ring-[#e9dfcc] shadow-md relative flex flex-col overflow-hidden">
                    <div className="absolute top-3 left-3 z-10 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{gb(cmsText("pages/HomePage.tsx", "26f12dc1bc7730", "Narz\u0119dzia"))}</div>
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img src={productTerapeutaImg} alt="Platforma Terapeuty" className="w-full h-full object-cover object-[center_10%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" loading="lazy"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "fdc6b5dcec066d", "Platforma Terapeuty"))}</h4>
                        <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">{gb(cmsText("pages/HomePage.tsx", "64fa6253592b6d", "Gabinet"))}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed min-h-[40px]">{gb(cmsText("pages/HomePage.tsx", "2784969c452b6e", "Dla terapeut\u00F3w: logoped\u00F3w, pedagog\u00F3w, psycholog\u00F3w, itp."))}</p>
                      <div className="flex gap-2 mb-4">
                        <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full font-bold">{gb(cmsPrice("terapeuta", "799 z\u0142"))}</span>
                      </div>
                      <ul className="space-y-2 mb-6 flex-1">
                        {gb(["Platforma diagnostyczna", "Test 8 obszarów", "Kwestionariusze i ankiety"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5"/>
                            {gb(feat)}
                          </li>)))}
                      </ul>
                      <Button variant="outline" className="w-full h-11 rounded-full text-sm border-purple-400 text-purple-700 hover:bg-purple-50 mt-auto" asChild data-testid="pricing-therapist-btn">
                        <Link to="/strefa-terapeuty">{gb(cmsText("pages/HomePage.tsx", "2f6841580e468e", "Dowiedz si\u0119 wi\u0119cej"))}</Link>
                      </Button>
                    </div>
                  </motion.div>

                  {/* Card 2: Szkolenia */}
                  <motion.div variants={fadeInUp} className="group lift bg-white rounded-[28px] ring-1 ring-[#e9dfcc] shadow-md relative flex flex-col overflow-hidden">
                    <div className="absolute top-3 left-3 z-10 bg-teal-600 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{gb(cmsText("pages/HomePage.tsx", "03e273cc86a2d0", "Kursy"))}</div>
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img src={szkoleniaHeaderImg} alt="Szkolenia" className="w-full h-full object-cover object-[center_10%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" loading="lazy"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "c10b9915619926", "Szkolenia"))}</h4>
                        <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">{gb(cmsText("pages/HomePage.tsx", "63366bf992434f", "Edukacja"))}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed min-h-[40px]">{gb(cmsText("pages/HomePage.tsx", "ea290a8bf0f7ca", "Kursy i webinary dla terapeut\u00F3w, logoped\u00F3w i pedagog\u00F3w"))}</p>
                      <div className="flex gap-2 mb-4">
                        <span className="text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full font-bold">{gb(cmsText("pages/HomePage.tsx", "f71901682b2f3b", "Online"))}</span>
                      </div>
                      <ul className="space-y-2 mb-6 flex-1">
                        {gb(["Kursy dla specjalistów", "Webinary i nagrania", "Certyfikat GoBrain"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5"/>
                            {gb(feat)}
                          </li>)))}
                      </ul>
                      <Button variant="outline" className="w-full h-11 rounded-full text-sm border-teal-400 text-teal-700 hover:bg-teal-50 mt-auto" asChild data-testid="pricing-training-btn">
                        <Link to="/szkolenia-i-webinary">{gb(cmsText("pages/HomePage.tsx", "e8b6c4c093aea9", "Zobacz szkolenia"))}</Link>
                      </Button>
                    </div>
                  </motion.div>

                  {/* Card 3: Karta Mowy */}
                  <motion.div variants={fadeInUp} className="group lift bg-white rounded-[28px] ring-1 ring-[#e9dfcc] shadow-md relative flex flex-col overflow-hidden">
                    <div className="absolute top-3 left-3 z-10 bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full whitespace-nowrap shadow-md">{gb(cmsText("pages/HomePage.tsx", "b286a650f6e8d7", "Nowo\u015B\u0107"))}</div>
                    <div className="aspect-[16/10] w-full overflow-hidden relative">
                      <img src={therapistChildImg} alt="Karta Mowy" className="w-full h-full object-cover object-[center_15%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" loading="lazy"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"/>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-base font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "965cd808ae876e", "Karta Mowy"))}</h4>
                        <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{gb(cmsText("pages/HomePage.tsx", "699a91b37cff11", "Diagnostyka"))}</span>
                      </div>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed min-h-[40px]">{gb(cmsText("pages/HomePage.tsx", "610ccea0af698c", "Cyfrowe narz\u0119dzie diagnostyczne dla logoped\u00F3w i terapeut\u00F3w"))}</p>
                      <div className="flex gap-2 mb-4 flex-wrap">
                        <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-bold">{gb(cmsPrice("karty-mowy", "389 PLN"))}</span>
                      </div>
                      <ul className="space-y-2 mb-6 flex-1">
                        {gb(["Karta badania mowy", "Gry logopedyczne online", "Materiały PDF do druku"].map((feat, i) => (<li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5"/>
                            {gb(feat)}
                          </li>)))}
                      </ul>
                      <Button className="w-full h-11 rounded-full text-sm font-semibold bg-green-600 hover:bg-green-700 text-white mt-auto" asChild data-testid="pricing-karta-btn">
                        <Link to="/kartamowy">{gb(cmsText("pages/HomePage.tsx", "bc662d67d5c878", "Dowiedz si\u0119 wi\u0119cej"))}</Link>
                      </Button>
                    </div>
                  </motion.div>

                </motion.div>
              </div>))}

            {/* Link to other educational programs */}
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-12 flex justify-center">
              <Link to="/pegobrain" className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all ring-1 ring-primary/20 hover:ring-primary/40 px-6 py-3 rounded-full bg-white shadow-sm hover:shadow-md text-center" data-testid="link-programy-edukacyjne">
                <BookOpen className="w-4 h-4"/>{gb(cmsText("pages/HomePage.tsx", "73bc337927699d", "Zobacz te\u017C: Programy edukacyjne \u2014 gry logopedyczne i \u0107wiczenia dla dzieci"))}<ChevronRight className="w-4 h-4"/>
              </Link>
            </motion.div>
          </div>
        </section>

        <Wave from={SAND} to={CREAM} flip/>
        {/* CO NAS WYRÓZNIA */}
        <section className="py-20 md:py-28 bg-[#FBF7EF]">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 md:mb-20">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-5">
                <motion.p variants={fadeInUp} className="eyebrow"><Sparkles/>{gb(cmsText("pages/HomePage.tsx", "23e95c7238d2c7", "Adaptacja w czasie rzeczywistym"))}</motion.p>
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-[2.75rem] font-extrabold text-foreground tracking-tight mb-5">{gb(cmsText("pages/HomePage.tsx", "ddb8a3c53f78cb", "Co wyróżnia metodę ITS GoBrain?"))}</motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-xl mb-5">{gb(cmsText("pages/HomePage.tsx", "99154e95a9ba08", "Poznaj cechy i rozwiązania, które sprawiają, że trening słuchowy jest tak angażujący i skuteczny."))}</motion.p>
                <motion.p variants={fadeInUp} className="text-base text-slate-600 leading-relaxed max-w-xl border-l-2 border-primary/40 pl-4">{gb(cmsText("pages/HomePage.tsx", "86d73ab5ac173a", "System automatycznie i na bieżąco dopasowuje poziom trudności zadań do możliwości dziecka – bez potrzeby ręcznej korekty."))}</motion.p>
              </motion.div>
              <Reveal className="lg:col-span-7" delay={0.1}>
                <AdaptationDiagram title={cmsText("pages/HomePage.tsx", "23e95c7238d2c7", "Adaptacja w czasie rzeczywistym")}/>
              </Reveal>
            </div>

            <motion.ol initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 1: Bez frustracji */}
              <motion.li variants={fadeInUp} className="relative"><Tilt className="h-full rounded-[28px] bg-white p-6 md:p-7 ring-1 ring-[#e9dfcc] shadow-[0_24px_50px_-30px_rgba(10,26,58,.4)]">
                <div className="flex items-center justify-between mb-5 [transform:translateZ(30px)]">
                  <span className="mix-display text-5xl leading-none text-orange-500">01</span>
                  <span className="text-4xl font-black text-primary tracking-tight">{gb(cmsText("pages/HomePage.tsx", "7fb1301379d11a", "100%"))}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{gb(cmsText("pages/HomePage.tsx", "bd2d6339d846dc", "Bez frustracji"))}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{gb(cmsText("pages/HomePage.tsx", "321dac24248ae7", "Program sam rozpoznaje, kiedy dziecku jest za trudno lub za łatwo, i dostosowuje zadania na bieżąco. Dziecko nie musi wołać rodzica — radzi sobie samo."))}</p>
              </Tilt></motion.li>

              {/* 2: Skuteczny tam, gdzie inne zawodzą */}
              <motion.li variants={fadeInUp} className="relative"><Tilt className="h-full rounded-[28px] bg-white p-6 md:p-7 ring-1 ring-[#e9dfcc] shadow-[0_24px_50px_-30px_rgba(10,26,58,.4)]">
                <div className="flex items-center justify-between mb-5 [transform:translateZ(30px)]">
                  <span className="mix-display text-5xl leading-none text-orange-500">02</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/[0.07] px-3 py-1 text-xs font-semibold text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary"/>{gb(cmsText("pages/HomePage.tsx", "6f3a6654172339", "Motywacja"))} · {gb(cmsText("pages/HomePage.tsx", "27a7a54d7d72d4", "92% skupienia"))}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{gb(cmsText("pages/HomePage.tsx", "174f520ef38377", "Skuteczny tam, gdzie inne zawodzą"))}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{gb(cmsText("pages/HomePage.tsx", "49794a99b3e273", "Działa nawet przy braku motywacji dziecka — nie wymaga, żeby rodzic stale nadzorował i zaznaczał odpowiedzi za dziecko."))}</p>
              </Tilt></motion.li>

              {/* 3: Unikalne podejście */}
              <motion.li variants={fadeInUp} className="relative"><Tilt className="h-full rounded-[28px] bg-white p-6 md:p-7 ring-1 ring-[#e9dfcc] shadow-[0_24px_50px_-30px_rgba(10,26,58,.4)]">
                <div className="flex items-center justify-between mb-5 [transform:translateZ(30px)]">
                  <span className="mix-display text-5xl leading-none text-orange-500">03</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/[0.07] text-primary"><Shield className="h-5 w-5" strokeWidth={1.75}/></span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{gb(cmsText("pages/HomePage.tsx", "22c31d6e460e95", "Unikalne podejście"))}</h3>
                <p className="text-[15px] text-muted-foreground leading-relaxed">{gb(cmsText("pages/HomePage.tsx", "bc7c3855a19e25", "Zaczynamy od prostszego łączenia patrzenia ze słuchaniem. Wizualne podpowiedzi z czasem stopniowo zanikają, stymulując sam słuch."))}</p>
              </Tilt></motion.li>

              {/* 4: Trening jak gra */}
              <motion.li variants={fadeInUp} className="relative md:col-span-2 lg:col-span-3"><Tilt max={3} className="h-full rounded-[28px] bg-white p-6 md:p-7 ring-1 ring-[#e9dfcc] shadow-[0_24px_50px_-30px_rgba(10,26,58,.4)]">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between mb-5 [transform:translateZ(30px)]">
                      <span className="mix-display text-5xl leading-none text-orange-500">04</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/[0.07] text-primary"><Gamepad2 className="h-5 w-5" strokeWidth={1.75}/></span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{gb(cmsText("pages/HomePage.tsx", "5d33d364df820a", "Trening jak gra"))}</h3>
                    <p className="text-[15px] text-muted-foreground leading-relaxed">{gb(cmsText("pages/HomePage.tsx", "28569a2f6cf091", "Grafika i angażująca forma zabawy same przyciągają uwagę. Dziecko chętnie ćwiczy samodzielnie bez namawiania."))}</p>
                  </div>
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-3xl bg-[#F3ECDF] p-3 ring-1 ring-[#e9dfcc]">
                    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                      <div className="size-9 shrink-0 rounded-xl bg-green-100 flex items-center justify-center text-green-600 font-bold text-sm">{gb(cmsText("pages/HomePage.tsx", "31780ce8d4dc50", "✓"))}</div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "481dda3176cda0", "Gra: Zwierzęta (Słuch)"))}</div>
                        <div className="text-[11px] text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "b6c2f9678f827d", "Ukończono • +120 XP"))}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-md ring-2 ring-primary/30">
                      <div className="size-9 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-sm motion-safe:animate-pulse">{gb(cmsText("pages/HomePage.tsx", "d812eb1904332b", "🎮"))}</div>
                      <div>
                        <div className="text-xs font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "b2767b521f78cd", "Gra: Gdzie jest obrazek? (Memo)"))}</div>
                        <div className="text-[11px] text-primary font-semibold">{gb(cmsText("pages/HomePage.tsx", "87f12f9126dd01", "Aktualna gra • W toku"))}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-white/60 p-3 opacity-70">
                      <div className="size-9 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-sm">{gb(cmsText("pages/HomePage.tsx", "f713208b56b3dc", "🔒"))}</div>
                      <div>
                        <div className="text-xs font-bold text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "74f0226b2262c5", "Gra: Ile razy?"))}</div>
                        <div className="text-[11px] text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "a46659239d20d0", "Zablokowane"))}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt></motion.li>
            </motion.ol>
          </div>
        </section>

        <Wave from={CREAM} to={SAND}/>
        {/* SECTION - Screenshots Gallery */}
        <section className="py-20 md:py-28 bg-[#F3ECDF] overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <div className="eyebrow">
                <Gamepad2 className="w-4 h-4"/>
                <span>{gb(cmsText("pages/HomePage.tsx", "8b91774155d762", "Wygl\u0105d sesji treningowej"))}</span>
              </div>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/HomePage.tsx", "82a92805bfe9f4", "Jak wygl\u0105da interaktywny trening s\u0142uchowy?"))}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/HomePage.tsx", "c4e97d5c59561e", "Atrakcyjne gry, kt\u00F3re dziecko chce wykonywa\u0107 \u2014 trening s\u0142uchowy w formie zabawy."))}</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="rail md:gap-x-6 md:gap-y-10 -mx-4 px-4 md:mx-0 md:px-0">
              {gb([
            {
                src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-1.webp"),
                alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptakami na półkach",
                badge: "Adaptacja w czasie rzeczywistym",
                badgeColor: "bg-primary text-white",
                caption: "Program automatycznie dopasowuje poziom trudności do możliwości dziecka",
            },
            {
                src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-2.webp"),
                alt: "GoBrain interaktywny trening słuchowy — zadanie z domkami i chłopcem",
                badge: "Trening przez zabawę",
                badgeColor: "bg-accent text-white",
                caption: "Atrakcyjna grafika i nagrody motywują dziecko do systematycznego ćwiczenia",
            },
            {
                src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-3.png"),
                alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z krową i owcą",
                badge: "Pamięć i koncentracja",
                badgeColor: "bg-green-600 text-white",
                caption: "Ćwiczenia rozwijają uwagę słuchową, pamięć i przetwarzanie bodźców",
            },
            {
                src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-4.webp"),
                alt: "GoBrain interaktywny trening słuchowy — zadanie z kulami na półkach w cyrku",
                badge: "Dyskryminacja dźwięków",
                badgeColor: "bg-blue-600 text-white",
                caption: "Zadania z lokalizacją dźwięku uczą precyzyjnego rozróżniania bodźców słuchowych",
            },
            {
                src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-5.webp"),
                alt: "GoBrain interaktywny trening słuchowy — ćwiczenie z ptaszkiem przy zamkach",
                badge: "Uwaga kierunkowa",
                badgeColor: "bg-orange-500 text-white",
                caption: "Dziecko uczy się skupiać uwagę słuchową w wybranym kierunku — kluczowa umiejętność szkolna",
            },
            {
                src: withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-6.png"),
                alt: "GoBrain interaktywny trening słuchowy — wyniki Hall of Fame po treningu",
                badge: "Śledzenie postępów",
                badgeColor: "bg-purple-600 text-white",
                caption: "Hall of Fame i statystyki motywują dziecko i pokazują realne postępy treningowe",
            },
        ].map((item, i) => (<motion.div key={i} variants={fadeInUp} className="group relative flex flex-col">
                  <div className="relative rounded-3xl overflow-hidden shadow-lg ring-1 ring-black/5 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-1">
                    <img src={item.src} alt={item.alt} className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy"/>
                    <div className="absolute top-3 left-3">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full shadow ${item.badgeColor}`}>
                        {gb(item.badge)}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed px-1">
                    {gb(item.caption)}
                  </p>
                </motion.div>)))}
            </motion.div>
          </div>
        </section>

        <Wave from={SAND} to={CREAM} flip/>
        {/* SECTION 5 - Effects */}
        <section className="py-20 md:py-28 bg-[#FBF7EF] overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <div className="eyebrow !text-emerald-600">
                <Trophy className="w-4 h-4"/>
                <span>{gb(cmsText("pages/HomePage.tsx", "90d759881779f1", "Efekty terapii"))}</span>
              </div>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/HomePage.tsx", "e4018f75cce686", "Co zyskuje Twoje dziecko?"))}</h2>
              <p className="mix-hand text-3xl text-[#0066cc]">{gb(cmsText("pages/HomePage.tsx", "cfc26a8eaa4fd6", "Potwierdzone naukowo rezultaty regularnych trening\u00F3w"))}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Effects cards */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {gb([
            { icon: Ear, emoji: "👂", text: "Poprawa przetwarzania słuchowego", color: "bg-blue-50 border-blue-200", iconColor: "text-blue-600", iconBg: "bg-blue-100" },
            { icon: GraduationCap, emoji: "📚", text: "Lepsze wyniki w nauce i szkole", color: "bg-green-50 border-green-200", iconColor: "text-green-600", iconBg: "bg-green-100" },
            { icon: Activity, emoji: "🗣️", text: "Lepsza wymowa i komunikacja", color: "bg-purple-50 border-purple-200", iconColor: "text-purple-600", iconBg: "bg-purple-100" },
            { icon: Brain, emoji: "🧠", text: "Więcej uwagi, koncentracji i pamięci", color: "bg-orange-50 border-orange-200", iconColor: "text-orange-600", iconBg: "bg-orange-100" },
            { icon: Headphones, emoji: "🎧", text: "Normalizacja wrażliwości na dźwięki", color: "bg-pink-50 border-pink-200", iconColor: "text-pink-600", iconBg: "bg-pink-100" },
            { icon: Smile, emoji: "😊", text: "Wzrost pewności siebie dziecka", color: "bg-yellow-50 border-yellow-200", iconColor: "text-yellow-600", iconBg: "bg-yellow-100" },
        ].map((effect, i) => (<motion.div key={i} variants={fadeInUp} className="group flex items-center gap-4 border-b border-slate-200/80 py-4">
                    <div className={`w-12 h-12 ${effect.iconBg} ${effect.iconColor} rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}>
                      <effect.icon className="w-5 h-5"/>
                    </div>
                    <p className="font-semibold text-foreground text-base leading-snug">{gb(effect.text)}</p>
                  </motion.div>)))}
              </motion.div>

              {/* Classroom photo */}
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
                <div className="rounded-t-[999px] rounded-b-[2rem] overflow-hidden max-w-md mx-auto aspect-[4/5] shadow-[0_30px_60px_-30px_rgba(10,26,58,0.45)]">
                  <img src={childrenClassroomImg} srcSet={withBase(withBase("/wp-content/themes/gobrain-faithful/dist/img/children-classroom-640w.webp 640w, /wp-content/themes/gobrain-faithful/dist/img/children-classroom-1280w.webp 1280w"))} sizes="(max-width: 1024px) 100vw, 50vw" alt="Dzieci uczą się z interaktywnym treningiem słuchowym GoBrain w klasie" className="w-full h-full object-cover" loading="lazy" decoding="async"/>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-5 left-4 md:-left-5 bg-white/90 backdrop-blur-xl rounded-2xl ring-1 ring-[#e9dfcc] shadow-xl p-4 flex items-center gap-3">
                  <span className="text-3xl">{gb(cmsText("pages/HomePage.tsx", "6f80d72ab33a5c", "\uD83C\uDFC6"))}</span>
                  <div>
                    <p className="text-xs text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "f97379edaeaf70", "Ocena szk\u00F3\u0142"))}</p>
                    <p className="font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "1220b6325bb73d", "100% poleca!"))}</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        <Wave from={CREAM} to={SAND}/>
        {/* SECTION 5b - Charts & Data */}
        <section className="py-20 md:py-28 bg-[#F3ECDF]">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <div className="eyebrow">
                <TrendingUp className="w-4 h-4"/>
                <span>{gb(cmsText("pages/HomePage.tsx", "b0fd49db8a8838", "Wyniki w liczbach"))}</span>
              </div>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/HomePage.tsx", "6baaa10ca6c2a4", "Mierzalne efekty treningu ITS GoBrain"))}</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/HomePage.tsx", "7c3251e6271201", "Dane zebrane od ponad 5000 dzieci. \u015Arednie wyniki po 8 tygodniach regularnego treningu."))}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

              {/* ── Animated progress bars ── */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-7">
                <motion.h3 variants={fadeInUp} className="text-xl font-bold text-foreground flex items-center gap-2 mb-2">
                  <BarChart2 className="w-5 h-5 text-primary"/>{gb(cmsText("pages/HomePage.tsx", "8d3bdb7962dad3", "Poprawa wynik\u00F3w \u2014 przed i po terapii"))}</motion.h3>
                <ProgressBar label="Pamięć słuchowa" before={41} after={78} color="text-blue-600" bgColor="bg-blue-500" delay={0}/>
                <ProgressBar label="Koncentracja uwagi" before={36} after={75} color="text-green-600" bgColor="bg-green-500" delay={0.12}/>
                <ProgressBar label="Rozumienie poleceń" before={44} after={80} color="text-purple-600" bgColor="bg-purple-500" delay={0.24}/>
                <ProgressBar label="Czytanie i pisanie" before={38} after={72} color="text-orange-500" bgColor="bg-orange-400" delay={0.36}/>
                <ProgressBar label="Pewność siebie dziecka" before={33} after={70} color="text-pink-600" bgColor="bg-pink-500" delay={0.48}/>

                <motion.div variants={fadeInUp} className="flex gap-6 pt-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded bg-muted-foreground/25"/>
                    <span className="text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "7b7545e8f75b35", "Wynik przed treningiem"))}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded bg-primary"/>
                    <span className="text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "5b857c15efb335", "Wynik po 8 tygodniach"))}</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* ── Right: rings + timeline ── */}
              <div className="space-y-12">

                {/* Ring charts */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                  <motion.h3 variants={fadeInUp} className="text-xl font-bold text-foreground mb-8 flex items-center gap-2">
                    <Target className="w-5 h-5 text-accent"/>{gb(cmsText("pages/HomePage.tsx", "4a16455ec580c0", "Kluczowe wska\u017Aniki skuteczno\u015Bci"))}</motion.h3>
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
                    <Zap className="w-5 h-5 text-yellow-500"/>{gb(cmsText("pages/HomePage.tsx", "6098025bb8cfcc", "Kiedy wida\u0107 efekty?"))}</motion.h3>
                  <div className="relative pl-7">
                    <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-border"/>
                    {gb([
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
                        <div className="bg-white ring-1 ring-[#e9dfcc] rounded-2xl p-4 shadow-sm hover:shadow-md transition-all">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-black px-2 py-0.5 rounded-full text-white ${item.badge}`}>{gb(item.week)}</span>
                            <span className="font-bold text-foreground text-sm">{gb(item.title)}</span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{gb(item.desc)}</p>
                        </div>
                      </motion.div>)))}
                  </div>
                </motion.div>

              </div>
            </div>
          </div>
        </section>

        <Wave from={SAND} to={CREAM} flip/>
        {/* SECTION 6 - Reviews Carousel */}
        <ReviewsCarousel />

        <Wave from={CREAM} to={SAND}/>
        {/* SECTION 7 - Founder — skrócona wersja: podstawowe informacje i cytat */}
        <section className="py-20 md:py-28 bg-[#F3ECDF] overflow-hidden">
          <div className="container mx-auto px-4 max-w-5xl">

            {/* Header */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <div className="eyebrow">
                <GraduationCap className="w-4 h-4"/>
                <span>{gb(cmsText("pages/HomePage.tsx", "238f180065e3ba", "Tw\u00F3rczyni metody"))}</span>
              </div>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-3">{gb(cmsText("pages/HomePage.tsx", "b40aadd6fe143f", "Aneta Pakie\u0142a"))}</h2>
              <p className="text-lg text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "db395c2815116f", "Neurologopeda, surdologopeda, tw\u00F3rczyni metody GoBrain"))}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

              {/* Lewa kolumna: Zdjęcie + podstawowe informacje */}
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-5 flex flex-col items-center text-center gap-5">
                <div className="relative">
                  <div className="w-56 h-72 md:w-64 md:h-80 rounded-t-[999px] rounded-b-[2rem] overflow-hidden shadow-2xl ring-8 ring-white">
                    <img src={anetaPakielaImg} alt="Aneta Pakieła – twórczyni metody GoBrain" className="w-full h-full object-cover" style={{ objectPosition: "50% 15%", transform: "scale(1.25)", transformOrigin: "50% 15%" }} loading="lazy" decoding="async"/>
                  </div>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-3 -right-2 bg-primary text-primary-foreground rounded-2xl px-3.5 py-1.5 shadow-lg">
                    <p className="text-[10px] font-medium opacity-85">{gb(cmsText("pages/HomePage.tsx", "5df4541c60c6d2", "Do\u015Bwiadczenie"))}</p>
                    <p className="font-black text-base">{gb(cmsText("pages/HomePage.tsx", "7984ea9cdf1d28", "20+ lat"))}</p>
                  </motion.div>
                </div>

                {/* Tytuły zawodowe */}
                <div className="flex flex-wrap justify-center gap-1.5 max-w-sm">
                  {gb([
            "Neurologopeda",
            "Surdologopeda",
            "Pedagog specjalny",
            "Twórczyni metody GoBrain",
        ].map((t, i) => (<span key={i} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-semibold text-xs border border-primary/20">
                      {gb(t)}
                    </span>)))}
                </div>

                {/* Podstawowe fakty */}
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>{gb(cmsText("pages/HomePage.tsx", "105652d1178685", "\u2022 Ponad 20 lat praktyki klinicznej i terapeutycznej"))}</p>
                  <p>{gb(cmsText("pages/HomePage.tsx", "19521cc6e608d0", "\u2022 Przeszkoli\u0142a ponad 500 terapeut\u00F3w w ca\u0142ej Polsce"))}</p>
                  <p>{gb(cmsText("pages/HomePage.tsx", "7e3d61f424c3be", "\u2022 Badania doktoranckie na Warszawskim Uniwersytecie Medycznym"))}</p>
                </div>

                {/* Link do szkoleń */}
                <Link to="/szkolenia-i-webinary" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors border border-primary/20 hover:border-primary/40 px-4 py-2 rounded-full bg-primary/5 hover:bg-primary/10 mt-1">
                  <GraduationCap className="w-4 h-4"/>
                  <span>{gb(cmsText("pages/HomePage.tsx", "12fb2724096b7a", "Pe\u0142ny profil i szkolenia"))}</span>
                  <ChevronRight className="w-4 h-4"/>
                </Link>
              </motion.div>

              {/* Prawa kolumna: Cytat */}
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-7">
                <div className="bg-white ring-1 ring-[#e9dfcc] shadow-xl rounded-[32px] p-8 md:p-10 relative">
                  <Quote className="w-10 h-10 text-primary/25 mb-4"/>
                  <blockquote className="text-lg md:text-xl text-foreground leading-relaxed font-medium mb-6 space-y-4 tracking-tight">
                    <p>{gb(cmsText("pages/HomePage.tsx", "99e50b42878076", "\u201EGoBrain to efekt ponad 20 lat praktyki klinicznej \u2014 metoda \u0142\u0105cz\u0105ca wiedz\u0119 neurologopedyczn\u0105 z nowoczesnymi technologiami. To nie tylko trening s\u0142uchowy, lecz kompleksowe narz\u0119dzie wspieraj\u0105ce prac\u0119 terapeuty i rozw\u00F3j dziecka w domu, szkole i gabinecie.\u201D"))}</p>
                    <p className="text-muted-foreground text-base font-normal tracking-normal">{gb(cmsText("pages/HomePage.tsx", "61887564a60ba0", "\u201EDedykowany dzieciom od pi\u0105tego roku \u017Cycia z deficytami uwagi s\u0142uchowej, trudno\u015Bciami w czytaniu i pisaniu, problemami z wymow\u0105 oraz zaburzeniami przetwarzania s\u0142uchowego (CAPD). Trening GoBrain stymuluje lew\u0105 p\u00F3\u0142kul\u0119, organizuje sekwencyjnie informacje i przyspiesza efekty terapeutyczne.\u201D"))}</p>
                  </blockquote>
                  <div className="border-t border-border pt-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-foreground">{gb(cmsText("pages/HomePage.tsx", "ad12350ce6bf19", "Aneta Pakie\u0142a"))}</p>
                      <p className="text-xs text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "e58cfc1cd31d07", "Neurologopeda, surdologopeda, tw\u00F3rczyni metody GoBrain"))}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        <Wave from={SAND} to={CREAM} flip/>
        {/* SECTION 7b - Prof. Gałkowski video */}
        <section className="py-20 md:py-28 bg-[#FBF7EF]">
          <div className="container mx-auto px-4 max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-10 text-center">
              <div className="eyebrow">
                <GraduationCap className="w-4 h-4"/>{gb(cmsText("pages/HomePage.tsx", "7617382d46de32", "Rekomendacja naukowa"))}</div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left — video */}
              <motion.div variants={fadeInUp} className="rounded-[28px] overflow-hidden shadow-2xl ring-1 ring-black/5 bg-black">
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
                <Expandable lines={6} className="mb-6"><blockquote className="text-lg md:text-xl text-foreground leading-relaxed font-medium tracking-tight">
                  {gb('"Chciałbym powiedzieć jako przewodniczący Polskiego Komitetu Audiofonologii, że program Zabawy z dźwiękami to jest pomysł wspaniały dostosowany do potrzeb rozwojowych dzieci mających dość często duże kłopoty z przetwarzaniem bodźców słuchowych. Program GoBrain z czystym sumieniem mogę polecić i zachęcić do stosowania zarówno w domu jak i ośrodkach logopedycznych — program ten ćwiczy uwagę i pamięć słuchową. GoBrain przyczynia się do postępów szkolnych dzieci, zwłaszcza jeśli chodzi o czytanie i pisanie."')}
                </blockquote></Expandable>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-bold text-foreground text-lg">{gb(cmsText("pages/HomePage.tsx", "f725762b7d29fb", "Prof. dr hab. Tadeusz Ga\u0142kowski (1936-2020)"))}</p>
                  <p className="text-sm text-muted-foreground mt-1">{gb(cmsText("pages/HomePage.tsx", "49b9776469a586", "Psycholog, naukowiec, patron merytoryczny GoBrain"))}</p>
                  <p className="text-sm text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "8769565791ee6d", "Wieloletni przewodnicz\u0105cy Polskiego Komitetu Audiofonologii"))}</p>
                  <p className="text-sm text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "cec7a5b3fe3449", "Za\u0142o\u017Cyciel i prezes Zarz\u0105du G\u0142\u00F3wnego Krajowego Towarzystwa Autyzmu"))}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <Wave from={CREAM} to={NAVY}/>
        {/* VIDEO SECTION - FILM Z HERO (DRUGIE WYSTĄPIENIE NA STRONIE) */}
        <section className="py-20 md:py-28 bg-[#0a1a3a] mix-dark text-white relative overflow-hidden">
          <div className="container mx-auto px-4 max-w-5xl relative">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="text-center mb-10">
              <p className="eyebrow eyebrow-light">{gb(cmsText("pages/HomePage.tsx", "a3ad7189e297e5", "Film"))}</p>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-white mb-4">{gb(cmsText("pages/HomePage.tsx", "5d893edf68da31", "Zobacz jak dzia\u0142a GoBrain"))}</h2>
              <p className="text-white/70 text-lg max-w-xl mx-auto">{gb(cmsText("pages/HomePage.tsx", "de7d43eb85fa2e", "Poznaj mo\u017Cliwo\u015Bci interaktywnego treningu s\u0142uchowego w praktyce."))}</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 32, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }} className="mx-auto max-w-4xl">
              <VideoCard src={heroGobrainVideo} poster={heroPoster2} className="ring-1 ring-white/15" duration="2 min"/>
            </motion.div>
          </div>
        </section>


        <Wave from={NAVY} to={SAND} flip/>
        {/* SECTION 10 - Therapist Map */}
        <section className="py-20 md:py-28 bg-[#F3ECDF]">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/HomePage.tsx", "7c97141ab4c0d9", "Rozwijamy potencja\u0142 dzieci w ca\u0142ej Polsce"))}</h2>
              <p className="text-lg text-muted-foreground">{gb(cmsText("pages/HomePage.tsx", "ce88198ae8a871", "Nasza sie\u0107 Provider\u00F3w GoBrain obejmuje specjalist\u00F3w w ca\u0142ej Polsce."))}</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="rounded-[28px] overflow-hidden ring-1 ring-[#e9dfcc] shadow-xl mb-8 bg-white p-1.5" style={{ height: 412 }}>
              <iframe title="Mapa terapeutów GoBrain" src="https://www.google.com/maps/d/embed?mid=1vzg81TvhC_-i_qYRo5o-VZ05K6dSfcy-" width="100%" height="400" style={{ border: 0, display: "block" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
            </motion.div>
            <div className="text-center">
              <Button variant="outline" size="lg" className="rounded-full h-12 px-7 bg-white" asChild data-testid="locations-btn">
                <Link to="/strefa-terapeuty#mapa-terapeutow">{gb(cmsText("pages/HomePage.tsx", "c4e9411f2fd00e", "Sprawd\u017A list\u0119 terapeut\u00F3w"))}</Link>
              </Button>
            </div>
          </div>
        </section>


      </div>
    </div>);
}
