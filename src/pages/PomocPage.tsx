import { sendForm, formDataToObject, type SendResult } from "@/lib/forms";
import FormStatus, { Honeypot } from "@/components/FormStatus";
import { useState } from "react";
import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { Phone, Mail, Facebook, MessageSquare, Send, HelpCircle, Download, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { gb } from "@/components/site/brand";
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
export default function PomocPage() {
    const [sending, setSending] = useState(false);
    const [result, setResult] = useState<SendResult | null>(null);
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="Pomoc i wsparcie techniczne – ITS GoBrain" description="Centrum pomocy ITS GoBrain. Instrukcje instalacji, FAQ i wsparcie techniczne dla użytkowników oprogramowania GoBrain." canonical="/pomoc"/>
      <div className="pt-16">

        {/* Hero */}
        <section className="py-16 md:py-28 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
              <motion.div variants={fadeInUp} className="eyebrow">
                <MessageSquare className="w-4 h-4"/>
                <span>{gb(cmsText("pages/PomocPage.tsx", "67ffea6b29dd3a", "Centrum pomocy"))}</span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">{gb(cmsText("pages/PomocPage.tsx", "7c309f4f6b70fe", "Pomoc i kontakt"))}</motion.h1>

              <motion.p variants={fadeInUp} className="text-xl text-muted-foreground">{gb(cmsText("pages/PomocPage.tsx", "d54c75b34f22e3", "Jeste\u015Bmy tu, \u017Ceby pom\u00F3c. Skontaktuj si\u0119 z nami przez telefon, e-mail lub formularz kontaktowy."))}</motion.p>
            </motion.div>
          </div>
        </section>

        {/* Contact methods + form */}
        <section className="py-16 md:py-28 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-12">

              {/* Left: Contact info */}
              <motion.div variants={fadeInUp}>
                <h2 className="text-2xl font-bold text-foreground mb-8">{gb(cmsText("pages/PomocPage.tsx", "32536220b8b725", "Dane kontaktowe"))}</h2>

                <div className="space-y-5 mb-10">
                  <a href="tel:+48608650435" className="flex items-center gap-4 p-5 rounded-3xl ring-1 ring-slate-200/80 bg-white shadow-sm lift hover:border-primary hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{gb(cmsText("pages/PomocPage.tsx", "76d902e678e892", "Telefon"))}</p>
                      <p className="font-semibold text-foreground text-lg">{gb(cmsText("pages/PomocPage.tsx", "83d60a270b12dc", "608 650 435"))}</p>
                    </div>
                  </a>
                  <a href="tel:+48572557326" className="flex items-center gap-4 p-5 rounded-3xl ring-1 ring-slate-200/80 bg-white shadow-sm lift hover:border-primary hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-5 h-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{gb(cmsText("pages/PomocPage.tsx", "4c633ba5efce74", "Telefon"))}</p>
                      <p className="font-semibold text-foreground text-lg">{gb(cmsText("pages/PomocPage.tsx", "831fd735f98f12", "572 557 326"))}</p>
                    </div>
                  </a>

                  <a href="mailto:gobrainterapeuta@gmail.com" className="flex items-center gap-4 p-5 rounded-3xl ring-1 ring-slate-200/80 bg-white shadow-sm lift hover:border-primary hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-5 h-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{gb(cmsText("pages/PomocPage.tsx", "a99d87a71be14d", "E-mail"))}</p>
                      <p className="font-semibold text-foreground">{gb(cmsText("pages/PomocPage.tsx", "3ce7a21b474b78", "gobrainterapeuta@gmail.com"))}</p>
                    </div>
                  </a>

                  <a href="https://www.facebook.com/gobrainpl" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-5 rounded-3xl ring-1 ring-slate-200/80 bg-white shadow-sm lift hover:border-primary hover:shadow-md transition-all group">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Facebook className="w-5 h-5 text-primary"/>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">{gb(cmsText("pages/PomocPage.tsx", "2c414f9b3888af", "Facebook"))}</p>
                      <p className="font-semibold text-foreground">{gb(cmsText("pages/PomocPage.tsx", "36c67a190d2e1a", "@gobrainpl"))}</p>
                    </div>
                  </a>
                </div>

                {/* Quick links */}
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="font-bold text-foreground mb-4">{gb(cmsText("pages/PomocPage.tsx", "53b39c1a65e96f", "Przydatne linki"))}</h3>
                  <div className="space-y-3">
                    {gb([
            { icon: HelpCircle, label: "Często zadawane pytania (FAQ)", href: "/pytania_faq", internal: true },
        ].map((link, i) => (link.internal ? (<Link key={i} to={link.href as string} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                          <link.icon className="w-4 h-4 shrink-0"/>
                          {gb(link.label)}
                        </Link>) : (<a key={i} href={link.href} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                          <link.icon className="w-4 h-4 shrink-0"/>
                          {gb(link.label)}
                        </a>))))}
                  </div>
                </div>
              </motion.div>

              {/* Right: Contact form */}
              <motion.div variants={fadeInUp}>
                <div className="bg-card rounded-3xl border border-border p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">{gb(cmsText("pages/PomocPage.tsx", "459953e7c7c2cf", "Formularz kontaktowy"))}</h2>

                  <form onSubmit={async (e) => { e.preventDefault(); setSending(true); const r = await sendForm("kontakt", formDataToObject(e.currentTarget)); setSending(false); setResult(r); if (r.ok) e.currentTarget.reset(); }} className="space-y-5 relative">
                    <Honeypot />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{gb(cmsText("pages/PomocPage.tsx", "82604828d0b7f4", "Imi\u0119 i nazwisko"))}</Label>
                        <Input id="name" name="name" required placeholder="Jan Kowalski"/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{gb(cmsText("pages/PomocPage.tsx", "585f2a6cfef10d", "Adres e-mail"))}</Label>
                        <Input id="email" name="email" type="email" required placeholder="jan@example.com"/>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">{gb(cmsText("pages/PomocPage.tsx", "db3373a5efb8c1", "Telefon (opcjonalnie)"))}</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="+48 123 456 789"/>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">{gb(cmsText("pages/PomocPage.tsx", "6d9cca68cf3e33", "Temat"))}</Label>
                      <Input id="subject" name="subject" placeholder="Np. Pytanie o zakup kodu aktywacyjnego"/>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">{gb(cmsText("pages/PomocPage.tsx", "dd53b65301ebdb", "Wiadomo\u015B\u0107"))}</Label>
                      <textarea id="message" name="message" required rows={5} placeholder="Opisz swoje pytanie lub problem..." className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 resize-none"/>
                    </div>

                    <p className="text-xs text-muted-foreground">{gb(cmsText("pages/PomocPage.tsx", "4f20a0474c9e17", "Twoje dane osobowe b\u0119d\u0105 przetwarzane wy\u0142\u0105cznie w celu odpowiedzi na Twoje zapytanie, zgodnie z"))}{" "}
                      <Link to="/polityka-prywatnosci" className="text-primary hover:underline">{gb(cmsText("pages/PomocPage.tsx", "115719ecd49fd2", "polityk\u0105 prywatno\u015Bci"))}</Link>{gb(cmsText("pages/PomocPage.tsx", "ee6c614a454952", "."))}</p>

                    {gb(result?.ok ? <div role="status" className="rounded-xl border border-green-300 bg-green-50 p-4 text-sm text-green-900">Dziękujemy! Wiadomość została wysłana. Potwierdzenie przyszło na Twój adres e-mail.</div> : <FormStatus result={result} />)}
                    <Button type="submit" disabled={sending} className="w-full h-12">
                      <Send className="w-4 h-4 mr-2"/>{gb(cmsText("pages/PomocPage.tsx", "0112aa30a33656", "Wy\u015Blij wiadomo\u015B\u0107"))}</Button>
                  </form>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* Technical support */}
        <section className="py-16 md:py-28 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div variants={fadeInUp} className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-bold text-foreground mb-3">{gb(cmsText("pages/PomocPage.tsx", "6af423f9872f34", "Wsparcie techniczne"))}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{gb(cmsText("pages/PomocPage.tsx", "4503414ef23cd2", "Problemy z instalacj\u0105 lub uruchomieniem programu? Napisz do nas na gobrainterapeuta@gmail.com lub zadzwo\u0144."))}</p>
                <a href="mailto:gobrainterapeuta@gmail.com" className="text-sm font-semibold text-primary hover:underline">{gb(cmsText("pages/PomocPage.tsx", "2c1d739dbd171e", "Napisz e-mail \u2192"))}</a>
              </motion.div>
              <motion.div variants={fadeInUp} className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-bold text-foreground mb-3">{gb(cmsText("pages/PomocPage.tsx", "2e027b14bb9acd", "Problem z kodem aktywacyjnym?"))}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{gb(cmsText("pages/PomocPage.tsx", "15a3f3e7706b2e", "Je\u015Bli kod aktywacyjny nie dzia\u0142a, skontaktuj si\u0119 ze sprzedawc\u0105 \u2014 kliknij opcj\u0119 kontaktu ze sprzedawc\u0105 po zakupie."))}</p>
                <a href="mailto:gobrainterapeuta@gmail.com?subject=Problem z kodem aktywacyjnym" className="text-sm font-semibold text-primary hover:underline">{gb(cmsText("pages/PomocPage.tsx", "62a39bade449bd", "Skontaktuj si\u0119 \u2192"))}</a>
              </motion.div>
              <motion.div variants={fadeInUp} className="bg-background rounded-2xl border border-border p-6">
                <h3 className="font-bold text-foreground mb-3">{gb(cmsText("pages/PomocPage.tsx", "8c1eccb452a9fc", "Pytania o program"))}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{gb(cmsText("pages/PomocPage.tsx", "fcabdaf0e80fdf", "Sprawd\u017A nasze FAQ \u2014 odpowiedzi na najcz\u0119\u015Bciej zadawane pytania dotycz\u0105ce program\u00F3w ITS GoBrain."))}</p>
                <Link to="/pytania_faq" className="text-sm font-semibold text-primary hover:underline">{gb(cmsText("pages/PomocPage.tsx", "a68fedaa8b1cf9", "Przejd\u017A do FAQ \u2192"))}</Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

      </div>
    </div>);
}
