import { cmsText, cmsPrice, cmsOffer, cmsFaqs, cmsBlogSlug, cmsProgramSlug, cmsHref, cmsBlogBody, cmsProgramBody } from "@/wordpress-cms";
import { motion, type Variants } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { Laptop } from "lucide-react";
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
export default function RegulaminAplikacjiPage() {
    return (<div className="min-h-screen bg-background flex flex-col font-sans">
      <SEO title="Regulamin korzystania z aplikacji — ITS GoBrain" description="Zasady korzystania z oprogramowania ITS GoBrain. Wymagania techniczne, zasady logowania, ochrona danych i prawa uzytkownika." canonical="/regulamin-aplikacji"/>
      <div className="pt-16">
        <section className="py-12 md:py-16 bg-slate-50/80 bg-glow">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-6">
                <Laptop className="w-7 h-7 text-primary"/>
              </div>
              <h1 className="text-3xl md:text-[2.75rem] font-extrabold tracking-tight text-foreground mb-4">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "b8b01c48110948", "Regulamin korzystania z aplikacji"))}</h1>
              <p className="text-muted-foreground text-base max-w-xl mx-auto">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "91ad10ff52cc45", "Dotyczy oprogramowania ITS GoBrain (Interaktywny Trening S\u0142uchowy). Ostatnia aktualizacja: lipiec 2026."))}</p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <motion.div className="container mx-auto px-4 max-w-3xl" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
            <Section title="1. Informacje ogólne">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "fdfe98c1f03cf3", "Niniejszy Regulamin korzystania z aplikacji (dalej: \"Regulamin aplikacji\") okre\u015Bla zasady dost\u0119pu do oprogramowania "))}<strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "a10bc5148980a4", "ITS GoBrain"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "f0d5e0671b38eb", "(Interaktywny Trening S\u0142uchowy) oraz korzystania z jego funkcji przez osoby posiadaj\u0105ce aktywn\u0105 licencj\u0119."))}</p>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "8d082d7ebae966", "W\u0142a\u015Bcicielem i operatorem oprogramowania jest "))}<strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "b6d4046b25ddb7", "Aneta Pakie\u0142a, LogoMedic"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "9a2cb5613ba44e", ". Kontakt:"))}{" "}
                <a href="mailto:gobrainterapeuta@gmail.com" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "5c6ac4fcddd883", "gobrainterapeuta@gmail.com"))}</a>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "a3be3fd3aedeb6", ", tel."))}{" "}
                <a href="tel:+48608650435" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "db7efa6146eb14", "608 650 435"))}</a>
                {" "}{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "da25b59fd7b4e2", "/ "))}<a href="tel:+48572557326" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "7eda74c86e2aad", "572 557 326"))}</a>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "4d2863cfe65784", "."))}</p>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "1f9bdad1866949", "Skorzystanie z dost\u0119pu do aplikacji jest r\u00F3wnoznaczne z akceptacj\u0105 niniejszego Regulaminu aplikacji oraz og\u00F3lnego"))}{" "}
                <Link to="/regulamin" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "70ce0071ff0fab", "Regulaminu serwisu gobrain.pl"))}</Link>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "b34dced967eed3", "."))}</p>
            </Section>

            <Section title="2. Wymagania techniczne">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "21620ed872bb6a", "Do korzystania z oprogramowania ITS GoBrain wymagane jest spe\u0142nienie poni\u017Cszych minimalnych wymaga\u0144 technicznych:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "68016b46699760", "Przegl\u0105darka internetowa:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "ad94a313e3f100", "aktualna wersja Google Chrome, Mozilla Firefox, Microsoft Edge lub Safari (zalecany Chrome lub Firefox)."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "410686f7f89e83", "System operacyjny:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "d1c10021311da5", "Windows 7 lub nowszy, macOS 10.12 lub nowszy, ChromeOS, Android 8+, iOS 13+."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "d467b772e2df3c", "Procesor:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "be85dfde94199a", "co najmniej Intel Core i3 lub odpowiednik AMD (2 GHz+)."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "e73a2fbbe6ea3c", "Pami\u0119\u0107 RAM:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "a1192d669adcf0", "minimum 2 GB (zalecane 4 GB)."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "3f0ac87a400b8d", "Karta d\u017Awi\u0119kowa i s\u0142uchawki:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "ca1e3034e46bbe", "wymagane. Zalecane s\u0142uchawki stereo z mikrofonem (nie g\u0142o\u015Bniki zewn\u0119trzne)."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "777c5fae1647e9", "Po\u0142\u0105czenie z internetem:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "eb39331a4e204a", "sta\u0142e \u0142\u0105cze o przepustowo\u015Bci minimum 5 Mbps (pobieranie). Aplikacja wymaga aktywnego po\u0142\u0105czenia podczas sesji treningowych."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "add8cb42cdd005", "Rozdzielczo\u015B\u0107 ekranu:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "0a8732787ef9ad", "minimum 1024 x 768 px."))}</li>
              </ul>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "db48eed7faed9f", "Operator nie gwarantuje poprawnego dzia\u0142ania aplikacji na urz\u0105dzeniach niespe\u0142niaj\u0105cych powy\u017Cszych wymaga\u0144 lub w przegl\u0105darkach innych ni\u017C wymienione."))}</p>
            </Section>

            <Section title="3. Dostęp do aplikacji i konta użytkownika">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "23814c8da41077", "Po zakupie licencji U\u017Cytkownik otrzymuje drog\u0105 e-mail dane dost\u0119powe (login i has\u0142o lub link aktywacyjny) do platformy ITS GoBrain."))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "e96b299e09cc75", "Konto jest przypisane do konkretnej osoby (rodzic/opiekun lub terapeuta) i nie mo\u017Ce by\u0107 udost\u0119pniane osobom trzecim."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "4f70df0324f816", "W przypadku licencji domowej dost\u0119p obejmuje jedno konto dla rodzica/opiekuna i jedno konto dziecka na jednym urz\u0105dzeniu jednocze\u015Bnie."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "441737588ceeab", "W przypadku licencji terapeutycznej dost\u0119p obejmuje konto terapeuty oraz profile przypisanych pacjent\u00F3w w ramach abonamentu."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "448886389ca2c7", "U\u017Cytkownik jest odpowiedzialny za ochron\u0119 danych logowania i zobowi\u0105zany do niezw\u0142ocznego powiadomienia operatora o nieautoryzowanym dost\u0119pie do konta."))}</li>
              </ul>
            </Section>

            <Section title="4. Zasady prowadzenia sesji treningowych">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "27e6af4011761e", "ITS GoBrain opiera si\u0119 na metodzie Interaktywnego Treningu S\u0142uchowego. W celu uzyskania optymalnych efekt\u00F3w zaleca si\u0119 przestrzeganie poni\u017Cszych zasad:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "16d4a1da7eeaa5", "Czas trwania sesji:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "a030ed3ba70214", "30 minut dziennie. Przekroczenie zalecanego czasu w jednej sesji nie jest rekomendowane z uwagi na zm\u0119czenie uk\u0142adu s\u0142uchowego."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "10b920eac42693", "Regularno\u015B\u0107:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "66d07055269ad8", "minimum 3 sesje tygodniowo przez okres 7 tygodni (pe\u0142en cykl treningowy)."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "388280e6daf63d", "Warunki otoczenia:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "ca952fa8b3d3b5", "\u0107wiczenia nale\u017Cy wykonywa\u0107 w cichym otoczeniu, w s\u0142uchawkach. \u0106wiczenia w ha\u0142asie mog\u0105 zak\u0142ocic pomiar wynikow i skutecznosc treningu."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "0fee3c9372879c", "Nadzor rodzica/terapeuty:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "e31b6d67a95784", "w przypadku dzieci ponizej 10 roku zycia zalecana jest obecnosc rodzica lub opiekuna podczas pierwszych kilku sesji."))}</li>
              </ul>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "ba1f2b249cbc08", "Operator nie ponosi odpowiedzialnosci za brak efektow wynikajacy z nieprzestrzegania powyzszych zalecen lub nieregularnego uzytkowania aplikacji."))}</p>
            </Section>

            <Section title="5. Dane gromadzone przez aplikację">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "33356d3fcdde79", "W trakcie korzystania z oprogramowania ITS GoBrain aplikacja gromadzi i przetwarza nastepujace dane:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "9e9f4c4624fcfa", "Dane sesji treningowych:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "dce8484fa11b33", "czas trwania, liczba powtorzen, wyniki poszczegolnych cwiczen, poziom trudnosci \u2014 w celu monitorowania postepu."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "384647f1af6677", "Dane logowania:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "74066b2dd76fb5", "adres e-mail, identyfikator konta, data ostatniego logowania."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "ee7824b70c5bf0", "Dane techniczne:"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "da95955bc57e24", "typ przegladarki, system operacyjny, rozdzielczosc ekranu \u2014 do celow diagnostycznych i optymalizacji."))}</li>
              </ul>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "fe49e6c9adcdc9", "Aplikacja "))}<strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "2bbb110fddb791", "nie nagrywa"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "3903450f0335b2", "dzwieku ani wideo uzytkownika. Dane sesji treningowych sa przechowywane na serwerach operatora i uzywane wylacznie do celow statystycznych i poprawy jakosci serwisu oraz \u2014 w przypadku licencji terapeutycznej \u2014 udostepniane zalogowanemu terapeucie prowadzacemu."))}</p>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "89dead6232ff58", "Szczegolowe informacje o przetwarzaniu danych osobowych zawiera"))}{" "}
                <Link to="/polityka-prywatnosci" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "a5d5ce31522bd3", "Polityka prywatnosci"))}</Link>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "21daec7e5595d6", "."))}</p>
            </Section>

            <Section title="6. Zakres dozwolonego użytkowania">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "9d91eb8aa16924", "Uzytkownik jest uprawniony do:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "97b2de5bbbc38b", "Korzystania z aplikacji zgodnie z zakupiona licencja (domowa / terapeutyczna / szkolna)."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "8cccd319d74fb6", "Wykonywania cwiczen i sesji treningowych w ramach aktywnego konta."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "e8d0b04b89ecc3", "Pobierania i drukowania wygenerowanych raportow postepu na wlasny uzytek."))}</li>
              </ul>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "1cc17265fa47f8", "Uzytkownik "))}<strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "7f23ec1d194154", "nie jest"))}</strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "4d04e06c9612d1", "uprawniony do:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "aff9a6afe64ca3", "Kopiowania, reprodukowania, dystrybucji ani sprzedazy oprogramowania lub jego elementow."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "2867587790ea37", "Udostepniania danych logowania osobom trzecim nienalezacym do licencji."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "1738918a151e9e", "Inzynierii wstecznej, dekompilacji lub modyfikacji kodu aplikacji."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "eee739cded157f", "Automatycznego pobierania danych z aplikacji (scraping)."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "241a897e7aa06b", "Uzywania aplikacji w celach komercyjnych innych niz przewidzianych przez zakupiona licencje (np. prowadzenia treningu dla platnych klientow na licencji domowej)."))}</li>
              </ul>
            </Section>

            <Section title="7. Dostępność usługi i przerwy techniczne">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "059808829fa1f5", "Operator dok\u0142ada staran, aby aplikacja by\u0142a dostepna przez 24 godziny na dobe, 7 dni w tygodniu. Operator zastrzega sobie prawo do:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "359ced76faa115", "Przeprowadzania planowanych przerw technicznych (konserwacja, aktualizacje) \u2014 informacja o planowanych przerwach pojawi sie na stronie gobrain.pl lub zostanie wys\u0142ana e-mailem z wyprzedzeniem minimum 24 godzin."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "0804e6b9e462f1", "Czasowego ograniczenia dostepu do aplikacji w przypadku awarii, ataku cybernetycznego lub innych zdarzen niezaleznych od operatora."))}</li>
              </ul>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "73a50799694ecc", "W przypadku niedostepnosci aplikacji trwajacej dluzej niz 72 godziny z przyczyn lezacych po stronie operatora, okres waznosci licencji zostaje automatycznie przedluzony o czas niedostepnosci."))}</p>
            </Section>

            <Section title="8. Wsparcie techniczne">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "bcdcf5d8294179", "Wsparcie techniczne dotyczace korzytania z aplikacji jest dostepne:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "369b394f065bbf", "E-mail:"))}</strong>{" "}
                  <a href="mailto:gobrainterapeuta@gmail.com" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "90285561283f49", "gobrainterapeuta@gmail.com"))}</a>{" "}{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "7c483c7d6abe80", "\u2014 czas odpowiedzi do 2 dni roboczych."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "77a5c58c4209eb", "Telefon:"))}</strong>{" "}
                  <a href="tel:+48608650435" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "231c886b8f743f", "608 650 435"))}</a>{" "}{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "2f7a22ff44798c", "/"))}{" "}
                  <a href="tel:+48572557326" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "3d4305e95f2194", "572 557 326"))}</a>{" "}{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "3b87650ad28100", "\u2014 pn.-pt., godz. 9:00\u201317:00."))}</li>
                <li>
                  <strong>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "b8d64504f38b42", "Centrum pomocy:"))}</strong>{" "}
                  <Link to="/pomoc" className="text-primary hover:underline">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "d216581b4903db", "gobrain.pl/pomoc"))}</Link>{" "}{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "b025acc00ada4d", "\u2014 baza wiedzy i odpowiedzi na czeste pytania."))}</li>
              </ul>
            </Section>

            <Section title="9. Odpowiedzialność">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "1014fd13b2bddd", "Operator nie ponosi odpowiedzialnosci za:"))}</p>
              <ul className="list-disc list-inside space-y-1 pl-2">
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "669f9ef288a2ee", "Przerwy w dosteepie wynikajace z awarii lacz internetowych po stronie Uzytkownika."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "0753b62398e9b6", "Skutki korzystania z aplikacji niezgodnie z zaleceniami terapeutycznymi lub niniejszym Regulaminem."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "d0553ddbba9585", "Brak postepu terapeutycznego wynikajacy z nieregularnego uzywania aplikacji."))}</li>
                <li>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "3579d915004399", "Szkody spowodowane wirusami, atakami hakerskimi lub innymi zdarzeniami wynikajacymi z dzialan osob trzecich, jesli operator zachowal nalezyta starannosc w zakresie bezpieczenstwa systemu."))}</li>
              </ul>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "16213ea4d9feb6", "Aplikacja ITS GoBrain jest narzedziem wspierajacym \u2014 nie zastepuje diagnozy lekarskiej ani terapii prowadzonej przez specjalistow. W przypadku watpliwosci diagnostycznych nalezy skonsultowac sie z audiologiem lub neurologopeda."))}</p>
            </Section>

            <Section title="10. Zmiany Regulaminu aplikacji">
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "4a5ac84fc1936a", "Operator zastrzega sobie prawo do zmiany niniejszego Regulaminu aplikacji. O istotnych zmianach Uzytkownicy posiadajacy aktywne konta zostana poinformowani droga e-mailowa z wyprzedzeniem co najmniej 14 dni."))}</p>
              <p>{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "50292aadb77e7a", "Dalsze korzystanie z aplikacji po dacie wejscia w zycie zmian oznacza akceptacje nowego brzmienia Regulaminu aplikacji. W przypadku braku akceptacji Uzytkownik moze zaprzestac korzystania z aplikacji i zwrocic sie do operatora w sprawie rozliczenia pozostalego okresu licencji."))}</p>
            </Section>

            <div className="mt-12 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "9ecfe546806cb2", "Masz pytania dotyczace warunkow korzystania z aplikacji?"))}</p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <Link to="/pomoc" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "8bc5d282555f35", "Centrum pomocy"))}</Link>
                <span className="text-muted-foreground text-sm">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "98bfa2dc9ea00f", "\u00B7"))}</span>
                <Link to="/regulamin" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "37ca8bd5e6e50a", "Regulamin serwisu"))}</Link>
                <span className="text-muted-foreground text-sm">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "f38554341023ae", "\u00B7"))}</span>
                <Link to="/polityka-prywatnosci" className="text-sm text-primary hover:underline font-medium">{gb(cmsText("pages/RegulaminAplikacjiPage.tsx", "a08ba4cf55604a", "Polityka prywatnosci"))}</Link>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>);
}
