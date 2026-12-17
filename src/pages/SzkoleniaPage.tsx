import TrainingHub from "@/components/site/TrainingHub";
import { DecisionNote } from "@/components/site/kit";
import { sendForm, type SendResult } from "@/lib/forms";
import FormStatus, { Honeypot } from "@/components/FormStatus";
import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import anetaPakielaImg from "@/assets/aneta-pakiela.jpg";
import anetaPakielaNewImg from "@/assets/aneta-pakiela-new.webp";
import therapistBenefitsImg from "@/assets/therapist-benefits.webp";
import { CheckCircle2, GraduationCap, Video, Award, Clock, BookOpen, Users, ExternalLink, X, Send, CheckCircle, TrendingUp, Quote, Brain, Activity, MapPin, Globe, Gift, Sparkles, Percent, Trophy, ShieldCheck, FileText, Printer, Repeat, ArrowRight, Wallet, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gb } from "@/components/site/brand";
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
function RegistrationModal({ onClose }: {
    onClose: () => void;
}) {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        zawod: "",
        message: "",
    });
    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    const [result, setResult] = useState<SendResult | null>(null);
    const [sending, setSending] = useState(false);
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSending(true);
        const r = await sendForm("provider", { ...form, website: (e.currentTarget.elements.namedItem("website") as HTMLInputElement)?.value ?? "" });
        setSending(false);
        setResult(r);
        if (r.ok) setSubmitted(true);
    }
    return (<div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Formularz zgłoszeniowy na szkolenie">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}/>

      <div className="relative z-10 bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-gradient-to-br from-primary to-blue-700 px-8 pt-8 pb-8 text-white relative shrink-0">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10" aria-label="Zamknij">
            <X className="w-5 h-5"/>
          </button>
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 mb-4">
            <GraduationCap className="w-7 h-7 text-white"/>
          </div>
          <h2 className="text-2xl font-extrabold mb-1 leading-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "c0342d99e3433b", "Formularz zg\u0142oszeniowy"))}</h2>
          <p className="text-white/80 text-sm">{gb(cmsText("pages/SzkoleniaPage.tsx", "de51a06c97f13b", "Szkolenie certyfikacyjne Provider GoBrain \u2014 ITS GoBrain Interaktywny Trening S\u0142uchowy"))}</p>
        </div>

        <div className="overflow-y-auto flex-1">
          {gb(submitted ? (<div className="flex flex-col items-center justify-center text-center px-8 py-12">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600"/>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{gb(cmsText("pages/SzkoleniaPage.tsx", "6d99d075134054", "Zg\u0142oszenie wys\u0142ane!"))}</h3>
              <p className="text-muted-foreground mb-6">{gb(cmsText("pages/SzkoleniaPage.tsx", "a2d8b995543a6e", "Dzi\u0119kujemy za zainteresowanie szkoleniem. Skontaktujemy si\u0119 z Tob\u0105 w ci\u0105gu 1\u20132 dni roboczych."))}</p>
              <Button onClick={onClose}>{gb(cmsText("pages/SzkoleniaPage.tsx", "40a2eb8fc17812", "Zamknij"))}</Button>
            </div>) : (<form onSubmit={handleSubmit} className="px-8 py-6 space-y-4 relative">
              <Honeypot />
              <div>
                <label className="block text-sm font-medium text-foreground mb-1" htmlFor="reg-name">{gb(cmsText("pages/SzkoleniaPage.tsx", "6cd56320c7ea09", "Imi\u0119 i nazwisko "))}<span className="text-red-500">{gb(cmsText("pages/SzkoleniaPage.tsx", "3ab5ce4094f638", "*"))}</span>
                </label>
                <input id="reg-name" name="name" required value={form.name} onChange={handleChange} placeholder="Jan Kowalski" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"/>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1" htmlFor="reg-email">{gb(cmsText("pages/SzkoleniaPage.tsx", "d4435e71fe602c", "Adres e-mail "))}<span className="text-red-500">{gb(cmsText("pages/SzkoleniaPage.tsx", "a250f5e8de8051", "*"))}</span>
                </label>
                <input id="reg-email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="jan@przyklad.pl" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"/>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1" htmlFor="reg-phone">{gb(cmsText("pages/SzkoleniaPage.tsx", "dde953e24a7c52", "Telefon (opcjonalnie)"))}</label>
                <input id="reg-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+48 123 456 789" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"/>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1" htmlFor="reg-zawod">{gb(cmsText("pages/SzkoleniaPage.tsx", "1da7f44f13bb68", "Zaw\u00F3d / specjalizacja "))}<span className="text-red-500">{gb(cmsText("pages/SzkoleniaPage.tsx", "6f8566ece1c132", "*"))}</span>
                </label>
                <select id="reg-zawod" name="zawod" required value={form.zawod} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition">
                  <option value="" disabled>{cmsText("pages/SzkoleniaPage.tsx", "d1b1c0d94312f5", "Wybierz zaw\u00F3d")}</option>
                  <option value="Logopeda">{cmsText("pages/SzkoleniaPage.tsx", "d34a1a175fb999", "Logopeda")}</option>
                  <option value="Pedagog">{cmsText("pages/SzkoleniaPage.tsx", "f9d8b91d346290", "Pedagog")}</option>
                  <option value="Psycholog">{cmsText("pages/SzkoleniaPage.tsx", "2d2da2e3416e66", "Psycholog")}</option>
                  <option value="Neurologopeda">{cmsText("pages/SzkoleniaPage.tsx", "1fc38d55145bd7", "Neurologopeda")}</option>
                  <option value="Surdologopeda">{cmsText("pages/SzkoleniaPage.tsx", "f7c5d86aded9f1", "Surdologopeda")}</option>
                  <option value="Terapeuta integracji sensorycznej">{cmsText("pages/SzkoleniaPage.tsx", "7e151553fa959b", "Terapeuta integracji sensorycznej")}</option>
                  <option value="Inny specjalista">{cmsText("pages/SzkoleniaPage.tsx", "c9f4d6433e3377", "Inny specjalista")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1" htmlFor="reg-message">{gb(cmsText("pages/SzkoleniaPage.tsx", "8e564f4b3e58f0", "Dodatkowe pytania / uwagi"))}</label>
                <textarea id="reg-message" name="message" rows={3} value={form.message} onChange={handleChange} placeholder="Np. Pytanie dotyczące terminu szkolenia..." className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition resize-none"/>
              </div>

              <FormStatus result={result} />
              <Button type="submit" disabled={sending} className="w-full h-12 text-base font-semibold">
                <Send className="w-4 h-4 mr-2"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "f41156d6f2a858", "Wy\u015Blij zg\u0142oszenie"))}</Button>
              <p className="text-xs text-muted-foreground text-center pb-2">{gb(cmsText("pages/SzkoleniaPage.tsx", "d52c9d0171c7c2", "Skontaktujemy si\u0119 z Tob\u0105 w ci\u0105gu 1\u20132 dni roboczych."))}</p>
            </form>))}
        </div>
      </div>
    </div>);
}
export default function SzkoleniaPage() {
    const [showModal, setShowModal] = useState(false);
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="Szkolenia i webinary – ITS GoBrain" description="Szkolenia i webinary dla terapeutów i pedagogów z zakresu treningu słuchowego ITS GoBrain. Zapisz się na najbliższe wydarzenie." canonical="/szkolenia-i-webinary"/>

      {gb(showModal && <RegistrationModal onClose={() => setShowModal(false)}/>)}

      <div className="pt-16">

        {/* Hero */}
        <section className="relative py-20 md:py-28 overflow-hidden bg-navy text-white grain">
          <div className="absolute inset-0">
            <img src={anetaPakielaImg} alt="Aneta Pakiela surdologopeda, twórczyni metody GoBrain" className="w-full h-full object-cover opacity-55" style={{ objectPosition: "70% center" }}/>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a3a] via-[#0a1a3a]/75 to-[#0a1a3a]/15"/>
          </div>

          <div className="relative z-10 container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
              <motion.div variants={fadeInUp} className="eyebrow eyebrow-light">
                <GraduationCap className="w-4 h-4"/>
                <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "0aec956106abf5", "Certyfikowany kurs online"))}</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white">{gb(cmsText("pages/SzkoleniaPage.tsx", "b36ae462e4c91e", "Zosta\u0144 certyfikowanym"))}<br />
                <span className="text-orange-300">{gb(cmsText("pages/SzkoleniaPage.tsx", "e733e3a3fcdcec", "Providerem GoBrain"))}</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/85 mb-6 max-w-2xl leading-relaxed">{gb(cmsText("pages/SzkoleniaPage.tsx", "fe6b66708055a4", "Kurs certyfikacyjny dla logoped\u00F3w, pedagog\u00F3w i psycholog\u00F3w \u2014 zdob\u0105d\u017A uprawnienia do prowadzenia Interaktywnego Treningu S\u0142uchowego ITS GoBrain."))}</motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mb-10 text-sm">
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <Gift className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "881e1f61bd4621", "Warto\u015B\u0107 bonus\u00F3w przekracza koszt szkolenia"))}</span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <TrendingUp className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "ce077c12c89424", "Extra 600\u2013700 z\u0142 na pacjencie"))}</span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <MapPin className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "b8c4c2e328474b", "Szkolenia stacjonarne w Twoim mie\u015Bcie"))}</span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <Globe className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "2c42297d689686", "Szkolenie on-line"))}</span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <Video className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "658a00ae97bd66", "5 modu\u0142\u00F3w video"))}</span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <Award className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "78612b4d1cc769", "Certyfikat imienny"))}</span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-white">
                  <Users className="w-4 h-4 text-orange-300"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "69b9b19127ea46", "Sie\u0107 Provider\u00F3w"))}</span>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 text-base font-semibold bg-white text-primary hover:bg-white/90" asChild>
                  <a href="https://automater.pl/rest/order-viewer/buy/787759" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/SzkoleniaPage.tsx", "2273333ef8f95c", "Zainwestuj w kurs certyfikacyjny"))}<ExternalLink className="ml-2 w-4 h-4"/>
                  </a>
                </Button>
                <Button size="lg" className="h-14 px-8 text-base font-semibold bg-orange-500 hover:bg-orange-600 text-white border-0" onClick={() => setShowModal(true)} data-testid="btn-formularz">{gb(cmsText("pages/SzkoleniaPage.tsx", "feb95a696c97b7", "Formularz zg\u0142oszeniowy"))}</Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <TrainingHub onProviderForm={() => setShowModal(true)} />

        {/* Section: Zalety szkolenia + Zdjęcie terapeutki + Bonusy */}
        <section className="py-20 md:py-28 bg-slate-50/80 bg-glow overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">

            {/* Header */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary"/>
                <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "ac9409f36859c8", "Korzy\u015Bci dla Twojej praktyki"))}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">{gb(cmsText("pages/SzkoleniaPage.tsx", "1d5a1b9e457a66", "Dlaczego warto zosta\u0107 Providerem GoBrain?"))}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/SzkoleniaPage.tsx", "bfd988f9d38f94", "Zdob\u0105d\u017A presti\u017C, przyci\u0105gnij nowych pacjent\u00F3w i odbierz gwarantowany pakiet bezp\u0142atnych narz\u0119dzi diagnostycznych o warto\u015Bci ponad 1 190 z\u0142!"))}</p>
            </motion.div>

            {/* 2-kolumnowy układ: z jednej strony terapeutka, z drugiej sekcja z tekstami */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Kolumna 1 (Lewa): Zdjęcie terapeutki (całkowicie czyste, bez nachodzącego tekstu) */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border border-border bg-slate-100 flex-1 min-h-[400px] lg:min-h-[600px]">
                  <img src={therapistBenefitsImg} alt="Certyfikowana terapeutka GoBrain w gabinecie" className="w-full h-full object-cover object-[25%_center]" loading="lazy" decoding="async"/>
                  {/* Delikatna plakietka w lewym górnym rogu zdjęcia */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-primary text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md border border-white/60">
                      <Sparkles className="w-3.5 h-3.5 text-orange-500"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "def21dbf14d073", "Certyfikowany Provider"))}</span>
                  </div>
                  {/* Podpis na dole zdjęcia */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                    <p className="font-extrabold text-lg">{gb(cmsText("pages/SzkoleniaPage.tsx", "f2526543c0b965", "Do\u0142\u0105cz do Zespo\u0142u Provider\u00F3w"))}</p>
                    <p className="text-xs text-white/85 mt-0.5">{gb(cmsText("pages/SzkoleniaPage.tsx", "5ced162001b8c4", "Ponad 500 certyfikowanych specjalist\u00F3w w ca\u0142ej Polsce"))}</p>
                  </div>
                </div>
              </div>

              {/* Kolumna 2 (Prawa): Sekcja z tekstami, kafelkami korzyści i pakietem bonusów */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">

                {/* 4 Kafelki korzyści */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {gb([
            {
                icon: Trophy,
                title: "Podnieś prestiż i konkurencyjność",
                desc: "Wyróżnij swój gabinet unikalną, certyfikowaną metodą. Stań się wiodącym specjalistą treningu słuchowego w swoim regionie.",
                color: "text-amber-600 bg-amber-100",
            },
            {
                icon: Users,
                title: "Przyciągnij i zatrzymaj pacjenta",
                desc: "Rodzice widzą mierzalne postępy dziecka (PreTest i PostTest). Zyskujesz lojalnych klientów i regularne polecenia.",
                color: "text-blue-600 bg-blue-100",
            },
            {
                icon: ShieldCheck,
                title: "Poszerz swoją ofertę terapeutyczną",
                desc: "Skuteczna terapia CAPD, ADHD, trudności w pisaniu, czytaniu i mowie. Nowoczesne narzędzie bez drogich maszyn gabinetowych.",
                color: "text-purple-600 bg-purple-100",
            },
            {
                icon: TrendingUp,
                title: "Zarabiaj wielokrotnie na 1 pacjencie",
                desc: "Płatna interaktywna diagnoza z raportem do druku + marża 100% na kodach ITS (kupujesz za 50%, sprzedajesz za 100%). Zamiast 1 wizyty — wielokrotny zysk!",
                color: "text-emerald-600 bg-emerald-100",
            },
        ].map((item, i) => (<div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
                      <div className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center shrink-0 mt-0.5 shadow-sm`}>
                        <item.icon className="w-4 h-4"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-foreground mb-1 leading-snug">{gb(item.title)}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{gb(item.desc)}</p>
                      </div>
                    </div>)))}
                </div>

                {/* HIGHLIGHTED BONUSES BOX */}
                <div className="rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-50/70 via-teal-50/30 to-emerald-50/10 p-5 sm:p-6 shadow-md relative overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-emerald-200">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                        <Gift className="w-4 h-4"/>
                      </div>
                      <div>
                        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800">{gb(cmsText("pages/SzkoleniaPage.tsx", "bdae70bbb98439", "Pakiet powitalny na start"))}</span>
                        <h4 className="text-base font-extrabold text-slate-900 leading-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "595f3fb619a7b8", "Bonusy w cenie szkolenia (Warto\u015B\u0107: 1 198 z\u0142)"))}</h4>
                      </div>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white shadow-sm">{gb(cmsText("pages/SzkoleniaPage.tsx", "ac887021e01994", "100% ZA DARMO"))}</span>
                  </div>

                  <div className="space-y-3">
                    {/* Bonus 1 */}
                    <div className="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-emerald-200 shadow-sm">
                      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-black text-xs mt-0.5">{gb(cmsText("pages/SzkoleniaPage.tsx", "36bd76575872a5", "1"))}</div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <p className="text-sm font-bold text-slate-900">{gb(cmsText("pages/SzkoleniaPage.tsx", "752db302d66c1f", "Roczny dost\u0119p do Platformy Diagnostycznej TERAPEUTA \u2014 "))}<span className="text-emerald-700 font-extrabold">{gb(cmsText("pages/SzkoleniaPage.tsx", "a56f975df8da2e", "ZA DARMO NA ROK!"))}</span>
                          </p>
                          <span className="text-[11px] font-semibold text-muted-foreground line-through">{gb(cmsText("pages/SzkoleniaPage.tsx", "c21d89565f851a", "warto\u015B\u0107: {cena:terapeuta}"))}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          <strong className="text-emerald-800 font-semibold">{gb(cmsText("pages/SzkoleniaPage.tsx", "1a46272f6a27dc", "Prezent dla Ciebie:"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "a4732115a76854", "Nielimitowany, pe\u0142ny dost\u0119p na 12 miesi\u0119cy do cyfrowej baterii test\u00F3w, kwestionariuszy diagnostycznych oraz automatycznego generowania gotowych raport\u00F3w dla rodzic\u00F3w."))}</p>
                      </div>
                    </div>

                    {/* Bonus 2 */}
                    <div className="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-emerald-200 shadow-sm">
                      <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 font-black text-xs mt-0.5">{gb(cmsText("pages/SzkoleniaPage.tsx", "03e6c84e6fd746", "2"))}</div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <p className="text-sm font-bold text-slate-900">{gb(cmsText("pages/SzkoleniaPage.tsx", "4d624745301613", "Kod aktywacyjny ITS GoBrain \u2014 "))}<span className="text-emerald-700 font-extrabold">{gb(cmsText("pages/SzkoleniaPage.tsx", "ee3b4e4499dcdc", "ZA DARMO!"))}</span>
                          </p>
                          <span className="text-[11px] font-semibold text-muted-foreground line-through">{gb(cmsText("pages/SzkoleniaPage.tsx", "167fd9fc30538a", "warto\u015B\u0107: {cena:its-etap1}"))}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{gb(cmsText("pages/SzkoleniaPage.tsx", "a63242142da126", "Kompletny program treningu s\u0142uchowego dla Twojego pierwszego pacjenta w gabinecie. Wdra\u017Casz metod\u0119 od zaraz bez ponoszenia \u017Cadnych dodatkowych koszt\u00F3w."))}</p>
                      </div>
                    </div>

                    {/* Bonus 3 */}
                    <div className="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-emerald-200 shadow-sm">
                      <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 font-black text-xs mt-0.5">{gb(cmsText("pages/SzkoleniaPage.tsx", "18fce6d92c839a", "%"))}</div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <p className="text-sm font-bold text-slate-900">{gb(cmsText("pages/SzkoleniaPage.tsx", "a9699999ba228f", "Sta\u0142a zni\u017Cka 50% na kolejne kody ITS GoBrain"))}</p>
                          <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">{gb(cmsText("pages/SzkoleniaPage.tsx", "2e62ee608fb0f1", "Sta\u0142y rabat -50%"))}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{gb(cmsText("pages/SzkoleniaPage.tsx", "f3a67974a0f078", "Kupujesz kody aktywacyjne za po\u0142ow\u0119 ceny rynkowej, oferujesz je swoim podopiecznym i generujesz bezpo\u015Bredni, regularny zysk dla swojego gabinetu."))}</p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Call to action bar */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                  <Button size="lg" className="w-full sm:w-auto h-12 px-7 text-sm font-bold bg-primary hover:bg-primary/90 text-white shadow-lg" asChild>
                    <a href="https://automater.pl/rest/order-viewer/buy/787759" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/SzkoleniaPage.tsx", "65d1296b5185e9", "Kup kurs i odbierz bonusy za 1 198 z\u0142"))}<ExternalLink className="w-4 h-4 ml-2"/>
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-6 text-sm font-semibold border-border hover:bg-slate-50 text-foreground" onClick={() => setShowModal(true)}>{gb(cmsText("pages/SzkoleniaPage.tsx", "b6d214386c8e52", "Formularz zg\u0142oszeniowy"))}</Button>
                </div>

                {/* Additional perks pills */}
                <div className="flex flex-wrap gap-3 pt-2 border-t border-border text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "126f8570e2dd79", "Certyfikat imienny"))}</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "fb4491c21c6c77", "Wpis na og\u00F3lnopolsk\u0105 map\u0119"))}</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "737ce897ca5956", "Wsparcie Zespo\u0142u GoBrain"))}</span>
                </div>

              </div>
            </motion.div>

          </div>
        </section>

        <div className="container mx-auto px-4 max-w-6xl"><DecisionNote id={8} /><DecisionNote id={5}>„Ponad 500 certyfikowanych specjalistów” – a w Strefie terapeuty „100+ Providerów”. Która liczba jest prawdziwa?</DecisionNote></div>
        {/* Model Biznesowy Providera — Wyjustowanie Zarobków */}
        <section className="py-24 md:py-32 bg-white overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">

            {/* Header */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/20">
                <Wallet className="w-4 h-4 text-emerald-600"/>
                <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "87e677f37bc1d7", "Monetyzacja i rentowno\u015B\u0107 gabinetu"))}</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-5 leading-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "4c1dcfaef3cd75", "Zamiast 1 wizyty \u2014 "))}<span className="text-primary">{gb(cmsText("pages/SzkoleniaPage.tsx", "57197121892ac9", "zarabiasz wielokrotnie"))}</span>{gb(cmsText("pages/SzkoleniaPage.tsx", "9062800c39ac8d", "na jednym pacjencie"))}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{gb(cmsText("pages/SzkoleniaPage.tsx", "953c92247a96b0", "Tradycyjna praca terapeuty ogranicza Twoje zarobki do stawki godzinowej za czas sp\u0119dzony przy biurku. Model Providera GoBrain tworzy zintegrowany ekosystem, w kt\u00F3rym zyskujesz na ka\u017Cdym etapie \u2014 od profesjonalnej diagnozy, po terapi\u0119 domow\u0105."))}</p>
            </motion.div>

            {/* 3 Kroki Modelu Biznesowego — Wyjustowane i z mocno podkreślonymi zarobkami */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 items-stretch">
              {/* Krok 1 */}
              <motion.div variants={fadeInUp} className="relative rounded-3xl p-7 bg-white ring-1 ring-slate-200/80 shadow-md lift flex flex-col justify-between hover:shadow-xl transition-all">
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 font-black flex items-center justify-center text-sm shadow-sm">{gb(cmsText("pages/SzkoleniaPage.tsx", "55ca90f9ecc1bd", "01"))}</span>
                    <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">{gb(cmsText("pages/SzkoleniaPage.tsx", "029fc9530e2a35", "Platforma TERAPEUTA"))}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">{gb(cmsText("pages/SzkoleniaPage.tsx", "954e24cf99a183", "Interaktywna Diagnoza z raportem WOW"))}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{gb(cmsText("pages/SzkoleniaPage.tsx", "7c9219ae9fd554", "Przeprowadzasz testy s\u0142uchowe, ankiety i wywiady w wersji interaktywnej. System generuje gotowy raport z wykresami \u2014 "))}<strong className="text-foreground font-semibold">{gb(cmsText("pages/SzkoleniaPage.tsx", "91a4e4876b5fed", "do natychmiastowego wydruku lub przes\u0142ania rodzicowi w PDF"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "6deec164f9968d", "."))}</p>

                  <div className="space-y-2.5 mt-auto pt-4 border-t border-border/60 text-xs text-foreground">
                    <div className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-primary shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "a9b8906a49b62e", "Robi ogromne wra\u017Cenie na rodzicu i buduje autorytet"))}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Printer className="w-4 h-4 text-primary shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "03070143243973", "Jasno wskazuje kierunki dalszych dzia\u0142a\u0144 terapeutycznych"))}</span>
                    </div>
                  </div>
                </div>

                {/* WYEKSPONOWANY ZAROBEK KROK 1 */}
                <div className="mt-6 pt-5 border-t-2 border-blue-200 bg-gradient-to-br from-blue-50/80 via-blue-50/40 to-transparent -mx-7 -mb-7 p-6 rounded-b-3xl">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-blue-900">{gb(cmsText("pages/SzkoleniaPage.tsx", "cfa014a394f095", "Tw\u00F3j zarobek za badanie:"))}</span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-blue-600 text-white">{gb(cmsText("pages/SzkoleniaPage.tsx", "d9e98cc5f8fff6", "100% dla Ciebie"))}</span>
                  </div>
                  <div className="text-3xl font-black text-blue-700 tracking-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "c54f90948b2350", "+150 \u2013 250 z\u0142"))}</div>
                  <p className="text-xs text-blue-950/80 mt-1 font-medium">{gb(cmsText("pages/SzkoleniaPage.tsx", "eb2e3c1aeebfcc", "za profesjonalne badanie z gotowym wydrukiem raportu"))}</p>
                </div>
              </motion.div>

              {/* Krok 2 — GŁÓWNY ZYSK PASYWNY */}
              <motion.div variants={fadeInUp} className="relative rounded-3xl p-7 bg-card border-2 border-emerald-500 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all ring-4 ring-emerald-500/10">
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white font-black flex items-center justify-center text-sm shadow-md">{gb(cmsText("pages/SzkoleniaPage.tsx", "0869f4cae470c4", "02"))}</span>
                    <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">{gb(cmsText("pages/SzkoleniaPage.tsx", "e0736351c6182e", "100% Mar\u017Cy \u2022 Pasywny Zysk"))}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">{gb(cmsText("pages/SzkoleniaPage.tsx", "c1cda25e82d6bd", "50% Rabatu na Kody = 100% Twojego Narzutu"))}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{gb(cmsText("pages/SzkoleniaPage.tsx", "40849aadf2fc56", "Proponujesz rodzicowi trening s\u0142uchowy w domu. Kupujesz kod z "))}<strong className="text-emerald-700 font-bold">{gb(cmsText("pages/SzkoleniaPage.tsx", "250adc89c6b06f", "rabatem 50% (za ~195 z\u0142)"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "9ba89f5a6da43e", ", a rodzic p\u0142aci standardowe "))}<strong className="text-foreground font-bold">{gb(cmsText("pages/SzkoleniaPage.tsx", "3f469a288cb3a8", "100% ({cena:its-etap1})"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "32c81692061f36", "."))}</p>

                  <div className="space-y-2.5 mt-auto pt-4 border-t border-border/60 text-xs text-foreground">
                    <div className="flex items-start gap-2">
                      <Repeat className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "f19c2cfbc2951d", "Druga po\u0142owa warto\u015Bci kodu trafia prosto do Twojej kieszeni"))}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Wallet className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "bc7c32c6a8dab6", "Zarabiasz pasywnie, podczas gdy dziecko \u0107wiczy w domu!"))}</span>
                    </div>
                  </div>
                </div>

                {/* WYEKSPONOWANY ZAROBEK KROK 2 (NAJMOCNIEJSZY) */}
                <div className="mt-6 pt-5 border-t-2 border-emerald-400 bg-gradient-to-br from-emerald-500 to-emerald-600 -mx-7 -mb-7 p-6 rounded-b-3xl text-white shadow-lg">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-emerald-100">{gb(cmsText("pages/SzkoleniaPage.tsx", "df5c4fd65dfccd", "Czysta mar\u017Ca na kodzie:"))}</span>
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md bg-white text-emerald-800 shadow-sm">{gb(cmsText("pages/SzkoleniaPage.tsx", "e96f58e53dec0a", "Zysk pasywny"))}</span>
                  </div>
                  <div className="text-3xl font-black text-white tracking-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "02aa973ae9b6f8", "+200 z\u0142 / pacjent"))}</div>
                  <p className="text-xs text-emerald-100 mt-1 font-medium">{gb(cmsText("pages/SzkoleniaPage.tsx", "d9fecdb7eacad1", "kupujesz za 50%, odst\u0119pujesz za 100% \u2014 bez pracy przy biurku!"))}</p>
                </div>
              </motion.div>

              {/* Krok 3 */}
              <motion.div variants={fadeInUp} className="relative rounded-3xl p-7 bg-white ring-1 ring-slate-200/80 shadow-md lift flex flex-col justify-between hover:shadow-xl transition-all">
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 font-black flex items-center justify-center text-sm shadow-sm">{gb(cmsText("pages/SzkoleniaPage.tsx", "3095a008e36bf0", "03"))}</span>
                    <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">{gb(cmsText("pages/SzkoleniaPage.tsx", "9e4a0431158dc0", "PostTest & Sta\u0142y Pacjent"))}</span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">{gb(cmsText("pages/SzkoleniaPage.tsx", "17f258525f481d", "D\u0142ugofalowa relacja zamiast jednej wizyty"))}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{gb(cmsText("pages/SzkoleniaPage.tsx", "6702479f55be51", "Dziecko trenuje w domu, a Ty masz sta\u0142y wgl\u0105d w panelu. Prowadzisz sesje kontrolne, a na koniec wykonujesz p\u0142atny "))}<strong className="text-foreground font-semibold">{gb(cmsText("pages/SzkoleniaPage.tsx", "d22d5e90c5408a", "PostTest z raportem por\u00F3wnawczym"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "a024b7bc750b6e", "."))}</p>

                  <div className="space-y-2.5 mt-auto pt-4 border-t border-border/60 text-xs text-foreground">
                    <div className="flex items-start gap-2">
                      <Trophy className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "c990d78ba90670", "Rodzic widzi czarno na bia\u0142ym spektakularne post\u0119py"))}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/>
                      <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "fd15f159d96f6d", "Zadowolony rodzic kupuje 2. etap i poleca Ci\u0119 znajomym"))}</span>
                    </div>
                  </div>
                </div>

                {/* WYEKSPONOWANY ZAROBEK KROK 3 */}
                <div className="mt-6 pt-5 border-t-2 border-amber-200 bg-gradient-to-br from-amber-50/80 via-amber-50/40 to-transparent -mx-7 -mb-7 p-6 rounded-b-3xl">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-black uppercase tracking-wider text-amber-900">{gb(cmsText("pages/SzkoleniaPage.tsx", "9c1e9aaac25970", "Kolejny zysk z PostTestu:"))}</span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-amber-600 text-white">{gb(cmsText("pages/SzkoleniaPage.tsx", "51b9bb430235f7", "Badanie kontrolne"))}</span>
                  </div>
                  <div className="text-3xl font-black text-amber-800 tracking-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "a386f2533e1386", "+150 \u2013 250 z\u0142"))}</div>
                  <p className="text-xs text-amber-950/80 mt-1 font-medium">{gb(cmsText("pages/SzkoleniaPage.tsx", "7b628cb36e203a", "badanie ko\u0144cowe z raportem post\u0119p\u00F3w + kontynuacja"))}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* WYJUSTOWANE PODSUMOWANIE FINANSOWE (RÓWNANIE ZYSKÓW Z 1 PACJENTA) */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-teal-500/10 border-2 border-emerald-400 p-6 sm:p-8 shadow-lg">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 text-center sm:text-left">
                  <div className="bg-white px-4 py-3 rounded-2xl border border-blue-200 shadow-sm">
                    <p className="text-[10px] text-muted-foreground uppercase font-black">{gb(cmsText("pages/SzkoleniaPage.tsx", "d185f19d27603b", "1. Diagnoza PreTest"))}</p>
                    <p className="text-xl font-black text-blue-700">{gb(cmsText("pages/SzkoleniaPage.tsx", "bc201166bf3697", "+200 z\u0142"))}</p>
                  </div>
                  <span className="text-2xl font-black text-emerald-600">{gb(cmsText("pages/SzkoleniaPage.tsx", "420cf1bf6a7b6d", "+"))}</span>
                  <div className="bg-white px-4 py-3 rounded-2xl border-2 border-emerald-500 shadow-sm ring-2 ring-emerald-500/20">
                    <p className="text-[10px] text-emerald-800 uppercase font-black">{gb(cmsText("pages/SzkoleniaPage.tsx", "b9142be3771224", "2. Mar\u017Ca na kodzie ITS"))}</p>
                    <p className="text-xl font-black text-emerald-600">{gb(cmsText("pages/SzkoleniaPage.tsx", "8fee8ef700d581", "+200 z\u0142"))}</p>
                  </div>
                  <span className="text-2xl font-black text-emerald-600">{gb(cmsText("pages/SzkoleniaPage.tsx", "77f311f20becee", "+"))}</span>
                  <div className="bg-white px-4 py-3 rounded-2xl border border-amber-200 shadow-sm">
                    <p className="text-[10px] text-muted-foreground uppercase font-black">{gb(cmsText("pages/SzkoleniaPage.tsx", "c099d4808092c3", "3. Badanie PostTest"))}</p>
                    <p className="text-xl font-black text-amber-700">{gb(cmsText("pages/SzkoleniaPage.tsx", "acff829b000310", "+200 z\u0142"))}</p>
                  </div>
                </div>

                <div className="text-center lg:text-right border-t lg:border-t-0 lg:border-l-2 border-emerald-300 pt-5 lg:pt-0 lg:pl-8">
                  <span className="inline-block bg-emerald-600 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-1">{gb(cmsText("pages/SzkoleniaPage.tsx", "20d9ad7a3b5b1d", "\u0141\u0105czny zysk z 1 pacjenta"))}</span>
                  <div className="text-3xl sm:text-4xl font-black text-emerald-700 tracking-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "4b552d5f380687", "ok. 600 \u2013 700 z\u0142"))}</div>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">{gb(cmsText("pages/SzkoleniaPage.tsx", "7a636226781bcb", "zamiast 120 z\u0142 za tradycyjn\u0105 jednorazow\u0105 konsultacj\u0119!"))}</p>
                </div>
              </div>
            </motion.div>

            {/* Symulacja finansowa / Podsumowanie ROI */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-primary/90 text-white p-8 lg:p-12 shadow-2xl relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                    <Sparkles className="w-3.5 h-3.5"/>{gb(cmsText("pages/SzkoleniaPage.tsx", "a106ea3e21da0f", "Prosta matematyka zwrotu z inwestycji"))}</span>
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">{gb(cmsText("pages/SzkoleniaPage.tsx", "521de007e2ccdc", "Jeden pacjent = nawet 500 \u2013 800 z\u0142 przychodu dla Twojego gabinetu"))}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{gb(cmsText("pages/SzkoleniaPage.tsx", "f6a0a862a79d4f", "Zamiast pobra\u0107 120\u2013150 z\u0142 za pojedyncz\u0105 konsultacj\u0119, wdra\u017Casz kompletny proces terapeutyczny. Przyjmuj\u0105c zaledwie "))}<strong className="text-white font-semibold">{gb(cmsText("pages/SzkoleniaPage.tsx", "894a964a311119", "2\u20133 nowych pacjent\u00F3w"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "cfb07ea7bbb7da", ", koszt szkolenia Providera zwraca Ci si\u0119 ca\u0142kowicie \u2014 a certyfikat, platforma i 50% zni\u017Cki na kody zostaj\u0105 z Tob\u0105 na zawsze. Co wi\u0119cej, "))}<strong className="text-emerald-300 font-bold">{gb(cmsText("pages/SzkoleniaPage.tsx", "4f4b21e83264c9", "sama warto\u015B\u0107 otrzymanych bonus\u00F3w przekracza koszt szkolenia!"))}</strong>
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                  <Button size="lg" className="h-14 px-8 text-base font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl border-0" asChild>
                    <a href="https://automater.pl/rest/order-viewer/buy/787759" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/SzkoleniaPage.tsx", "7980d3257b8ad4", "Zainwestuj w kurs Providera"))}<ArrowRight className="w-4 h-4 ml-2"/>
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-base font-semibold border-white/25 text-white hover:bg-white/10" onClick={() => setShowModal(true)}>{gb(cmsText("pages/SzkoleniaPage.tsx", "83d854fea292b7", "Formularz zg\u0142oszeniowy"))}</Button>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* Akademia GoBrain */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <motion.div variants={fadeInUp}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                  <BookOpen className="w-4 h-4"/>
                  <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "b74fe8e0dce4c0", "Akademia GoBrain"))}</span>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">{gb(cmsText("pages/SzkoleniaPage.tsx", "2d6078ab8a068b", "Centrum wiedzy dla specjalist\u00F3w"))}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{gb(cmsText("pages/SzkoleniaPage.tsx", "94b5805474233e", "Akademia GoBrain to wyj\u0105tkowe miejsce dost\u0119pu do specjalistycznej wiedzy pozwalaj\u0105cej poszerzy\u0107 Twoj\u0105 wiedz\u0119 i umiej\u0119tno\u015Bci do wykorzystania w codziennej praktyce terapeutycznej. Zesp\u00F3\u0142 GoBrain ma na celu przekazanie specjalistycznej wiedzy w przyst\u0119pny spos\u00F3b przez najlepszych specjalist\u00F3w."))}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">{gb(cmsText("pages/SzkoleniaPage.tsx", "1c83ab1d2c715c", "Zapraszamy do naszego Zespo\u0142u \u2014 zosta\u0144 "))}<strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "898af56ea78200", "PROVIDEREM GOBRAIN"))}</strong>{gb(cmsText("pages/SzkoleniaPage.tsx", "64792fe8fe3e5d", ". To wyj\u0105tkowa okazja, aby poszerzy\u0107 umiej\u0119tno\u015Bci i mo\u017Cliwo\u015Bci. Skorzystaj ze sprawdzonej w praktyce wiedzy popartej praktycznymi wskaz\u00F3wkami."))}</p>
                <Button asChild>
                  <Link to="/darmowe-webinary">{gb(cmsText("pages/SzkoleniaPage.tsx", "c6b8914bc0fa6c", "Darmowe webinary"))}<ExternalLink className="ml-2 w-4 h-4"/>
                  </Link>
                </Button>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4">
                {gb([
            { icon: Video, title: "Darmowe webinary", desc: "Regularne webinary prowadzone przez specjalistów GoBrain — dostępne dla wszystkich." },
            { icon: BookOpen, title: "Scenariusze i pomoce", desc: "Bogata biblioteka gotowych scenariuszy terapeutycznych i materiałów dydaktycznych." },
            { icon: Users, title: "Społeczność specjalistów", desc: "Dołącz do sieci Providerów GoBrain, dziel się doświadczeniami i poszerzaj sieć kontaktów." },
            { icon: TrendingUp, title: "Program afiliacyjny", desc: "Zarabiaj więcej jako Provider GoBrain — polecaj program i otrzymuj prowizję za każdą sprzedaż. Dodatkowe źródło dochodu dla Twojego gabinetu." },
        ].map((item, i) => (<div key={i} className="flex gap-4 p-5 rounded-2xl bg-card border border-border">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary"/>
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{gb(item.title)}</h3>
                      <p className="text-sm text-muted-foreground">{gb(item.desc)}</p>
                    </div>
                  </div>)))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Course Program */}
        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/SzkoleniaPage.tsx", "20d5d37551d63b", "Program szkolenia"))}</h2>
              <p className="text-lg text-muted-foreground">{gb(cmsText("pages/SzkoleniaPage.tsx", "6f25c89a13e6ae", "Pi\u0119\u0107 modu\u0142\u00F3w video, kt\u00F3re rozwin\u0105 Twoje kompetencje, otworz\u0105 nowe mo\u017Cliwo\u015Bci terapeutyczne."))}</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4">
              {gb([
            {
                module: "Moduł 1",
                title: "Wprowadzenie do ITS GoBrain",
                desc: "Historia metody, filozofia treningu słuchowego, prezentacja autorki — Anety Pakieły i jej doświadczeń klinicznych. Omówienie zasad systematyczności, intensywności i indywidualności programu.",
            },
            {
                module: "Moduł 2",
                title: "Podstawy teoretyczne treningu słuchowego",
                desc: "Neurobiologia słyszenia i przetwarzania słuchowego. Jak mózg przetwarza dźwięki i dlaczego trening słuchowy działa? Omówienie teorii Tomatis, Johansen i różnic z ITS GoBrain.",
            },
            {
                module: "Moduł 3",
                title: "Centralne zaburzenia przetwarzania słuchowego (CAPD)",
                desc: "Definicja CAPD, diagnozowanie, różnicowanie z ADHD i dysleksją. Jak stosować Platformę TERAPEUTA do diagnozy i monitorowania postępów.",
            },
            {
                module: "Moduł 4",
                title: "Typy kliniczne i wytyczne terapeutyczne",
                desc: "Praktyczne zastosowanie ITS GoBrain w terapii logopedycznej, pedagogicznej i psychologicznej. Scenariusze pracy z dziećmi o różnych profilach trudności. Obsługa PreTestu i PostTestu — jak przeprowadzać badania diagnostyczne i interpretować wyniki.",
            },
            {
                module: "Moduł 5",
                title: "Model biznesowy GoBrain",
                desc: "Jak zbudować dodatkowe źródło dochodu jako Provider GoBrain? Omawiamy możliwości sprzedaży kodów aktywacyjnych podopiecznym, odpłatne przeprowadzanie PreTestów i PostTestów słuchowych, rozszerzenie oferty gabinetu o profesjonalny trening słuchowy oraz budowanie długofalowych relacji z klientami w oparciu o system GoBrain.",
            },
        ].map((mod, i) => (<motion.div key={i} variants={fadeInUp} className="flex gap-6 p-6 rounded-3xl ring-1 ring-slate-200/80 bg-white shadow-sm lift hover:shadow-md transition-shadow">
                  <div className="shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex flex-col items-center justify-center">
                      <span className="text-xs text-primary font-medium leading-none">{gb(mod.module.split(" ")[0])}</span>
                      <span className="text-xl font-extrabold text-primary leading-none">{gb(mod.module.split(" ")[1])}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{gb(mod.title)}</h3>
                    <p className="text-muted-foreground leading-relaxed">{gb(mod.desc)}</p>
                  </div>
                </motion.div>)))}
            </motion.div>
          </div>
        </section>

        {/* Prowadząca szkolenie — Aneta Pakieła */}
        <section className="py-24 md:py-32 bg-slate-50/80 bg-glow overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">

            {/* Header */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
              <div className="eyebrow">
                <GraduationCap className="w-4 h-4"/>
                <span>{gb(cmsText("pages/SzkoleniaPage.tsx", "752caba7745425", "Prowadz\u0105ca szkolenia i tw\u00F3rczyni metody"))}</span>
              </div>
              <h2 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/SzkoleniaPage.tsx", "aef040eb197432", "Aneta Pakie\u0142a"))}</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{gb(cmsText("pages/SzkoleniaPage.tsx", "9417a2f88f045c", "Neurologopeda, surdologopeda, tw\u00F3rczyni metody GoBrain \u2014 osobi\u015Bcie przeprowadza szkolenia certyfikacyjne dla specjalist\u00F3w"))}</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

              {/* Photo column */}
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-2 flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="w-60 h-60 rounded-full overflow-hidden shadow-2xl border-4 border-primary/10">
                    <img src={anetaPakielaNewImg} alt="Aneta Pakieła – twórczyni metody GoBrain i prowadząca szkolenia" className="w-full h-full object-cover" style={{ objectPosition: "50% 15%", transform: "scale(1.25)", transformOrigin: "50% 15%" }} loading="lazy" decoding="async"/>
                  </div>
                  <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-2xl px-4 py-2 shadow-xl">
                    <p className="text-xs font-medium opacity-80">{gb(cmsText("pages/SzkoleniaPage.tsx", "ea2cbaaffbc063", "Do\u015Bwiadczenie"))}</p>
                    <p className="font-black text-lg">{gb(cmsText("pages/SzkoleniaPage.tsx", "fb98f6c063bfef", "20+ lat"))}</p>
                  </motion.div>
                </div>

                {/* Banner: Prowadzi szkolenia */}
                <div className="w-full rounded-2xl p-4 bg-primary/10 border border-primary/20 text-center">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{gb(cmsText("pages/SzkoleniaPage.tsx", "a5b7a1a48fd5e5", "Bezpo\u015Brednio od autorki"))}</p>
                  <p className="text-sm font-semibold text-foreground">{gb(cmsText("pages/SzkoleniaPage.tsx", "f50ec3fa990c1d", "Szkolenie prowadzone w 100% osobi\u015Bcie przez Anet\u0119 Pakie\u0142\u0119"))}</p>
                </div>

                {/* Associations */}
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="w-full space-y-3">
                  {gb([
            { label: "Polski Komitet Audiofonologii", role: "Członek Zarządu · Współpraca z prof. Tadeuszem Gałkowskim", color: "border-blue-200 bg-blue-50" },
            { label: "Warszawski Uniwersytet Medyczny", role: "Studia doktoranckie, Katedra Otolaryngologii", color: "border-green-200 bg-green-50" },
            { label: "Polskie Towarzystwo Neurologopedów", role: "Wieloletnia Przewodnicząca Zarządu", color: "border-purple-200 bg-purple-50" },
            { label: "Fundacja Usłysz Marzenia", role: "Prezes Fundacji · Praca charytatywna na rzecz dzieci z wadą słuchu i zaburzeniami neurologicznymi", color: "border-pink-200 bg-pink-50" },
            { label: "Poradnia Specjalistyczna Logomedic", role: "Dyrektor · Kierowanie zespołem specjalistów", color: "border-orange-200 bg-orange-50" },
            { label: "GoBrain Polska", role: "Dyrektor Merytoryczny · Koordynacja i nadzór merytoryczny", color: "border-teal-200 bg-teal-50" },
        ].map((assoc, i) => (<motion.div key={i} variants={fadeInUp} className={`rounded-xl p-3 border ${assoc.color}`}>
                      <p className="font-bold text-foreground text-sm">{gb(assoc.label)}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{gb(assoc.role)}</p>
                    </motion.div>)))}
                </motion.div>
              </motion.div>

              {/* Content column */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-3 space-y-8">

                {/* Titles */}
                <motion.div variants={fadeInUp}>
                  <h3 className="text-sm font-black text-muted-foreground tracking-widest uppercase mb-3">{gb(cmsText("pages/SzkoleniaPage.tsx", "b1e221f8702942", "Tytu\u0142y zawodowe"))}</h3>
                  <div className="flex flex-wrap gap-2">
                    {gb([
            "Neurologopeda",
            "Surdologopeda",
            "Pedagog specjalny",
            "Twórczyni metody GoBrain",
        ].map((t, i) => (<span key={i} className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-bold text-sm border border-primary/20">
                        {gb(t)}
                      </span>)))}
                  </div>
                </motion.div>

                {/* Certifications */}
                <motion.div variants={fadeInUp}>
                  <h3 className="text-sm font-black text-muted-foreground tracking-widest uppercase mb-3">{gb(cmsText("pages/SzkoleniaPage.tsx", "509924830c783c", "Specjalizacje"))}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {gb([
            { label: "Diagnosta CAPD", desc: "Centralne zaburzenia przetwarzania słuchowego", color: "bg-teal-50 border-teal-200 text-teal-700" },
            { label: "Integracja odruchów II st.", desc: "Zaawansowany terapeuta", color: "bg-orange-50 border-orange-200 text-orange-700" },
            { label: "Stymulacja słuchowa", desc: "Certyfikowany specjalista terapii słuchu", color: "bg-green-50 border-green-200 text-green-700" },
            { label: "Model INSITE", desc: "Certyfikowany terapeuta modelu INSITE", color: "bg-blue-50 border-blue-200 text-blue-700" },
            { label: "Wczesna interwencja", desc: "Praca terapeutyczna z dziećmi", color: "bg-pink-50 border-pink-200 text-pink-700" },
            { label: "Neurologopedia", desc: "Diagnoza i terapia neurologopedyczna", color: "bg-purple-50 border-purple-200 text-purple-700" },
        ].map((cert, i) => (<motion.div key={i} variants={fadeInUp} whileHover={{ scale: 1.02 }} className={`rounded-xl p-3 border ${cert.color} transition-all`}>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5"/>
                          <div>
                            <p className="font-bold text-sm">{gb(cert.label)}</p>
                            <p className="text-xs opacity-75 mt-0.5">{gb(cert.desc)}</p>
                          </div>
                        </div>
                      </motion.div>)))}
                  </div>
                </motion.div>

                {/* About / Quote */}
                <motion.div variants={fadeInUp} className="bg-white ring-1 ring-slate-200/80 rounded-3xl shadow-sm p-6">
                  <Quote className="w-8 h-8 text-primary/30 mb-3"/>
                  <blockquote className="text-base text-foreground leading-relaxed font-medium mb-4 space-y-3">
                    <p>{gb(cmsText("pages/SzkoleniaPage.tsx", "65a2331e291758", "GoBrain to efekt ponad 20 lat praktyki klinicznej \u2014 metoda \u0142\u0105cz\u0105ca wiedz\u0119 neurologopedyczn\u0105 z nowoczesnymi technologiami. To nie tylko trening s\u0142uchowy, lecz kompleksowe narz\u0119dzie wspieraj\u0105ce prac\u0119 terapeuty i rozw\u00F3j dziecka w domu, szkole i gabinecie."))}</p>
                    <p>{gb(cmsText("pages/SzkoleniaPage.tsx", "a574b4a51bd307", "Dedykowany dzieciom od pi\u0105tego roku \u017Cycia z deficytami uwagi s\u0142uchowej, trudno\u015Bciami w czytaniu i pisaniu, problemami z wymow\u0105 oraz zaburzeniami przetwarzania s\u0142uchowego (CAPD). Trening GoBrain stymuluje lew\u0105 p\u00F3\u0142kul\u0119, organizuje sekwencyjnie informacje i przyspiesza efekty terapeutyczne."))}</p>
                  </blockquote>
                  <div className="border-t border-border pt-4">
                    <p className="font-bold text-foreground">{gb(cmsText("pages/SzkoleniaPage.tsx", "e67b77e6a65087", "Aneta Pakie\u0142a"))}</p>
                    <p className="text-sm text-muted-foreground">{gb(cmsText("pages/SzkoleniaPage.tsx", "b787c2a2230728", "Neurologopeda, surdologopeda, tw\u00F3rczyni metody GoBrain i prowadz\u0105ca szkolenia"))}</p>
                  </div>
                </motion.div>

                {/* Key achievements */}
                <motion.div variants={fadeInUp}>
                  <h3 className="text-sm font-black text-muted-foreground tracking-widest uppercase mb-3">{gb(cmsText("pages/SzkoleniaPage.tsx", "b505e9d4df9606", "Dokonania i dzia\u0142alno\u015B\u0107 szkoleniowa"))}</h3>
                  <div className="space-y-3">
                    {gb([
            { icon: Users, text: "Osobiście przeszkoliła ponad 500 terapeutów w całej Polsce w zakresie diagnozy i terapii CAPD", color: "text-green-600 bg-green-100" },
            { icon: GraduationCap, text: "Prowadzi autorskie szkolenia certyfikacyjne dla logopedów, pedagogów i psychologów", color: "text-purple-600 bg-purple-100" },
            { icon: Brain, text: "Opracowała unikalną metodę ITS GoBrain do terapii zaburzeń przetwarzania słuchowego u dzieci", color: "text-primary bg-primary/10" },
            { icon: Activity, text: "Prowadzi badania doktoranckie na Katedrze Otolaryngologii Warszawskiego Uniwersytetu Medycznego", color: "text-orange-600 bg-orange-100" },
        ].map((ach, i) => (<div key={i} className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-lg ${ach.color} flex items-center justify-center shrink-0`}>
                          <ach.icon className="w-4 h-4"/>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed pt-1">{gb(ach.text)}</p>
                      </div>)))}
                  </div>
                </motion.div>

              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-navy text-white text-center">
          <div className="container mx-auto px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{gb(cmsText("pages/SzkoleniaPage.tsx", "a432d479cffe16", "Chcesz zosta\u0107 terapeut\u0105 GoBrain?"))}</h2>
              <p className="text-white/80 mb-10 text-lg">{gb(cmsText("pages/SzkoleniaPage.tsx", "edc957cd33f3e8", "Zapisz si\u0119 na kurs certyfikacyjny i do\u0142\u0105cz do rosn\u0105cej sieci Provider\u00F3w GoBrain w ca\u0142ej Polsce."))}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="h-14 px-8 text-base bg-white text-primary hover:bg-white/90 font-semibold" asChild>
                  <a href="https://automater.pl/rest/order-viewer/buy/787759" target="_blank" rel="noopener noreferrer">{gb(cmsText("pages/SzkoleniaPage.tsx", "db0cc0542fe687", "Zapisz si\u0119 na szkolenie"))}</a>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white text-white hover:bg-white/10" onClick={() => setShowModal(true)}>{gb(cmsText("pages/SzkoleniaPage.tsx", "8b56b3089e4cdf", "Formularz zg\u0142oszeniowy"))}</Button>
              </div>
            </motion.div>
          </div>
        </section>

      </div>


    </div>);
}
