// Nowa strona główna – ścieżka rodzica. Teksty i kolejność sekcji: lista poprawek Anety Pakieły (punkty 1–23).
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { BuyButton, TextLink, DecisionNote, ProposalNote } from "@/components/site/kit";
import type { ReactNode } from "react";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
import { formatPrice, priceOf } from "@/config/prices";
import { asset } from "@/lib/asset";
import { allReviews } from "@/components/ReviewsCarousel";
import heroImg from "@/assets/hero-child-headphones.webp";
import parentImg from "@/assets/parent-child-home.webp";
import tabletImg from "@/assets/child-tablet-fun.webp";
import anetaImg from "@/assets/aneta-pakiela-new.webp";
import trainingVideo from "@/assets/hero-gobrain.mp4";
import { Ear, Brain, AudioLines, ListChecks, BookOpen, ArrowRight, ArrowDown, Check, Play, Plus, Quote } from "lucide-react";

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


/* ── Wygląd: jeden spokojny system ──────────────────────────────
   Tło: kremowe / białe / granatowe pasy na zmianę. Akcent: niebieski marki.
   Pomarańczowy wyłącznie dla przycisków zakupu. Nagłówki duże, tekst max ~65 znaków w linii. */
const NAVY = "bg-[#0E2340]";
const CREAM = "bg-[#FBF7F1]";

