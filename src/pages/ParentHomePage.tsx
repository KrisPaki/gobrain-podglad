// Nowa strona główna – ścieżka rodzica. Teksty i kolejność sekcji: lista poprawek Anety Pakieły (punkty 1–23).
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { Section, Eyebrow, H2, Lead, BuyButton, GhostButton, TextLink, Card, DecisionNote, ProposalNote, FaqList } from "@/components/site/kit";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
import { formatPrice, priceOf } from "@/config/prices";
import { asset } from "@/lib/asset";
import { allReviews } from "@/components/ReviewsCarousel";
import heroImg from "@/assets/hero-child-headphones.webp";
import anetaImg from "@/assets/aneta-pakiela-new.webp";
import trainingVideo from "@/assets/hero-gobrain.mp4";
import { Ear, Brain, AudioLines, ListChecks, BookOpen, ArrowRight, ArrowDown, Check, Headphones, CalendarDays, Repeat, Timer, Baby } from "lucide-react";

const PARAMS = [
  { icon: Baby, label: "Wiek", value: "od 5. roku życia" },
  { icon: CalendarDays, label: "Częstotliwość", value: "dobierana indywidualnie; rekomendowane minimum 3 treningi tygodniowo" },
  { icon: Repeat, label: "Liczba sesji", value: "12–32" },
  { icon: Timer, label: "Czas sesji", value: "dopasowywany indywidualnie" },
];

const PROBLEMS = [
  "często trzeba kilka razy powtarzać polecenia",
  "dziecko łatwo traci uwagę podczas słuchania",
  "ma trudność z zapamiętaniem tego, co usłyszało",
  "gubi część dłuższego polecenia",
  "trudno mu wykonywać zadania składające się z kilku kroków",
  "hałas i inne dźwięki utrudniają mu skupienie",
  "ma trudności szkolne, którym mogą towarzyszyć problemy z funkcjami słuchowymi",
];

const AREAS = [
  { icon: Ear, t: "Uwaga i koncentracja słuchowa", d: "Skupienie na tym, co dziecko słyszy, także gdy pojawiają się dodatkowe bodźce." },
  { icon: Brain, t: "Pamięć słuchowa", d: "Zapamiętywanie usłyszanych informacji, sekwencji i poleceń." },
  { icon: AudioLines, t: "Przetwarzanie słuchowe", d: "Rozpoznawanie, różnicowanie i porządkowanie informacji docierających drogą słuchową." },
  { icon: ListChecks, t: "Rozumienie i wykonywanie poleceń", d: "Ćwiczenie słuchania, zapamiętywania informacji i reagowania zgodnie z instrukcją." },
  { icon: BookOpen, t: "Funkcje ważne podczas nauki", d: "Trening umiejętności wykorzystywanych podczas słuchania nauczyciela, wykonywania zadań i uczenia się." },
];

const SCREENS = [
  { src: "screenshots/game-screenshot-1.webp", alt: "Ekran zadania GoBrain – ptaki na półkach" },
  { src: "screenshots/game-screenshot-4.webp", alt: "Ekran zadania GoBrain – kule na półkach w cyrku" },
  { src: "screenshots/game-screenshot-5.webp", alt: "Ekran zadania GoBrain – ptaszek przy zamkach" },
];

const FLOW = ["Dziecko wykonuje zadanie", "GoBrain analizuje odpowiedź", "System dopasowuje kolejne zadania", "Trening jest kontynuowany na odpowiednim poziomie"];

const WHY = [
  { t: "Automatyczny dobór poziomu", d: "System wykorzystuje odpowiedzi dziecka do dopasowania kolejnych zadań." },
  { t: "Odpowiedni poziom wyzwania", d: "Trudność ćwiczeń zmienia się wraz z przebiegiem treningu." },
  { t: "Natychmiastowa informacja zwrotna", d: "Dziecko otrzymuje reakcję programu podczas wykonywania zadań." },
  { t: "Od wsparcia wzrokowego do uważnego słuchania", d: "W odpowiednich ćwiczeniach wsparcie wzrokowe jest stopniowo ograniczane, aby coraz większe znaczenie miała informacja słuchowa." },
];

