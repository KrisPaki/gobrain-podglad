import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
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
export default function PolitykaPrywatnosciPage() {
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="Polityka prywatności — ITS GoBrain" description="Polityka prywatności serwisu gobrain.pl. Dowiedz się, jakie dane osobowe zbieramy, jak je chronimy i jakie prawa Ci przysługują." canonical="/polityka-prywatnosci"/>
      <div className="pt-16">
        <section className="py-12 md:py-16 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                <Shield className="w-7 h-7 text-primary"/>
              </div>
              <h1 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "db947b20aa6c26", "Polityka prywatno\u015Bci"))}</h1>
              <p className="text-muted-foreground text-base max-w-xl mx-auto">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "11faf41ca26ebe", "Ostatnia aktualizacja: lipiec 2026"))}</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <motion.div className="container mx-auto px-4 max-w-3xl" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
            <Section title="A. Wprowadzenie">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "bfc27e3fd8ea33", "Prywatno\u015B\u0107 odwiedzaj\u0105cych nasz\u0105 stron\u0119 internetow\u0105 jest dla nas bardzo wa\u017Cna i dok\u0142adamy wszelkich stara\u0144, aby j\u0105 chroni\u0107. Niniejsza polityka wyja\u015Bnia, co robimy z Twoimi danymi osobowymi."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "1a74937e152615", "Zgoda na korzystanie z plik\u00F3w cookie zgodnie z warunkami niniejszej polityki podczas pierwszej visiity na naszej stronie pozwala nam na korzystanie z plik\u00F3w cookie przy ka\u017Cdej kolejnej wizycie na naszej stronie."))}</p>
            </Section>

            <Section title="B. Zbieranie danych osobowych">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "874a95d3c3c8ab", "Nast\u0119puj\u0105ce rodzaje danych osobowych mog\u0105 by\u0107 gromadzone, przechowywane i wykorzystywane:"))}</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "b74d4de9c4eed7", "informacje o komputerze, w tym adres IP, lokalizacja geograficzna, typ i wersja przegl\u0105darki oraz system operacyjny;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "746c46acc098bb", "informacje o Twoich wizytach i korzystaniu z tej witryny, w tym \u017Ar\u00F3d\u0142o odes\u0142a\u0144, d\u0142ugo\u015B\u0107 wizyty, wy\u015Bwietlenia stron i \u015Bcie\u017Cki nawigacji w witrynie;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "2f1d6825253641", "informacje, takie jak adres e-mail, kt\u00F3re podajesz podczas rejestracji w naszej witrynie internetowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "499896429ad642", "informacje wprowadzane podczas tworzenia profilu w naszej witrynie \u2014 na przyk\u0142ad imi\u0119 i nazwisko, zdj\u0119cia profilowe, p\u0142e\u0107, data urodzin, status zwi\u0105zku, zainteresowania i hobby, dane edukacyjne i dane dotycz\u0105ce zatrudnienia;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "fd3e5a8e11fbe5", "informacje, takie jak imi\u0119 i nazwisko oraz adres e-mail, kt\u00F3re podajesz w celu skonfigurowania subskrypcji naszych e-maili lub biuletyn\u00F3w;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "ec272e7cf3d069", "informacje wprowadzane podczas korzystania z us\u0142ug na naszej stronie internetowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "3660763c99f9d2", "informacje, kt\u00F3re s\u0105 generowane podczas korzystania z naszej strony internetowej, w tym kiedy, jak cz\u0119sto i w jakich okoliczno\u015Bciach z niej korzystasz;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "b5b572650585eb", "informacje dotycz\u0105ce wszystkiego, co kupujesz, us\u0142ug, z kt\u00F3rych korzystasz lub transakcji dokonywanych za po\u015Brednictwem naszej strony internetowej, w tym imi\u0119 i nazwisko, adres, numer telefonu, adres e-mail i dane karty kredytowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "1c987dad933fe3", "informacje publikowane na naszej stronie internetowej z zamiarem opublikowania ich w Internecie, w tym nazwa u\u017Cytkownika, zdj\u0119cia profilowe i tre\u015B\u0107 umieszczanych post\u00F3w;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "282a106e86dc60", "informacje zawarte we wszelkiej korespondencji przesy\u0142anej do nas e-mailem lub za po\u015Brednictwem naszej strony internetowej, w tym tre\u015Bci komunikacyjne i metadane;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "7d6d7babcb96d0", "wszelkie inne dane osobowe, kt\u00F3re nam przesy\u0142asz."))}</li>
              </ul>
              <p className="mt-4">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "e8bab60a6241a6", "Zanim ujawnisz nam dane osobowe innej osoby, musisz uzyska\u0107 zgod\u0119 tej osoby na ujawnienie i przetwarzanie tych danych osobowych zgodnie z niniejszymi zasadami."))}</p>
            </Section>

            <Section title="C. Korzystanie z Twoich danych osobowych">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "4a62318b3a24d2", "Dane osobowe przes\u0142ane do nas za po\u015Brednictwem naszej strony internetowej b\u0119d\u0105 wykorzystywane do cel\u00F3w okre\u015Blonych w niniejszej polityce lub na odpowiednich stronach witryny. Mo\u017Cemy wykorzystywa\u0107 Twoje dane osobowe do celu:"))}</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "2ea159b61d7134", "administrowania nasz\u0105 stron\u0105 internetow\u0105 i biznesem;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "baf9c8523b8d61", "personalizowania naszej strony internetowej dla Ciebie;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "53706b86d6bda9", "umo\u017Cliwienia korzystania z us\u0142ug dost\u0119pnych na naszej stronie internetowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "e07fcb4c7def59", "wysy\u0142ania towar\u00F3w zakupionych za po\u015Brednictwem naszej strony internetowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "2ff79ba92dfe48", "\u015Bwiadczenia us\u0142ug zakupionych za po\u015Brednictwem naszej strony internetowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "f5a84885b95805", "wysy\u0142ania do ciebie wyci\u0105g\u00F3w, faktur i przypomnie\u0144 o p\u0142atno\u015Bciach oraz odbioru p\u0142atno\u015Bci od Ciebie;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "55f69d2feb0e7e", "przesy\u0142ania niemarketingowej komunikacji handlowej;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "370801175eb528", "wysy\u0142ania powiadomie\u0144 e-mail, o kt\u00F3re prosi\u0142e\u015B;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "4c78c9ea2803c9", "wysy\u0142ania naszego newslettera e-mail, je\u015Bli o to poprosi\u0142e\u015B (mo\u017Cesz nas w ka\u017Cdej chwili poinformowa\u0107, je\u015Bli nie chcesz ju\u017C otrzymywa\u0107 newslettera);"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "8cad5f86eb0dc3", "przesy\u0142ania informacji marketingowych dotycz\u0105cych naszej dzia\u0142alno\u015Bci lub aktywno\u015Bci starannie wybranych stron trzecich, kt\u00F3re naszym zdaniem mog\u0105 Ci\u0119 zainteresowa\u0107, poczt\u0105 lub, je\u015Bli wyrazi\u0142e\u015B na to zgod\u0119, poczt\u0105 elektroniczn\u0105 lub podobn\u0105 technologi\u0105 (mo\u017Cesz nas o tym poinformowa\u0107 w dowolnym momencie, je\u015Bli nie chcesz ju\u017C otrzymywa\u0107 komunikat\u00F3w marketingowych);"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "6a5c385965afbe", "dostarczania stronom trzecim informacji statystycznych o naszym u\u017Cytkownikach (ale te osoby trzecie nie b\u0119d\u0105 w stanie zidentyfikowa\u0107 \u017Cadnego konkretnego u\u017Cytkownika na podstawie tych informacji);"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "0e85781205fb59", "zajmowania si\u0119 zapytaniami i skargami sk\u0142adanymi przez Ciebie lub dotycz\u0105cymi Ciebie w zwi\u0105zku z nasz\u0105 witryn\u0105;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "7e62275d889b41", "zapewnienia bezpiecze\u0144stwa naszej strony internetowej i zapobieganie oszustwom;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "b2af4a472e68ae", "weryfikacji zgodno\u015Bci z warunkami korzystania z naszej strony internetowej (w tym monitorowanie prywatnych wiadomo\u015Bci wysy\u0142anych za po\u015Brednictwem naszej prywatnej us\u0142ugi przesy\u0142ania wiadomo\u015Bci); i"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "905e5e7ad602e7", "innych zastosowa\u0144."))}</li>
              </ul>
              <p className="mt-4">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "6e1750216e873d", "Je\u015Bli prze\u015Blesz dane osobowe do publikacji w naszej witrynie, opublikujemy je i wykorzystamy w inny spos\u00F3b zgodnie z udzielon\u0105 nam licencj\u0105. Twoje ustawienia prywatno\u015Bci mog\u0105 by\u0107 wykorzystane do ograniczenia publikacji Twoich informacji na naszej stronie internetowej i mog\u0105 by\u0107 dostosowane za pomoc\u0105 kontroli prywatno\u015Bci na stronie. Nie b\u0119dziemy bez Twojej wyra\u017Anej zgody przekazywa\u0107 danych osobowych stronom trzecim w celach marketingu bezpo\u015Bredniego."))}</p>
            </Section>

            <Section title="D. Ujawnianie danych osobowych">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "9dc260fdeb0099", "Mo\u017Cemy ujawnia\u0107 dane osobowe u\u017Cytkownika wszelkim naszym pracownikom, cz\u0142onkom kadry kierowniczej, przedstawicielom, dostawcom lub podwykonawcom, o ile jest to niezb\u0119dne do cel\u00F3w okre\u015Blonych w niniejszych \u201EZasadach ochrony prywatno\u015Bci\u201D."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "fdecdd2faf7e02", "Mo\u017Cemy ujawnia\u0107 dane osobowe wszelkim cz\u0142onkom naszej grupy sp\u00F3\u0142ek (tzn. sp\u00F3\u0142kom zale\u017Cnym, g\u0142\u00F3wnej sp\u00F3\u0142ce holdingowej i jej sp\u00F3\u0142kom zale\u017Cnym), o ile jest to niezb\u0119dne do cel\u00F3w okre\u015Blonych w niniejszych \u201EZasadach ochrony prywatno\u015Bci\u201D."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "a300fa30b1816b", "Mo\u017Cemy ujawnia\u0107 Twoje dane osobowe:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "1fe33f662062b9", "w zakresie, w jakim jest to wymagane przepisami prawa;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "11aaa9229869f1", "w zwi\u0105zku z trwaj\u0105cymi lub potencjalnymi post\u0119powaniami prawnymi;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "b786ef40aa03e5", "w celu ustanowienia, wyegzekwowania lub obrony naszych praw (wliczaj\u0105c w to udost\u0119pnienie informacji innym podmiotom w celu przeciwdzia\u0142ania oszustwom);"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "d7a1809d159253", "nabywcy (lub potencjalnemu nabywcy) jakiejkolwiek dzia\u0142alno\u015Bci lub aktyw\u00F3w, kt\u00F3re sprzedajemy (lub rozwa\u017Camy); i"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "7129d5c76f6825", "wszelkim osobom, kt\u00F3re wedle naszej zasadnej opinii mog\u0105 wyst\u0105pi\u0107 do s\u0105du lub innego w\u0142a\u015Bciwego organu o ujawnienie takich danych osobowych, je\u015Bli wedle zasadnej rozs\u0105dnej opinii, istnieje du\u017Ce prawdopodobie\u0144stwo, \u017Ce taki s\u0105d lub organ naka\u017Ce ujawnienie takich danych osobowych."))}</li>
              </ul>
              <p className="mt-4">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "4a743a8ecfabb0", "Z wyj\u0105tkiem postanowie\u0144 zawartych w ninzych \u201EZasadach ochrony prywatno\u015Bci\u201D nie b\u0119dziemy udost\u0119pnia\u0107 osobom trzecim informacji dotycz\u0105cych u\u017Cytkownika."))}</p>
            </Section>

            <Section title="E. Międzynarodowe transfery danych">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "2b38020266bfc1", "1. Informacje, kt\u00F3re gromadzimy mog\u0105 by\u0107 przechowywane i przetwarzane w ka\u017Cdym z kraj\u00F3w, w kt\u00F3rym prowadzimy dzia\u0142alno\u015B\u0107 i mog\u0105 by\u0107 przesy\u0142ane pomi\u0119dzy tymi krajami w celu umo\u017Cliwienia wykorzystania informacji zgodnie z niniejszymi \u201EZasadach ochrony prywatno\u015Bci\u201D."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "359a3e66629b36", "2. Informacje, kt\u00F3re zbieramy, mog\u0105 by\u0107 przekazywane do kraj\u00F3w, kt\u00F3re nie maj\u0105 przepis\u00F3w o ochronie danych r\u00F3wnowa\u017Cnych z obowi\u0105zuj\u0105cymi w Europejskim Obszarze Gospodarczym."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "64867711ed9410", "3. Dane osobowe, kt\u00F3re publikujesz na naszej stronie internetowej lub przesy\u0142asz do publikacji na naszej stronie internetowej, mog\u0105 by\u0107 dost\u0119pne za po\u015Brednictwem Internetu na ca\u0142ym \u015Bwiecie. Nie mo\u017Cemy zapobiec wykorzystywaniu lub niew\u0142a\u015Bciwemu wykorzystaniu takich informacji przez inne osoby."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "f43dfd60109f89", "4. Wyra\u017Anie zgadzasz si\u0119 na przekazywanie danych osobowych opisanych w tej sekcji E."))}</p>
            </Section>

            <Section title="F. Zachowywanie danych osobowych">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "e302d20f8f5890", "1. W niniejszej Sekcji F okre\u015Blili\u015Bmy nasze zasady i procedury dotycz\u0105ce zatrzymywania danych, kt\u00F3re maj\u0105 na celu zapewnienie przestrzegania naszych zobowi\u0105za\u0144 prawnych w zakresie zachowywania i usuwania danych osobowych."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "5b9f281b010db7", "2. Dane osobowe, kt\u00F3re przetwarzamy w dowolnym celu lub celach, nie b\u0119d\u0105 przechowywane d\u0142u\u017Cej ni\u017C jest to konieczne do tego celu lub tych cel\u00F3w. Dane osobowe s\u0105 usuwane w terminie okre\u015Blonym przepisami prawa lub po wycofaniu zgody u\u017Cytkownika."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "40a3570cdb3aa1", "3. Niezale\u017Cnie od innych postanowie\u0144 niniejszej sekcji F zachowamy dokumenty (w tym dokumenty elektroniczne) zawieraj\u0105ce dane osobowe:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "d814b49db5b1e7", "w zakresie, w jakim jest to wymagane przepisami prawa;"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "8117c35e32c662", "je\u015Bli uwa\u017Camy, \u017Ce dokumenty mog\u0105 mie\u0107 znaczenie dla wszelkich tocz\u0105cych si\u0119 lub przysz\u0142ych post\u0119powa\u0144 s\u0105dowych; i"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "88f6e7722aec48", "w celu ustanowienia, wyegzekwowania lub obrony naszych praw (wliczaj\u0105c w to udost\u0119pnienie informacji innym podmiotom w celu przeciwdzia\u0142ania oszustwom)."))}</li>
              </ul>
            </Section>

            <Section title="G. Bezpieczeństwo danych osobowych">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "6e6f2110b307fc", "1. Podejmiemy zasadne techniczne i organizacyjne \u015Brodki ostro\u017Cno\u015Bci w celu przeciwdzia\u0142ania utracie, nadu\u017Cyciu lub zmianie danych osobowych u\u017Cytkownika."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "692bc73862d7f5", "2. B\u0119dziemy przechowywa\u0107 wszystkie dane osobowe, kt\u00F3re podasz na naszych bezpiecznych serwerach (chronionych has\u0142em i zapor\u0105)."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "de955fd1f08396", "3. Wszystkie elektroniczne transakcje finansowe zawierane za po\u015Brednictwem naszej strony internetowej b\u0119d\u0105 chronione technologi\u0105 szyfrowania."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "95843a4f4fbcc0", "4. U\u017Cytkownik przyjmuje do wiadomo\u015Bci, \u017Ce transmisja informacji przez Internet jest potencjalnie niebezpieczna i bezpiecze\u0144stwo przes\u0142anych w ten spos\u00F3b danych nie jest gwarantowane."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "f2005a376fbfdd", "5. Jeste\u015B odpowiedzialny za zachowanie poufno\u015Bci has\u0142a u\u017Cywanego do uzyskania dost\u0119pu do naszej strony internetowej; nie poprosimy Ci\u0119 o podanie has\u0142a (z wyj\u0105tkiem sytuacji, gdy logujesz si\u0119 na naszej stronie internetowej)."))}</p>
            </Section>

            <Section title="H. Nowelizacje">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "ee9d64a5a18bcf", "Niniejsze zasady mog\u0105 by\u0107 okresowo aktualizowane poprzez zamieszczenie w naszej witrynie ich nowej wersji. Nale\u017Cy od czasu do czasu sprawdza\u0107 t\u0119 stron\u0119, aby upewni\u0107 si\u0119, \u017Ce rozumiesz wszelkie zmiany w tych zasadach. Mo\u017Cemy powiadomi\u0107 Ci\u0119 o zmianach w niniejszej polityce za po\u015Brednictwem poczty elektronicznej lub prywatnego systemu przesy\u0142ania wiadomo\u015Bci na naszej stronie internetowej."))}</p>
            </Section>

            <Section title="I. Twoje prawa">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "630c6589798db9", "U\u017Cytkownik mo\u017Ce za\u017C\u0105da\u0107 udost\u0119pnienia jego danych osobowych, kt\u00F3re s\u0105 przechowywane. Udost\u0119pnienie takich danych wi\u0105\u017Ce si\u0119 z:"))}</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "eaaed9fcacf5e3", "bezp\u0142atnym udost\u0119pnieniem danych (chyba \u017Ce \u017C\u0105danie jest ewidentnie nieuzasadnione lub nadmierne); i"))}</li>
                <li>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "9f7349a646e9b8", "dostarczeniem odpowiedniego potwierdzenia to\u017Csamo\u015Bci."))}</li>
              </ul>
              <p className="mt-4">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "761696c89620e4", "Mo\u017Cemy na Twoje \u017C\u0105danie ukrywa\u0107 dane osobowe, w zakresie dozwolonym przez prawo. Mo\u017Cesz w dowolnym momencie poinstruowa\u0107 nas, aby nie przetwarza\u0107 danych osobowych w celach marketingowych. W praktyce zazwyczaj albo z g\u00F3ry wyra\u017Anie wyra\u017Casz zgod\u0119 na wykorzystanie przez nas Twoich danych osobowych w celach marketingowych, albo zapewnimy Ci mo\u017Cliwo\u015B\u0107 rezygnacji z udost\u0119pniania Twoich danych osobowych w celach marketingowych."))}</p>
            </Section>

            <Section title="J. Strony Internetowe osób trzecich">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "fb36d58525e7af", "Nasza strona internetowa zawiera hiper\u0142\u0105cza do stron internetowych os\u00F3b trzecich oraz szczeg\u00F3\u0142owe informacje na ich temat. Nie mamy kontroli i nie ponosimy odpowiedzialno\u015Bci za polityk\u0119 prywatno\u015Bci i praktyki os\u00F3b trzecich."))}</p>
            </Section>

            <Section title="K. Aktualizacja informacji">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "b33b55a4cb7615", "Prosimy o informacj\u0119 w przypadku konieczno\u015Bci skorygowania lub aktualizowania danych osobowych, w kt\u00F3rych posiadaniu jeste\u015Bmy."))}</p>
            </Section>

            <Section title="L. Ciasteczka">
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "e95ed29fc697d8", "Nasza strona internetowa korzysta z plik\u00F3w cookie. Plik cookie to plik zawieraj\u0105cy identyfikator (ci\u0105g liter i cyfr), kt\u00F3ry jest wysy\u0142any przez serwer internetowy do przegl\u0105darki internetowej i przechowywany przez przegl\u0105dark\u0119. Dane identyfikacyjne s\u0105 ponownie przesy\u0142ane na serwer za ka\u017Cdym razem, gdy przegl\u0105darka wy\u015Ble \u017C\u0105danie otwarcia strony znajduj\u0105cej si\u0119 na serwerze."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "b195637d5a4970", "U\u017Cywamy zar\u00F3wno sesyjnych, jak i trwa\u0142ych ciasteczek na naszej stronie. U\u017Cywamy ich za po\u015Brednictwem narz\u0119dzi takich jak Google Analytics, aby rozpoznawa\u0107 komputery odwiedzaj\u0105cych witryn\u0119, analizowa\u0107 korzystanie ze strony internetowej, administrowa\u0107 stron\u0105 internetow\u0105 oraz poprawia\u0107 jej bezpiecze\u0144stwo i u\u017Cyteczno\u015B\u0107."))}</p>
              <p>{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "08c84bf355a523", "Wi\u0119kszo\u015B\u0107 przegl\u0105darek pozwala odm\u00F3wi\u0107 przyj\u0119cia plik\u00F3w cookie. Zablokowanie wszystkich plik\u00F3w cookie b\u0119dzie mia\u0142o negatywny wp\u0142yw na mo\u017Cliwo\u015B\u0107 korzystania z wielu stron internetowych. Mo\u017Cesz usun\u0105\u0107 pliki cookie ju\u017C zapisane na komputerze za pomoc\u0105 ustawie\u0144 swojej przegl\u0105darki."))}</p>
            </Section>

            <div className="mt-12 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "571a66f3212ad9", "Masz pytania dotycz\u0105ce prywatno\u015Bci?"))}</p>
              <Link to="/pomoc" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "8a1a93d95b5238", "Skontaktuj si\u0119 z nami"))}</Link>
              <span className="text-muted-foreground mx-3 text-sm">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "a2e0bc81c8eacf", "lub"))}</span>
              <Link to="/regulamin" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/PolitykaPrywatnosciPage.tsx", "3bab355e09e198", "Przeczytaj Regulamin"))}</Link>
            </div>
          </motion.div>
        </section>
      </div>
    </div>);
}