function Band({ id, tone = "white", children, className = "" }: { id?: string; tone?: "white" | "cream" | "navy"; children: ReactNode; className?: string }) {
  const bg = tone === "cream" ? CREAM : tone === "navy" ? `${NAVY} text-white` : "bg-white";
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-28 ${bg} ${className}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}
function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-4 text-xs font-bold uppercase tracking-[0.18em] ${light ? "text-sky-300" : "text-primary"}`}>{children}</p>;
}
function Title({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return <h2 className={`text-[2rem] leading-[1.1] md:text-5xl font-extrabold tracking-tight ${light ? "text-white" : "text-[#0E2340]"} ${center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>{children}</h2>;
}
function Text({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return <p className={`mt-5 max-w-[62ch] text-lg leading-relaxed ${light ? "text-white/75" : "text-slate-600"} ${className}`}>{children}</p>;
}
function Img({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={`w-full object-cover ${className}`} />;
}

const AREA_TINTS = ["bg-sky-50 text-sky-700", "bg-violet-50 text-violet-700", "bg-emerald-50 text-emerald-700", "bg-amber-50 text-amber-700", "bg-rose-50 text-rose-700"];
const STATS = [
  { big: "5+", small: "lat", label: "Wiek", note: "od 5. roku życia" },
  { big: "12–32", small: "sesje", label: "Cały trening", note: "liczba zależy od przebiegu" },
  { big: "3×", small: "w tygodniu", label: "Rekomendowane minimum", note: "częstotliwość dobierana indywidualnie" },
  { big: "", small: "", label: "Czas sesji", note: "dopasowywany indywidualnie" },
];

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
    <div className="text-[#0E2340]">
      <SEO
        title="Interaktywny trening słuchowy dla dzieci – GoBrain"
        description="Trening słuchowy dla dzieci od 5. roku życia. Ćwiczy uwagę i pamięć słuchową, rozumienie poleceń i funkcje ważne w nauce. Poziom zadań dopasowuje się do odpowiedzi dziecka."
        canonical="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>

      {/* 1. HERO – problem, obietnica, jeden główny przycisk */}
      <section className={`${CREAM} relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28`}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-sky-200/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-sky-100">Interaktywny trening słuchowy dla dzieci</p>
            <h1 className="text-[2.4rem] leading-[1.05] md:text-6xl font-extrabold tracking-tight">Pomóż dziecku lepiej słuchać, koncentrować się i zapamiętywać polecenia.</h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-600">GoBrain to interaktywny trening słuchowy dla dzieci od 5. roku życia. Ćwiczy funkcje słuchowe ważne dla koncentracji, pamięci, rozumienia poleceń i uczenia się, a system dopasowuje poziom zadań do odpowiedzi dziecka.</p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <BuyButton href="#czy-rozpoznajesz" className="min-h-14 px-8 text-lg">Sprawdź, czy GoBrain jest dla mojego dziecka</BuyButton>
              <a href="#trening" className="inline-flex items-center gap-2 font-semibold text-[#0E2340] hover:text-primary"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ring-1 ring-slate-200"><Play className="h-4 w-4 ml-0.5" aria-hidden="true" /></span>Zobacz, jak wygląda trening</a>
            </div>
          </div>
          <div className="relative">
            <img src={heroImg} srcSet={`${asset("img/hero-child-headphones-640w.webp")} 640w, ${asset("img/hero-child-headphones-1280w.webp")} 1280w`} sizes="(max-width: 1024px) 100vw, 45vw" alt="Dziecko w słuchawkach podczas treningu słuchowego GoBrain" width={1280} height={1600} fetchPriority="high" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" />
            {/* Trzy sytuacje z domu jako „dymki” na zdjęciu */}
            <ul className="absolute -left-4 bottom-6 space-y-2 md:-left-10">
              {["Musisz kilka razy powtarzać polecenie?", "Dziecko łatwo się rozprasza?", "Zapomina, co przed chwilą usłyszało?"].map((q) => (
                <li key={q} className="w-fit rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-sm font-semibold shadow-lg ring-1 ring-slate-100">{q}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Czy rozpoznajesz – zdjęcie + spokojna lista zamiast siatki kafelków */}
      <Band id="czy-rozpoznajesz">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Img src={parentImg} alt="Rodzic rozmawia z dzieckiem w domu" className="aspect-[5/4] rounded-[2rem] order-2 lg:order-1" />
          <div className="order-1 lg:order-2">
            <Kicker>Krok 1 · Rozpoznanie</Kicker>
            <Title>Czy rozpoznajesz te trudności u swojego dziecka?</Title>
            <Text>Nie zawsze problem polega na tym, że dziecko „nie słucha”. Czasem trudność dotyczy skupienia uwagi na informacji słuchowej, zapamiętania jej albo prawidłowego wykorzystania.</Text>
            <ul className="mt-8 divide-y divide-slate-100">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex items-start gap-4 py-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100"><Check className="h-4 w-4 text-primary" aria-hidden="true" /></span>
                  <span className="text-[1.05rem] text-slate-800">{p.charAt(0).toUpperCase() + p.slice(1)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      {/* 3. Co trenuje – 5 obszarów, każdy w swoim kolorze */}
      <Band tone="cream" id="co-trenuje">
        <Kicker>Krok 2 · Co ćwiczymy</Kicker>
        <Title>Co trenuje GoBrain?</Title>
        <Text>GoBrain poprzez interaktywne zadania angażuje funkcje słuchowe i poznawcze wykorzystywane każdego dnia podczas rozmowy, wykonywania poleceń i nauki.</Text>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {AREAS.map(({ icon: Icon, t, d }, i) => (
            <div key={t} className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${AREA_TINTS[i]}`}><Icon className="h-6 w-6" aria-hidden="true" /></span>
              <h3 className="mt-5 text-lg font-bold leading-snug">{t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </Band>

      {/* 4. Prawdziwy trening – film + ekrany, trzy pytania raz, nie przy każdym ekranie */}
      <Band id="trening">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <Kicker>Krok 3 · Trening</Kicker>
            <Title>Zobacz, jak wygląda trening GoBrain</Title>
            <ol className="mt-10 space-y-7">
              {[
                ["Co dziecko słyszy?", "np. dźwięk, sekwencję dźwięków albo polecenie."],
                ["Co ma zrobić?", "np. rozpoznać, zapamiętać, uporządkować albo wskazać prawidłową odpowiedź."],
                ["Co dzieje się po odpowiedzi?", "Program analizuje reakcję i wykorzystuje ją przy dalszym doborze zadań."],
              ].map(([q, a], i) => (
                <li key={q} className="flex gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0E2340] text-lg font-bold text-white">{i + 1}</span>
                  <div><p className="text-lg font-bold">{q}</p><p className="mt-1 text-slate-600">{a}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="aspect-video overflow-hidden rounded-[1.5rem] bg-black shadow-2xl">
              <video src={trainingVideo} controls preload="none" poster={asset("screenshots/game-screenshot-1.webp")} playsInline className="h-full w-full object-contain">Twoja przeglądarka nie odtwarza wideo.</video>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {SCREENS.map((s) => <Img key={s.src} src={asset(s.src)} alt={s.alt} className="aspect-video rounded-xl ring-1 ring-black/5" />)}
            </div>
          </div>
        </div>
        <DecisionNote id={10} />
      </Band>

      {/* 5–6. Adaptacyjność – centralny komunikat, granatowy pas */}
      <Band tone="navy" id="dopasowanie">
        <Kicker light>Najważniejsze</Kicker>
        <Title light>GoBrain dopasowuje trening do odpowiedzi dziecka</Title>
        <Text light>Dzieci różnią się tempem pracy i poziomem poszczególnych umiejętności. Dlatego w GoBrain dziecko nie musi rozpoczynać każdego ćwiczenia od tego samego poziomu.</Text>
        <Text light className="mt-3">System analizuje udzielane odpowiedzi i na ich podstawie dopasowuje dalszy przebieg treningu. Rodzic nie musi sam decydować, które zadanie lub poziom trudności wybrać.</Text>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4" aria-label="Jak GoBrain dopasowuje trening">
          <span aria-hidden="true" className="absolute left-6 right-6 top-6 hidden h-0.5 bg-gradient-to-r from-sky-400/0 via-sky-400/60 to-sky-400/0 md:block" />
          {FLOW.map((step, i) => (
            <li key={step} className="relative flex gap-4 md:flex-col">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-400 text-lg font-extrabold text-[#0E2340] ring-8 ring-[#0E2340]">{i + 1}</span>
              <p className="text-lg font-semibold leading-snug text-white md:mt-2">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/10 md:p-9">
          <h3 className="text-xl font-bold text-white">Pierwsza sesja pomaga dopasować dalszy trening</h3>
          <p className="mt-3 max-w-[70ch] leading-relaxed text-white/75">Już podczas pierwszej sesji system analizuje odpowiedzi dziecka. Informacje te są wykorzystywane do dopasowania dalszego przebiegu treningu, w tym czasu i liczby kolejnych sesji.</p>
        </div>
      </Band>

      {/* 7. Parametry – duże liczby */}
      <Band id="parametry">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Kicker>Krok 4 · Zasady</Kicker>
            <Title>Jak długo trwa trening GoBrain?</Title>
            <Text>Przebieg treningu jest dopasowywany indywidualnie na podstawie odpowiedzi dziecka. Cały trening obejmuje od 12 do 32 sesji. Czas pojedynczej sesji i liczba sesji są ze sobą powiązane — przy krótszych sesjach ich liczba może być większa, a przy dłuższych mniejsza.</Text>
            <Text className="mt-3">Rekomendujemy regularny trening minimum 3 razy w tygodniu.</Text>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200 ring-1 ring-slate-200">
            {STATS.map((st) => (
              <div key={st.label} className="bg-white p-7">
                <dt className="text-sm font-semibold text-slate-500">{st.label}</dt>
                <dd className="mt-2">
                  {st.big ? <span className="text-5xl font-extrabold tracking-tight text-primary">{st.big}</span> : <span className="text-2xl font-extrabold leading-tight text-primary">Indywidualnie</span>}
                  {st.small && <span className="ml-2 text-lg font-semibold">{st.small}</span>}
                  <span className="mt-2 block text-sm text-slate-500">{st.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <DecisionNote id={2} />
      </Band>

      {/* 8–9. Dlaczego dopasowuje się + technologia (terminy w rozwijanych blokach) */}
      <Band tone="cream" id="jak-dziala">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Title>Dlaczego trening GoBrain dopasowuje się do dziecka?</Title>
            <ol className="mt-10 space-y-8">
              {WHY.map((w, i) => (
                <li key={w.t} className="flex gap-5">
                  <span className="text-3xl font-extrabold leading-none text-primary/30 tabular-nums">0{i + 1}</span>
                  <div><h3 className="text-lg font-bold">{w.t}</h3><p className="mt-1 leading-relaxed text-slate-600">{w.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Title>Jak działa adaptacyjny trening GoBrain?</Title>
            <p className="mt-5 text-slate-600">Kliknij termin, żeby zobaczyć wyjaśnienie.</p>
            <div className="mt-6 divide-y divide-slate-200 rounded-3xl bg-white px-6 shadow-sm ring-1 ring-black/5">
              {TERMS.map((t) => (
                <details key={t.t} className="group py-4 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {t.t}<Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="mt-2 leading-relaxed text-slate-600">{t.d}</p>
                </details>
              ))}
            </div>
            <ProposalNote>Objaśnienia terminów napisaliśmy my – do sprawdzenia przez Anetę.</ProposalNote>
          </div>
        </div>
      </Band>

      {/* 10. Kto stworzył */}
      <Band id="kto-stworzyl">
        <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative">
            <img src={anetaImg} alt="Aneta Pakieła – twórczyni metody GoBrain" width={640} height={800} loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl" style={{ objectPosition: "50% 15%" }} />
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5">
              <p className="font-bold">Aneta Pakieła</p>
              <p className="text-sm text-slate-600">Neurologopeda, surdologopeda, twórczyni metody GoBrain</p>
            </div>
          </div>
          <div className="pt-6 md:pt-0">
            <Kicker>Krok 5 · Zaufanie</Kicker>
            <Title>Kto stworzył GoBrain?</Title>
            <Text>Program GoBrain to efekt działań specjalistów z wielu dziedzin — połączenie doświadczenia i wiedzy merytorycznej poradni LogoMedic Anety Pakieły z pasją informatyczną i wiedzą o nowoczesnych technologiach firmy DGD Rafała Sadowskiego.</Text>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              <li className="rounded-2xl bg-[#FBF7F1] p-5"><p className="text-3xl font-extrabold text-primary">20+ lat</p><p className="mt-1 text-sm text-slate-600">praktyki klinicznej i terapeutycznej</p></li>
              <li className="rounded-2xl bg-[#FBF7F1] p-5"><p className="text-lg font-extrabold leading-snug">Badania doktoranckie</p><p className="mt-1 text-sm text-slate-600">Warszawski Uniwersytet Medyczny</p></li>
            </ul>
            <p className="mt-6"><TextLink href="/szkolenia-i-webinary">Pełny profil i szkolenia →</TextLink></p>
            <DecisionNote id={6}>Czy możemy pokazać nazwy i logotypy instytucji oraz rekomendacje? Na razie ich tu nie ma.</DecisionNote>
          </div>
        </div>
      </Band>

      {/* 11–12. Opinie: rodzic, terapeuta, placówka */}
      <Band tone="cream" id="opinie">
        <Title center>Co mówią rodzice, terapeuci i placówki</Title>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
              <Quote className="h-7 w-7 text-sky-300" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-[1.05rem] leading-relaxed text-slate-700">{r.text}</blockquote>
              <figcaption className="mt-6 border-t border-slate-100 pt-4 text-sm"><span className="font-bold">{r.name}</span><span className="block text-slate-500">{r.role}</span></figcaption>
            </figure>
          ))}
        </div>
        <DecisionNote id={7} />
        <DecisionNote id={5}>Na tej stronie celowo nie ma procentów ani „potwierdzone klinicznie”. Które liczby mają źródło?</DecisionNote>
      </Band>

      {/* 15. Dla kogo + 13. Etap 1 + 14. Etap 2 */}
      <Band id="etap-1">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Img src={tabletImg} alt="Dziecko ćwiczy z GoBrain na tablecie" className="aspect-[4/3] rounded-[2rem]" />
            <h2 className="mt-10 text-2xl font-extrabold">Dla kogo przeznaczony jest GoBrain?</h2>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-slate-600">GoBrain jest przeznaczony dla dzieci od 5. roku życia i może być wykorzystywany jako element wspierający rozwój funkcji słuchowych i poznawczych ważnych podczas nauki i codziennej komunikacji.</p>
          </div>
          <div>
            <Title>Zacznij od Etapu 1</Title>
            <div className="mt-8 rounded-[2rem] bg-white p-8 shadow-2xl ring-2 ring-orange-400 md:p-10">
              <h3 className="text-2xl font-extrabold">ITS GoBrain – Etap 1</h3>
              <ul className="mt-6 space-y-3">
                {["Dla dzieci od 5. roku życia", "12–32 sesje", "Minimum 3 treningi tygodniowo", "Indywidualnie dopasowywany przebieg", "Trening w domu"].map((f) => (
                  <li key={f} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />{f}</li>
                ))}
              </ul>
              <p className="mt-8 text-5xl font-extrabold tracking-tight">{formatPrice("its-etap1")}</p>
              <BuyButton href={AUTOMATER_PRODUCTS.itsEtap1} className="mt-6 w-full min-h-14 text-lg">Rozpocznij Etap 1</BuyButton>
              <p className="mt-3 text-center text-sm text-slate-500">Kod aktywacyjny przychodzi e-mailem po opłaceniu zamówienia.</p>
              <DecisionNote id={1} />
            </div>
            <div className="mt-8 border-l-4 border-slate-200 pl-5">
              <h2 className="font-bold">Co dalej po Etapie 1?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Etap 2 jest kontynuacją treningu i zawiera bardziej zaawansowane zadania. Nie musisz kupować obu etapów na początku. Najpierw dziecko rozpoczyna trening od Etapu 1, a decyzję dotyczącą dalszego treningu można podjąć później.</p>
              <p className="mt-2 text-sm"><TextLink href="/sklep">Etap 2 znajdziesz w sklepie</TextLink></p>
            </div>
          </div>
        </div>
      </Band>

      {/* 16–17. FAQ */}
      <Band tone="cream" id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Title>Najczęściej zadawane pytania</Title>
            <Text>Nie znalazłeś odpowiedzi? <TextLink href="/pomoc">Napisz do nas</TextLink></Text>
          </div>
          <div className="divide-y divide-slate-200 rounded-3xl bg-white px-6 shadow-sm ring-1 ring-black/5 md:px-8">
            {FAQ.map((it) => (
              <details key={it.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <h3 className="text-[1.05rem] font-semibold">{it.q}</h3>
                  <Plus className="mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-slate-600">{it.a}</p>
              </details>
            ))}
            <DecisionNote id={3}>W FAQ słuchawki są „opcjonalne”, w regulaminie „wymagane”. Które jest prawdziwe?</DecisionNote>
            <DecisionNote id={4} />
          </div>
        </div>
      </Band>

      {/* 21. Końcowe CTA */}
      <Band tone="navy" id="start">
        <div className="text-center">
          <Title light center>Zacznij trening GoBrain od Etapu 1</Title>
          <p className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2 text-sm font-semibold">
            {["Dla dzieci od 5. roku życia", "12–32 sesje", "minimum 3 razy w tygodniu", "indywidualnie dopasowywany przebieg"].map((c) => <span key={c} className="rounded-full bg-white/10 px-4 py-1.5 text-white/90 ring-1 ring-white/15">{c}</span>)}
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-white/75">Rozpocznij od Etapu 1. System analizuje odpowiedzi dziecka i dopasowuje dalszy przebieg treningu.</p>
          <BuyButton href={AUTOMATER_PRODUCTS.itsEtap1} className="mt-10 min-h-14 px-10 text-lg">Rozpocznij trening dziecka</BuyButton>
          <p className="mt-5"><a href="#trening" className="text-white/80 underline underline-offset-4 hover:text-white">Najpierw zobacz, jak działa GoBrain</a></p>
        </div>
      </Band>

      {/* 20. Inne rozwiązania – małe, na dole */}
      <section className="bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-slate-600 md:flex-row md:items-center md:gap-10">
          <p className="font-bold text-[#0E2340]">Inne rozwiązania GoBrain</p>
          <p>Jestem terapeutą → <TextLink href="/strefa-terapeuty">Poznaj Platformę Terapeuta</TextLink></p>
          <p>Reprezentuję szkołę, przedszkole lub poradnię → <TextLink href="/its-preschool">Poznaj GoBrain Pre &amp; School</TextLink></p>
        </div>
      </section>
    </div>
  );
}