// Punkt 9 – terminy od Anety; objaśnienia „po ludzku” to nasza propozycja do akceptacji.
const TERMS = [
  { t: "Adaptacyjny poziom trudności", d: "Zadania nie są takie same dla każdego dziecka – kolejne ćwiczenie jest łatwiejsze albo trudniejsze w zależności od tego, jak dziecko poradziło sobie wcześniej." },
  { t: "Stopniowe wprowadzanie dystraktorów", d: "Z czasem w ćwiczeniach pojawiają się dodatkowe dźwięki, które „przeszkadzają” – tak jak hałas w klasie. Dziecko uczy się skupiać na tym, co ważne." },
  { t: "Selekcja bodźców", d: "Umiejętność wyłowienia właściwego dźwięku spośród wielu innych, np. głosu nauczyciela wśród rozmów kolegów." },
  { t: "Uwaga słuchowa", d: "Zdolność skupienia się na tym, co się słyszy, i utrzymania tego skupienia przez dłuższą chwilę." },
  { t: "Pamięć słuchowa", d: "Zapamiętanie tego, co się usłyszało – na przykład kilku kroków polecenia w dobrej kolejności." },
  { t: "Informacja zwrotna", d: "Natychmiastowa reakcja programu na odpowiedź dziecka, dzięki której wie, czy zadanie zostało wykonane dobrze." },
];

const FAQ: { q: string; a: string; schema?: boolean }[] = [
  { q: "Od jakiego wieku można korzystać z GoBrain?", a: "GoBrain jest przeznaczony dla dzieci od 5. roku życia. Przebieg treningu jest dopasowywany do odpowiedzi i możliwości dziecka." },
  { q: "Jak często dziecko powinno ćwiczyć?", a: "Intensywność treningu jest dobierana indywidualnie. Dla zachowania systematyczności rekomendujemy trening minimum 3 razy w tygodniu." },
  { q: "Ile sesji obejmuje trening GoBrain?", a: "Trening obejmuje od 12 do 32 sesji. Dokładna liczba zależy od indywidualnego przebiegu treningu i długości sesji." },
  { q: "Jak długo trwa jedna sesja?", a: "Czas sesji jest dopasowywany indywidualnie. Czas pojedynczej sesji jest powiązany z całkowitą liczbą sesji — przy krótszych sesjach ich liczba może być większa, a przy dłuższych mniejsza." },
  { q: "Co dzieje się podczas pierwszej sesji?", a: "Podczas pierwszej sesji dziecko rozpoczyna wykonywanie zadań, a system analizuje jego odpowiedzi. Dane te są wykorzystywane do dopasowania dalszego przebiegu treningu." },
  { q: "Czy GoBrain sam dopasowuje poziom trudności?", a: "Tak. System analizuje odpowiedzi dziecka i na tej podstawie dopasowuje kolejne zadania i poziom trudności. Rodzic nie musi samodzielnie wybierać poziomu ćwiczeń." },
  { q: "Czy do rozpoczęcia GoBrain potrzebna jest diagnoza?", a: "Nie. Trening można kupić indywidualnie bez wcześniejszego badania. W razie wątpliwości dotyczących trudności dziecka warto skonsultować się z odpowiednim specjalistą." },
  { q: "Czy do treningu potrzebny jest terapeuta?", a: "Nie jest konieczny do rozpoczęcia indywidualnej wersji treningu w domu. GoBrain może być również wykorzystywany we współpracy z terapeutą, który może wspierać i monitorować przebieg pracy dziecka." },
  { q: "Czy rodzic powinien być przy dziecku?", a: "Szczególnie na początku warto, aby osoba dorosła towarzyszyła dziecku i pomogła mu zapoznać się z zasadami treningu." },
  { q: "Czy potrzebne są słuchawki?", a: "Słuchawki nauszne mogą być wykorzystywane podczas treningu. Obecne zasady określają ich stosowanie jako opcjonalne." },
  { q: "Czy trzeba od razu kupić Etap 1 i Etap 2?", a: "Nie. Trening rozpoczyna się od Etapu 1. Etap 2 jest kontynuacją bardziej zaawansowanego treningu i nie trzeba kupować obu etapów jednocześnie." },
  { q: "Na jakim urządzeniu działa GoBrain?", a: "[Do uzupełnienia: aktualna, sprawdzona lista systemów i urządzeń – pytanie 4.]", schema: false },
  { q: "Co to jest przetwarzanie słuchowe?", a: "Przetwarzanie słuchowe to sposób, w jaki mózg odbiera, rozpoznaje, porządkuje i wykorzystuje informacje docierające drogą słuchową. Jest ważne m.in. podczas rozumienia mowy, wykonywania poleceń i pracy w obecności innych dźwięków." },
  { q: "Dlaczego dziecko słyszy polecenie, ale go nie wykonuje?", a: "Przyczyn może być wiele — od chwilowego rozproszenia po trudności z uwagą, pamięcią lub przetwarzaniem informacji słuchowych. Samo takie zachowanie nie oznacza konkretnego zaburzenia. GoBrain ćwiczy funkcje słuchowe i poznawcze wykorzystywane podczas słuchania i wykonywania poleceń." },
  { q: "Jak wspierać koncentrację dziecka?", a: "Pomagają m.in. krótkie i zrozumiałe polecenia, ograniczenie zbędnych bodźców, regularność pracy i ćwiczenie umiejętności skupiania uwagi. GoBrain może być jednym z narzędzi służących do systematycznego treningu wybranych funkcji uwagowych i słuchowych." },
];

