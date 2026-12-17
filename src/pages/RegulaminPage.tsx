import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import { gb } from "@/components/site/brand";
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const Section = ({ title, children }: {
    title: string;
    children: React.ReactNode;
}) => (<motion.section variants={fadeInUp} className="mb-10">
    <h2 className="text-xl font-bold text-foreground mb-3">{gb(title)}</h2>
    <div className="text-sm text-muted-foreground leading-relaxed space-y-3">{gb(children)}</div>
  </motion.section>);
export default function RegulaminPage() {
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="Regulamin zakupu i użytkowania aplikacji — ITS GoBrain" description="Regulamin serwisu gobrain.pl i oprogramowania ITS GoBrain. Warunki licencji, płatności, dostawy i reklamacji." canonical="/regulamin"/>
      <div className="pt-16">
        <section className="py-12 md:py-16 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                <FileText className="w-7 h-7 text-primary"/>
              </div>
              <h1 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/RegulaminPage.tsx", "1127a329e30d5e", "Regulamin zakupu i u\u017Cytkowania aplikacji"))}</h1>
              <p className="text-muted-foreground text-base max-w-xl mx-auto">{gb(cmsText("pages/RegulaminPage.tsx", "955b721f2c6ac0", "Ostatnia aktualizacja: lipiec 2026"))}</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <motion.div className="container mx-auto px-4 max-w-3xl" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
            <Section title="I. Postanowienia ogólne">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "4ef572c3a08bfc", "1. Serwis z programami edukacyjnymi dla dzieci "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "6118242c9665ee", "GoBrain.pl"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "4e4b926dd247b3", "(zwany dalej \u201ESerwisem\u201D lub \u201ESklepem\u201D) dzia\u0142a pod adresem "))}<a href="https://gobrain.pl/" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminPage.tsx", "c043974bc82d7c", "www.gobrain.pl"))}</a>{gb(cmsText("pages/RegulaminPage.tsx", "e14188e12eaa68", "i prowadzony jest przez "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "3028745e7b9115", "Logomedic"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "63c46f68c13cd3", ", ul. Sienna 75, Warszawa, NIP 7621130122, REGON 146658781, zwany dalej \u201EOperatorem\u201D lub \u201ESprzedawc\u0105\u201D."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "cd15d946423479", "2. Regulamin okre\u015Bla zasady: korzystania z Serwisu, zakupu i dost\u0119pu do tre\u015Bci cyfrowych, szkole\u0144 i us\u0142ug online, \u015Bwiadczenia us\u0142ug drog\u0105 elektroniczn\u0105 oraz przetwarzania danych osobowych U\u017Cytkownik\u00F3w i dzieci."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "bbb1924835c072", "3. Korzystanie z Serwisu oznacza akceptacj\u0119 Regulaminu oraz Polityki Prywatno\u015Bci i Cookies."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "486f0eb96bd8d0", "4. Serwis kierowany jest zar\u00F3wno do U\u017Cytkownik\u00F3w pe\u0142noletnich (B2C i B2B), jak i do dzieci w wieku 4\u201312 lat, korzystaj\u0105cych "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "6a1a4d34b1d06c", "wy\u0142\u0105cznie pod nadzorem rodzica lub opiekuna"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "ec7f3bb0443e40", "."))}</p>
            </Section>

            <Section title="II. Definicje">
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong>{gb(cmsText("pages/RegulaminPage.tsx", "87852e9c4c7d05", "U\u017Cytkownik/Klient"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "27cc14f54674d5", "\u2014 osoba fizyczna pe\u0142noletnia, osoba prawna lub jednostka organizacyjna nieposiadaj\u0105ca osobowo\u015Bci prawnej, korzystaj\u0105ca z Serwisu lub dokonuj\u0105ca zakupu."))}</li>
                <li><strong>{gb(cmsText("pages/RegulaminPage.tsx", "2366b1191b4ec6", "Dziecko"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "762724f78012f2", "\u2014 osoba w wieku 4\u201312 lat korzystaj\u0105ca z tre\u015Bci cyfrowych za zgod\u0105 i pod nadzorem rodzica/opiekuna."))}</li>
                <li><strong>{gb(cmsText("pages/RegulaminPage.tsx", "8dd3c93b186fed", "Konto Klienta"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "a080a380bf0cd0", "\u2014 spersonalizowany panel dost\u0119pny po rejestracji."))}</li>
                <li><strong>{gb(cmsText("pages/RegulaminPage.tsx", "869c5ecedae09d", "Tre\u015Bci cyfrowe"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "7b6180021e8b1e", "\u2014 gry, zabawy, aplikacje, programy edukacyjne i materia\u0142y dost\u0119pne online lub do pobrania."))}</li>
                <li><strong>{gb(cmsText("pages/RegulaminPage.tsx", "7e94a1b34710e4", "Produkty"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "279fa0c6028127", "\u2014 tre\u015Bci cyfrowe, szkolenia online, pakiety edukacyjne, dost\u0119p do Platformy Terapeuty."))}</li>
                <li><strong>{gb(cmsText("pages/RegulaminPage.tsx", "9d712ac2439bfe", "Provider"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "10f7bb7948c1ac", "\u2014 osoba lub instytucja przeszkolona przez GoBrain, posiadaj\u0105ca certyfikat i indywidualny kod dost\u0119pu."))}</li>
              </ul>
            </Section>

            <Section title="III. Charakter programu i zastrzeżenie medyczne">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "6c94a81626de72", "1. Programy GoBrain wspieraj\u0105 rozw\u00F3j funkcji poznawczych dzieci (pami\u0119\u0107, uwaga, koncentracja, przetwarzanie s\u0142uchowe)."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "5b5fc51175ee2c", "2. Programy "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "3fd93cd66252a2", "nie s\u0105 wyrobem medycznym"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "a9b311bb32bfc7", ", nie stanowi\u0105 diagnozy ani terapii i "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "55a5f90b95de5b", "nie zast\u0119puj\u0105 konsultacji z lekarzem, psychologiem ani logoped\u0105"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "ba28f2bfda248d", "."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "3295e91a12d610", "3. Efekty stosowania programu s\u0105 "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "54e2ea45a27f41", "indywidualne"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "64ca2caacf8fcc", "i zale\u017C\u0105 od wieku, stanu zdrowia, regularno\u015Bci treningu oraz nadzoru osoby doros\u0142ej."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "a49df93b66a22e", "4. Operator nie odpowiada za skutki stosowania programu w celach terapeutycznych ani za decyzje edukacyjne lub zdrowotne U\u017Cytkownik\u00F3w."))}</p>
            </Section>

            <Section title="IV. Wymagania techniczne">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "1fdaf1ff004ec4", "1. Do korzystania z Serwisu wymagany jest dost\u0119p do Internetu oraz aktualna przegl\u0105darka internetowa."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "ba0394becb52b7", "2. Niekt\u00F3re tre\u015Bci mog\u0105 wymaga\u0107 instalacji oprogramowania (np. Java, JavaScript)."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "ad750fe4731f0d", "3. Koszty dost\u0119pu do Internetu ponosi U\u017Cytkownik."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "304f47db95c00a", "4. Operator nie odpowiada za problemy techniczne wynikaj\u0105ce z niew\u0142a\u015Bciwego sprz\u0119tu lub konfiguracji U\u017Cytkownika."))}</p>
            </Section>

            <Section title="V. Zakupy i realizacja zamówień">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "316d81887ec508", "1. Zam\u00F3wienia sk\u0142adane s\u0105 wy\u0142\u0105cznie przez stron\u0119 "))}<a href="https://gobrain.pl/" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminPage.tsx", "b9650df6bf81a1", "www.gobrain.pl"))}</a>{gb(cmsText("pages/RegulaminPage.tsx", "51cc9ca90f9188", "."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "093c6a330ae618", "2. Zawarcie umowy nast\u0119puje w momencie potwierdzenia zam\u00F3wienia i zaksi\u0119gowania p\u0142atno\u015Bci."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "974ae495569bde", "3. W przypadku tre\u015Bci cyfrowych dost\u0119p udost\u0119pniany jest natychmiast po zaksi\u0119gowaniu p\u0142atno\u015Bci."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "7309c68882d0d2", "4. W przypadku szkole\u0144 online i Platformy Terapeuty dost\u0119p przyznawany jest zgodnie z opisem produktu."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "05be5d8a8cff7d", "5. Klient otrzymuje dokument sprzeda\u017Cy (paragon lub faktura VAT) drog\u0105 elektroniczn\u0105."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "51867c9fa09768", "6. Operator mo\u017Ce anulowa\u0107 zam\u00F3wienie w przypadku nieop\u0142acenia go w ci\u0105gu 30 dni."))}</p>
            </Section>

            <Section title="VI. Ceny i płatności">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "3dd975137fb5ef", "1. Ceny wyra\u017Cone w PLN, zawieraj\u0105 VAT i obowi\u0105zuj\u0105 w momencie sk\u0142adania zam\u00F3wienia."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "8065fd059caeb9", "2. Operator zastrzega prawo do zmiany cen, oferty i warunk\u00F3w sprzeda\u017Cy."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "4d5e48c31c98c1", "3. Formy p\u0142atno\u015Bci: przelew bankowy, p\u0142atno\u015B\u0107 online (Przelewy24, karta)."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "8f3746115e068c", "4. Dost\u0119p do tre\u015Bci cyfrowych uruchamiany jest dopiero po op\u0142aceniu zam\u00F3wienia i za zgod\u0105 U\u017Cytkownika przed up\u0142ywem 14 dni od zawarcia umowy."))}</p>
            </Section>

            <Section title="VII. Prawo odstąpienia od umowy">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "8e81a213df03c5", "1. Zgodnie z art. 38 pkt 13 ustawy o prawach konsumenta konsument "))}<strong>{gb(cmsText("pages/RegulaminPage.tsx", "f9ce5fd5e11fbe", "traci prawo odst\u0105pienia"))}</strong>{gb(cmsText("pages/RegulaminPage.tsx", "52d11a9295109b", "od umowy w przypadku tre\u015Bci cyfrowych dostarczanych natychmiast po zakupie, je\u015Bli rozpocz\u0119cie \u015Bwiadczenia nast\u0105pi\u0142o za wyra\u017An\u0105 zgod\u0105 konsumenta oraz zosta\u0142 poinformowany o utracie prawa odst\u0105pienia."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "b5c90a8d7e653e", "2. U\u017Cytkownik potwierdza zgod\u0119 przed finalizacj\u0105 zakupu (checkbox lub trwa\u0142e potwierdzenie online)."))}</p>
            </Section>

            <Section title="VIII. Reklamacje">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "fa184cc557022b", "1. Reklamacje dotycz\u0105: niezgodno\u015Bci produktu z opisem lub wad i b\u0142\u0119d\u00F3w uniemo\u017Cliwiaj\u0105cych korzystanie z tre\u015Bci cyfrowej."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "f50d47dbfc0540", "2. Sk\u0142ada si\u0119 je pisemnie lub mailowo na adres: "))}<a href="mailto:kontakt@gobrain.pl" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminPage.tsx", "e4aae0f7b70bfb", "kontakt@gobrain.pl"))}</a>{gb(cmsText("pages/RegulaminPage.tsx", "c51fae7843592e", ", z podaniem: imienia i nazwiska, numeru zam\u00F3wienia, opisu wady i daty jej wykrycia."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "ae6afcda45f3d3", "3. Reklamacje rozpatrywane s\u0105 w ci\u0105gu 14 dni roboczych."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "94091b850ca9c7", "4. Operator mo\u017Ce: naprawi\u0107 tre\u015B\u0107, udzieli\u0107 wsparcia technicznego lub zaproponowa\u0107 inne rozwi\u0105zanie."))}</p>
            </Section>

            <Section title="IX. Odpowiedzialność">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "eb878b9687e3b4", "1. Operator nie ponosi odpowiedzialno\u015Bci za: brak efekt\u00F3w treningu lub decyzje terapeutyczne, dzia\u0142ania dziecka bez nadzoru, utrat\u0119 danych, b\u0142\u0119dy sprz\u0119tu lub ingerencj\u0119 os\u00F3b trzecich."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "064367860e26e1", "2. U\u017Cytkownik zobowi\u0105zuje si\u0119 korzysta\u0107 z us\u0142ug zgodnie z Regulaminem i prawem."))}</p>
            </Section>

            <Section title="X. Prawa własności intelektualnej">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "0a1127d5e582ec", "1. Wszystkie prawa do Serwisu i tre\u015Bci cyfrowych przys\u0142uguj\u0105 Operatorowi lub Poddostawcom."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "d4665e0e9a12e9", "2. U\u017Cytkownik otrzymuje niewy\u0142\u0105czn\u0105 licencj\u0119 na korzystanie z tre\u015Bci."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "5ee3028acfde3f", "3. Zabronione: kopiowanie, udost\u0119pnianie, odsprzeda\u017C lub wynajem."))}</p>
            </Section>

            <Section title="XI. Ochrona danych osobowych">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "52d8585eb2e507", "1. Administratorem danych osobowych jest Logomedic, ul. Sienna 75, Warszawa."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "2470e94c1c9033", "2. Dane dzieci przetwarzane s\u0105 wy\u0142\u0105cznie za zgod\u0105 rodzica/opiekuna."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "08706bac2d161e", "3. Dane przetwarzane s\u0105 w celu realizacji umowy i obs\u0142ugi konta."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "4f3e96d6febcbb", "4. U\u017Cytkownik ma prawo: dost\u0119pu, korekty, usuni\u0119cia danych, ograniczenia przetwarzania, cofni\u0119cia zgody, wniesienia skargi do Prezesa UODO."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "1840ff1f691dd5", "5. Szczeg\u00F3\u0142y przetwarzania danych i cookies opisane s\u0105 w Polityce Prywatno\u015Bci i Polityce Cookies."))}</p>
            </Section>

            <Section title="XII. Providerzy GoBrain">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "4082a94a777707", "1. Osoby lub instytucje przeszkolone przez GoBrain otrzymuj\u0105 certyfikat i indywidualny kod Provider."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "7da38d6f901771", "2. Providerzy mog\u0105 korzysta\u0107 z rabatu na tre\u015Bci cyfrowe zgodnie z regulaminem programu szkoleniowego."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "94bd00b5ccc842", "3. Operator nie ponosi odpowiedzialno\u015Bci za dzia\u0142ania Provider\u00F3w wobec podopiecznych."))}</p>
            </Section>

            <Section title="XIII. Zmiany regulaminu">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "1c49d50a9947a2", "1. Operator zastrzega sobie prawo do zmiany Regulaminu."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "2cac9a8d1ab895", "2. Zmiany obowi\u0105zuj\u0105 od daty publikacji na stronie Sklepu."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "2dfdac173b2ad9", "3. Zam\u00F3wienia z\u0142o\u017Cone przed zmian\u0105 realizowane s\u0105 na warunkach obowi\u0105zuj\u0105cych w dniu zam\u00F3wienia."))}</p>
            </Section>

            <Section title="XIV. Postanowienia końcowe">
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "4dfea97523a73d", "1. W sprawach nieuregulowanych regulaminem stosuje si\u0119 przepisy prawa polskiego i prawa UE."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "77a37764b48b0c", "2. Spory rozstrzygane b\u0119d\u0105 przez s\u0105d w\u0142a\u015Bciwy dla siedziby Operatora lub zgodnie z przepisami w\u0142a\u015Bciwymi dla U\u017Cytkownika."))}</p>
              <p>{gb(cmsText("pages/RegulaminPage.tsx", "9a0e61f34eef00", "3. Regulamin wchodzi w \u017Cycie z dniem publikacji i zast\u0119puje wcze\u015Bniejsze wersje."))}</p>
            </Section>

            <div className="mt-12 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">{gb(cmsText("pages/RegulaminPage.tsx", "73128103b0d8cb", "Pytania dotycz\u0105ce regulaminu lub zam\u00F3wie\u0144?"))}</p>
              <Link to="/pomoc" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/RegulaminPage.tsx", "1d3ed1a7a2c99e", "Centrum pomocy"))}</Link>
              <span className="text-muted-foreground mx-3 text-sm">{gb(cmsText("pages/RegulaminPage.tsx", "1e1fee8ac9b236", "lub"))}</span>
              <Link to="/polityka-prywatnosci" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/RegulaminPage.tsx", "6638e1c5df50d0", "Polityka prywatno\u015Bci"))}</Link>
            </div>
          </motion.div>
        </section>
      </div>
    </div>);
}