// Punkt 12 – trzy rodzaje opinii. Które to opinie i czy są prawdziwe: pytanie 7.
const REVIEW_PICKS = ["Anna B.", "Monika G.", "Natalia P."];

export default function ParentHomePage() {
  const reviews = REVIEW_PICKS.map((n) => allReviews.find((r) => r.name === n)).filter(Boolean) as typeof allReviews;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.filter((f) => f.schema !== false).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "ITS GoBrain – Etap 1",
    description: "Interaktywny trening słuchowy dla dzieci od 5. roku życia. 12–32 sesje, indywidualnie dopasowywany przebieg.",
    brand: { "@type": "Brand", name: "GoBrain" },
    offers: { "@type": "Offer", price: String(priceOf("its-etap1")), priceCurrency: "PLN", availability: "https://schema.org/InStock", url: "https://gobrain.pl/" },
  };

  return (
    <>
      <SEO
        title="Interaktywny trening słuchowy dla dzieci – GoBrain"
        description="Trening słuchowy dla dzieci od 5. roku życia. Ćwiczy uwagę i pamięć słuchową, rozumienie poleceń i funkcje ważne w nauce. Poziom zadań dopasowuje się do odpowiedzi dziecka."
        canonical="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 to-white pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900">Pomóż dziecku lepiej słuchać, koncentrować się i zapamiętywać polecenia.</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">GoBrain to interaktywny trening słuchowy dla dzieci od 5. roku życia. Ćwiczy funkcje słuchowe ważne dla koncentracji, pamięci, rozumienia poleceń i uczenia się, a system dopasowuje poziom zadań do odpowiedzi dziecka.</p>
            <ul className="mt-6 space-y-2 text-slate-800 font-medium">
              {["Musisz kilka razy powtarzać polecenie?", "Dziecko łatwo się rozprasza?", "Zapomina, co przed chwilą usłyszało?"].map((q) => (
                <li key={q} className="flex gap-3"><span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />{q}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <BuyButton href="#czy-rozpoznajesz">Sprawdź, czy GoBrain jest dla mojego dziecka</BuyButton>
              <GhostButton href="#trening">Zobacz, jak wygląda trening</GhostButton>
            </div>
          </div>
          <div className="relative">
            <img src={heroImg} srcSet={`${asset("img/hero-child-headphones-640w.webp")} 640w, ${asset("img/hero-child-headphones-1280w.webp")} 1280w`} sizes="(max-width: 1024px) 100vw, 50vw" alt="Dziecko w słuchawkach podczas treningu słuchowego GoBrain" width={1280} height={853} className="w-full rounded-3xl shadow-xl object-cover aspect-[4/3]" fetchPriority="high" />
          </div>
        </div>
      </section>

      {/* 2. Czy rozpoznajesz */}
      <Section id="czy-rozpoznajesz">
        <H2>Czy rozpoznajesz te trudności u swojego dziecka?</H2>
        <Lead>Nie zawsze problem polega na tym, że dziecko „nie słucha”. Czasem trudność dotyczy skupienia uwagi na informacji słuchowej, zapamiętania jej albo prawidłowego wykorzystania.</Lead>
        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROBLEMS.map((p) => (
            <li key={p} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <Check className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
              <span className="text-slate-800">{p.charAt(0).toUpperCase() + p.slice(1)}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. Co trenuje */}
      <Section tone="soft" id="co-trenuje">
        <H2>Co trenuje GoBrain?</H2>
        <Lead>GoBrain poprzez interaktywne zadania angażuje funkcje słuchowe i poznawcze wykorzystywane każdego dnia podczas rozmowy, wykonywania poleceń i nauki.</Lead>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AREAS.map(({ icon: Icon, t, d }) => (
            <Card key={t}>
              <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-2 text-slate-600">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. Prawdziwy trening */}
      <Section id="trening">
        <H2>Zobacz, jak wygląda trening GoBrain</H2>
        <div className="mt-8 rounded-3xl overflow-hidden bg-black shadow-xl aspect-video">
          <video src={trainingVideo} controls preload="none" poster={asset("screenshots/game-screenshot-1.webp")} playsInline className="w-full h-full object-contain">
            Twoja przeglądarka nie odtwarza wideo.
          </video>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {SCREENS.map((s) => (
            <Card key={s.src} className="p-0 overflow-hidden">
              <img src={asset(s.src)} alt={s.alt} width={640} height={360} loading="lazy" className="w-full aspect-video object-cover" />
              <dl className="p-5 space-y-3 text-sm">
                <div><dt className="font-bold text-slate-900">Co dziecko słyszy?</dt><dd className="text-slate-600">np. dźwięk, sekwencję dźwięków albo polecenie.</dd></div>
                <div><dt className="font-bold text-slate-900">Co ma zrobić?</dt><dd className="text-slate-600">np. rozpoznać, zapamiętać, uporządkować albo wskazać prawidłową odpowiedź.</dd></div>
                <div><dt className="font-bold text-slate-900">Co dzieje się po odpowiedzi?</dt><dd className="text-slate-600">Program analizuje reakcję i wykorzystuje ją przy dalszym doborze zadań.</dd></div>
              </dl>
            </Card>
          ))}
        </div>
        <DecisionNote id={10} />
      </Section>

      {/* 5. Adaptacyjność + 6. Pierwsza sesja */}
      <Section tone="soft" id="dopasowanie">
        <H2>GoBrain dopasowuje trening do odpowiedzi dziecka</H2>
        <div className="space-y-4 max-w-3xl text-lg leading-relaxed text-slate-600">
          <p>Dzieci różnią się tempem pracy i poziomem poszczególnych umiejętności. Dlatego w GoBrain dziecko nie musi rozpoczynać każdego ćwiczenia od tego samego poziomu.</p>
          <p>System analizuje udzielane odpowiedzi i na ich podstawie dopasowuje dalszy przebieg treningu. Rodzic nie musi sam decydować, które zadanie lub poziom trudności wybrać.</p>
        </div>
        <ol className="mt-10 grid md:grid-cols-4 gap-3 items-stretch" aria-label="Jak GoBrain dopasowuje trening">
          {FLOW.map((step, i) => (
            <li key={step} className="relative flex md:flex-col items-center gap-3 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold">{i + 1}</span>
              <span className="font-semibold text-slate-900 text-left md:text-center">{step}</span>
              {i < FLOW.length - 1 && <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 text-primary bg-slate-50 rounded-full z-10" aria-hidden="true" />}
              {i < FLOW.length - 1 && <ArrowDown className="md:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 h-6 w-6 text-primary bg-slate-50 rounded-full z-10" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <div className="mt-12 rounded-2xl border-l-4 border-primary bg-white p-6 shadow-sm max-w-3xl">
          <h3 className="text-xl font-bold text-slate-900">Pierwsza sesja pomaga dopasować dalszy trening</h3>
          <p className="mt-2 text-slate-600 leading-relaxed">Już podczas pierwszej sesji system analizuje odpowiedzi dziecka. Informacje te są wykorzystywane do dopasowania dalszego przebiegu treningu, w tym czasu i liczby kolejnych sesji.</p>
        </div>
      </Section>

      {/* 7. Parametry */}
      <Section id="parametry">
        <H2>Jak długo trwa trening GoBrain?</H2>
        <Lead>Przebieg treningu jest dopasowywany indywidualnie na podstawie odpowiedzi dziecka. Cały trening obejmuje od 12 do 32 sesji. Czas pojedynczej sesji i liczba sesji są ze sobą powiązane — przy krótszych sesjach ich liczba może być większa, a przy dłuższych mniejsza.</Lead>
        <p className="mt-3 text-lg text-slate-600">Rekomendujemy regularny trening minimum 3 razy w tygodniu.</p>
        <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PARAMS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl bg-sky-50 p-5">
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <dt className="mt-3 text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
              <dd className="mt-1 text-lg font-bold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-slate-500">Krótsze sesje mogą oznaczać większą liczbę sesji; dłuższe — mniejszą.</p>
        <DecisionNote id={2} />
      </Section>

      {/* 8. Dlaczego dopasowuje się + 9. Technologia */}
      <Section tone="soft" id="jak-dziala">
        <H2>Dlaczego trening GoBrain dopasowuje się do dziecka?</H2>
        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {WHY.map((w, i) => (
            <Card key={w.t}>
              <p className="text-sm font-bold text-primary">{i + 1}.</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{w.t}</h3>
              <p className="mt-2 text-slate-600">{w.d}</p>
            </Card>
          ))}
        </div>
        <div className="mt-16">
          <H2>Jak działa adaptacyjny trening GoBrain?</H2>
          <dl className="mt-6 grid md:grid-cols-2 gap-x-10 gap-y-6">
            {TERMS.map((t) => (
              <div key={t.t} className="border-t border-slate-200 pt-4">
                <dt className="font-bold text-slate-900">{t.t}</dt>
                <dd className="mt-1 text-slate-600">{t.d}</dd>
              </div>
            ))}
          </dl>
          <ProposalNote>Objaśnienia terminów („po ludzku”) napisaliśmy my – prosimy o sprawdzenie, czy są merytorycznie poprawne.</ProposalNote>
        </div>
      </Section>

      {/* 10. Kto stworzył */}
      <Section id="kto-stworzyl">
        <div className="grid md:grid-cols-[320px_1fr] gap-10 items-start">
          <img src={anetaImg} alt="Aneta Pakieła – twórczyni metody GoBrain" width={640} height={800} loading="lazy" className="w-full max-w-xs rounded-3xl object-cover aspect-[4/5] shadow-lg" style={{ objectPosition: "50% 15%" }} />
          <div>
            <Eyebrow>Twórczyni metody</Eyebrow>
            <H2>Kto stworzył GoBrain?</H2>
            <p className="text-xl font-bold text-slate-900">Aneta Pakieła</p>
            <p className="text-slate-600">Neurologopeda, surdologopeda, twórczyni metody GoBrain</p>
            <ul className="mt-5 space-y-2 text-slate-700">
              <li>• Ponad 20 lat praktyki klinicznej i terapeutycznej</li>
              <li>• Badania doktoranckie na Warszawskim Uniwersytecie Medycznym</li>
            </ul>
            <p className="mt-5 text-slate-600 leading-relaxed">Program GoBrain to efekt działań specjalistów z wielu dziedzin — połączenie doświadczenia i wiedzy merytorycznej poradni LogoMedic Anety Pakieły z pasją informatyczną i wiedzą o nowoczesnych technologiach firmy DGD Rafała Sadowskiego.</p>
            <p className="mt-4"><TextLink href="/szkolenia-i-webinary">Pełny profil i szkolenia →</TextLink></p>
            <DecisionNote id={6}>Czy możemy pokazać nazwy i logotypy instytucji oraz rekomendacje? Na razie ich tu nie ma.</DecisionNote>
          </div>
        </div>
      </Section>

      {/* 11–12. Wiarygodność i opinie */}
      <Section tone="soft" id="opinie">
        <H2>Co mówią rodzice, terapeuci i placówki</H2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <blockquote className="text-slate-700 leading-relaxed">„{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm"><span className="font-semibold text-slate-900">{r.name}</span><span className="text-slate-500"> · {r.role}</span></figcaption>
            </figure>
          ))}
        </div>
        <DecisionNote id={7} />
        <DecisionNote id={5}>Na tej stronie celowo nie ma procentów ani „potwierdzone klinicznie”. Które liczby mają źródło i możemy je pokazać?</DecisionNote>
      </Section>

      {/* 15. Dla kogo */}
      <Section id="dla-kogo">
        <H2>Dla kogo przeznaczony jest GoBrain?</H2>
        <Lead>GoBrain jest przeznaczony dla dzieci od 5. roku życia i może być wykorzystywany jako element wspierający rozwój funkcji słuchowych i poznawczych ważnych podczas nauki i codziennej komunikacji.</Lead>
      </Section>

      {/* 13. Zacznij od Etapu 1 */}
      <Section tone="soft" id="etap-1">
        <H2 center>Zacznij od Etapu 1</H2>
        <div className="mx-auto mt-8 max-w-xl rounded-3xl border-2 border-orange-400 bg-white p-8 shadow-xl">
          <h3 className="text-2xl font-extrabold text-slate-900">ITS GoBrain – Etap 1</h3>
          <ul className="mt-5 space-y-3">
            {["Dla dzieci od 5. roku życia", "12–32 sesje", "Minimum 3 treningi tygodniowo", "Indywidualnie dopasowywany przebieg", "Trening w domu"].map((f) => (
              <li key={f} className="flex gap-3 text-slate-800"><Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />{f}</li>
            ))}
          </ul>
          <p className="mt-6 text-4xl font-extrabold text-slate-900">{formatPrice("its-etap1")}</p>
          <BuyButton href={AUTOMATER_PRODUCTS.itsEtap1} className="mt-6 w-full text-lg">Rozpocznij Etap 1</BuyButton>
          <p className="mt-3 text-center text-sm text-slate-500">Kod aktywacyjny przychodzi e-mailem po opłaceniu zamówienia.</p>
          <DecisionNote id={1} />
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          {/* 14. Etap 2 – osobno, bez konkurencyjnego przycisku */}
          <h2 className="text-2xl font-bold text-slate-900">Co dalej po Etapie 1?</h2>
          <p className="mt-3 text-slate-600 leading-relaxed">Etap 2 jest kontynuacją treningu i zawiera bardziej zaawansowane zadania. Nie musisz kupować obu etapów na początku. Najpierw dziecko rozpoczyna trening od Etapu 1, a decyzję dotyczącą dalszego treningu można podjąć później.</p>
          <p className="mt-3 text-sm"><TextLink href="/sklep">Etap 2 znajdziesz w sklepie</TextLink></p>
        </div>
      </Section>

      {/* 16–17. FAQ */}
      <Section id="faq">
        <H2>Najczęściej zadawane pytania</H2>
        <div className="mt-8"><FaqList items={FAQ} /></div>
        <DecisionNote id={3}>W FAQ słuchawki są „opcjonalne”, w regulaminie „wymagane”. Które jest prawdziwe?</DecisionNote>
        <DecisionNote id={4} />
      </Section>

      {/* 21. Końcowe CTA */}
      <Section tone="brand" id="start">
        <div className="text-center">
          <H2 center light>Zacznij trening GoBrain od Etapu 1</H2>
          <p className="text-white/90 font-semibold">Dla dzieci od 5. roku życia • 12–32 sesje • minimum 3 razy w tygodniu • indywidualnie dopasowywany przebieg</p>
          <p className="mt-3 text-white/80 max-w-2xl mx-auto">Rozpocznij od Etapu 1. System analizuje odpowiedzi dziecka i dopasowuje dalszy przebieg treningu.</p>
          <BuyButton href={AUTOMATER_PRODUCTS.itsEtap1} className="mt-8 text-lg px-10 min-h-14">Rozpocznij trening dziecka</BuyButton>
          <p className="mt-4"><a href="#trening" className="text-white/90 underline underline-offset-4 hover:text-white">Najpierw zobacz, jak działa GoBrain</a></p>
        </div>
      </Section>

      {/* 20. Inne rozwiązania – małe, na dole */}
      <section className="bg-white py-12 border-t border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-lg font-bold text-slate-900">Inne rozwiązania GoBrain</h2>
          <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
            <p className="text-slate-600">„Jestem terapeutą” → <TextLink href="/strefa-terapeuty">Poznaj Platformę Terapeuta</TextLink></p>
            <p className="text-slate-600">„Reprezentuję szkołę, przedszkole lub poradnię” → <TextLink href="/its-preschool">Poznaj GoBrain Pre &amp; School</TextLink></p>
          </div>
        </div>
      </section>
    </>
  );
}
