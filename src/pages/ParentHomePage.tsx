// Nowa strona główna – ścieżka rodzica. Teksty i kolejność sekcji: lista poprawek Anety Pakieły (punkty 1–23).
import { Helmet } from "react-helmet-async";
import { SEO } from "@/components/SEO";
import { DecisionNote, ProposalNote } from "@/components/site/kit";
import { Link } from "react-router-dom";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import type { ReactNode } from "react";
import { AUTOMATER_PRODUCTS } from "@/config/automater";
import { formatPrice, priceOf } from "@/config/prices";
import { asset } from "@/lib/asset";
import { allReviews } from "@/components/ReviewsCarousel";
import anetaImg from "@/assets/aneta-pakiela-new.webp";
import trainingVideo from "@/assets/hero-gobrain.mp4";
import { Ear, Brain, AudioLines, ListChecks, BookOpen, ArrowRight, ArrowDown, Plus, ArrowUpRight } from "lucide-react";
import { gb } from "@/components/site/brand";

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



/* ── Styl edytorski ─────────────────────────────────────────────
   Zdjęcia na całą szerokość, szeryfowe nagłówki (Instrument Serif), dużo bieli,
   cienkie linie zamiast kafelków. Kolor tylko w przycisku zakupu. */
const INK = "#16181D";
const PAPER = "#F5F1EA";
const ACCENT = "#E0602A";
const serif = { fontFamily: "'Instrument Serif', Georgia, serif", fontWeight: 400 } as const;

const photo = (name: string) => ({
  src: asset(`foto/${name}-2000.jpg`),
  srcSet: `${asset(`foto/${name}-1000.jpg`)} 1000w, ${asset(`foto/${name}-2000.jpg`)} 2000w`,
});

function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-6 md:px-10 ${className}`}>{gb(children)}</div>;
}
function Label({ n, children, light = false }: { n: string; children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] ${light ? "text-white/70" : "text-black/50"}`}>
      {gb(n && <><span>{gb(n)}</span><span className={`h-px w-10 ${light ? "bg-white/40" : "bg-black/25"}`} /></>)}<span>{gb(children)}</span>
    </p>
  );
}
function Display({ children, as: Tag = "h2", light = false, className = "" }: { children: ReactNode; as?: "h1" | "h2" | "h3"; light?: boolean; className?: string }) {
  return <Tag style={serif} className={`leading-[1.02] tracking-[-0.01em] ${light ? "text-white" : ""} ${className}`}>{gb(children)}</Tag>;
}
function P({ children, className = "", light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return <p className={`max-w-[58ch] text-[1.075rem] leading-[1.7] ${light ? "text-white/80" : "text-black/65"} ${className}`}>{gb(children)}</p>;
}
function Cta({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const cls = `group inline-flex min-h-14 items-center gap-3 rounded-full px-8 text-[0.95rem] font-semibold transition-colors ${light ? "bg-white text-black hover:bg-white/90" : "text-white hover:opacity-90"}`;
  const style = light ? undefined : { background: ACCENT };
  const inner = <>{gb(children)}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></>;
  return href.startsWith("http") ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{gb(inner)}</a> : <a href={href} className={cls} style={style}>{gb(inner)}</a>;
}
function Quiet({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const cls = `inline-flex items-center gap-2 border-b pb-0.5 text-[0.95rem] font-semibold ${light ? "border-white/50 text-white hover:border-white" : "border-black/30 hover:border-black"}`;
  return href.startsWith("/") ? <Link to={href} className={cls}>{gb(children)}</Link> : <a href={href} className={cls}>{gb(children)}</a>;
}
function FullPhoto({ name, alt, className = "", position = "50% 50%" }: { name: string; alt: string; className?: string; position?: string }) {
  const ph = photo(name);
  return <img src={ph.src} srcSet={ph.srcSet} sizes="100vw" alt={alt} loading="lazy" decoding="async" className={`w-full object-cover ${className}`} style={{ objectPosition: position }} />;
}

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
  const hero = photo("DSC01020");

  return (
    <div style={{ color: INK }} className="bg-white antialiased">
      <SEO
        title="Interaktywny trening słuchowy dla dzieci – GoBrain"
        description="Trening słuchowy dla dzieci od 5. roku życia. Ćwiczy uwagę i pamięć słuchową, rozumienie poleceń i funkcje ważne w nauce. Poziom zadań dopasowuje się do odpowiedzi dziecka."
        canonical="/"
      />
      <Helmet>
        <link rel="preload" as="image" href={hero.src} imageSrcSet={hero.srcSet} imageSizes="100vw" />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      </Helmet>

      {/* 1. HERO – zdjęcie na cały ekran */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pt-[72px]">
        <img src={hero.src} srcSet={hero.srcSet} sizes="100vw" alt="Dziewczynka z tabletem podczas treningu słuchowego GoBrain" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "60% 35%" }} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/0" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        <Wrap className="relative w-full pb-16 md:pb-24">
          <Label n="" light><span className="gb-word">Interaktywny trening słuchowy</span> dla dzieci</Label>
          <Display as="h1" light className="mt-6 max-w-[16ch] text-[3.1rem] md:text-[5.6rem]">Pomóż dziecku lepiej słuchać, koncentrować się i zapamiętywać polecenia.</Display>
          <P light className="mt-7"><span className="gb-word">GoBrain</span> to <span className="gb-word">interaktywny trening słuchowy</span> dla dzieci od 5. roku życia. Ćwiczy funkcje słuchowe ważne dla koncentracji, pamięci, rozumienia poleceń i uczenia się, a system dopasowuje poziom zadań do odpowiedzi dziecka.</P>
          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <Cta href="#czy-rozpoznajesz">Sprawdź, czy <span className="gb-word">GoBrain</span> jest dla mojego dziecka</Cta>
            <Quiet href="#trening" light>Zobacz, jak wygląda trening</Quiet>
          </div>
        </Wrap>
      </section>

      {/* Trzy sytuacje z domu – typograficzny pas */}
      <section style={{ background: PAPER }} className="py-14 md:py-20">
        <Wrap className="grid gap-8 md:grid-cols-3 md:gap-12">
          {gb(["Musisz kilka razy powtarzać polecenie?", "Dziecko łatwo się rozprasza?", "Zapomina, co przed chwilą usłyszało?"].map((q) => (
            <p key={q} style={serif} className="border-t border-black/15 pt-6 text-[1.9rem] italic leading-[1.15] md:text-[2.2rem]">{gb(q)}</p>
          )))}
        </Wrap>
      </section>

      {/* 2. Czy rozpoznajesz */}
      <section id="czy-rozpoznajesz" className="scroll-mt-20 py-24 md:py-36">
        <Wrap className="grid gap-16 lg:grid-cols-[5fr_7fr]">
          <div>
            <Label n="01">Rozpoznanie</Label>
            <Display className="mt-6 text-[2.6rem] md:text-[3.8rem]">Czy rozpoznajesz te trudności u swojego dziecka?</Display>
            <P className="mt-7">Nie zawsze problem polega na tym, że dziecko „nie słucha”. Czasem trudność dotyczy skupienia uwagi na informacji słuchowej, zapamiętania jej albo prawidłowego wykorzystania.</P>
          </div>
          <ol className="border-t border-black/15 lg:mt-2">
            {gb(PROBLEMS.map((p, i) => (
              <li key={p} className="flex gap-6 border-b border-black/15 py-5 md:py-6">
                <span className="w-6 shrink-0 pt-1 text-xs font-semibold tabular-nums text-black/40">{gb(String(i + 1).padStart(2, "0"))}</span>
                <span className="text-lg md:text-xl">{gb(p.charAt(0).toUpperCase() + p.slice(1))}</span>
              </li>
            )))}
          </ol>
        </Wrap>
      </section>

      <FullPhoto name="child-tablet-together" alt="Dziecko i rodzic razem przy treningu GoBrain na tablecie" className="h-[55vh] md:h-[80vh]" position="50% 60%" />

      {/* 3. Co trenuje */}
      <section id="co-trenuje" className="scroll-mt-20 py-24 md:py-36">
        <Wrap>
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
            <div>
              <Label n="02">Co ćwiczymy</Label>
              <Display className="mt-6 text-[2.6rem] md:text-[3.8rem]">Co trenuje <span className="gb-word">GoBrain</span>?</Display>
            </div>
            <P className="lg:pt-14"><span className="gb-word">GoBrain</span> poprzez interaktywne zadania angażuje funkcje słuchowe i poznawcze wykorzystywane każdego dnia podczas rozmowy, wykonywania poleceń i nauki.</P>
          </div>
          <div className="mt-16 grid border-t border-black/15 md:grid-cols-5">
            {gb(AREAS.map((a, i) => (
              <div key={a.t} className="border-b border-black/15 py-8 md:border-b-0 md:border-r md:px-6 md:py-10 md:first:pl-0 md:last:border-r-0">
                <p style={serif} className="text-5xl text-black/20">{gb(i + 1)}</p>
                <h3 className="mt-6 text-lg font-semibold leading-snug">{gb(a.t)}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-black/60">{gb(a.d)}</p>
              </div>
            )))}
          </div>
        </Wrap>
      </section>

      {/* 4. Prawdziwy trening */}
      <section id="trening" style={{ background: INK }} className="scroll-mt-20 py-24 text-white md:py-36">
        <Wrap>
          <Label n="03" light>Trening</Label>
          <Display light className="mt-6 max-w-[18ch] text-[2.6rem] md:text-[3.8rem]">Zobacz, jak wygląda trening <span className="gb-word">GoBrain</span></Display>
          <div className="mt-14 aspect-video overflow-hidden rounded-sm bg-black">
            <video src={trainingVideo} controls preload="none" poster={asset("screenshots/game-screenshot-1.webp")} playsInline className="h-full w-full object-contain">Twoja przeglądarka nie odtwarza wideo.</video>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {gb([
              ["Co dziecko słyszy?", "np. dźwięk, sekwencję dźwięków albo polecenie."],
              ["Co ma zrobić?", "np. rozpoznać, zapamiętać, uporządkować albo wskazać prawidłową odpowiedź."],
              ["Co dzieje się po odpowiedzi?", "Program analizuje reakcję i wykorzystuje ją przy dalszym doborze zadań."],
            ].map(([q, a]) => (
              <div key={q} className="border-t border-white/20 pt-6">
                <h3 style={serif} className="text-[1.9rem] leading-tight">{gb(q)}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{gb(a)}</p>
              </div>
            )))}
          </div>
          <DecisionNote id={10} />
        </Wrap>
      </section>

      {/* 5–6. Adaptacyjność – główny komunikat */}
      <section id="dopasowanie" className="scroll-mt-20 py-24 md:py-36">
        <Wrap>
          <Label n="04">Najważniejsze</Label>
          <Display className="mt-6 max-w-[20ch] text-[2.6rem] md:text-[4.4rem]"><span className="gb-word">GoBrain</span> dopasowuje trening do odpowiedzi dziecka</Display>
          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-16">
            <P>Dzieci różnią się tempem pracy i poziomem poszczególnych umiejętności. Dlatego w <span className="gb-word">GoBrain</span> dziecko nie musi rozpoczynać każdego ćwiczenia od tego samego poziomu.</P>
            <P>System analizuje udzielane odpowiedzi i na ich podstawie dopasowuje dalszy przebieg treningu. Rodzic nie musi sam decydować, które zadanie lub poziom trudności wybrać.</P>
          </div>
          <ol className="mt-20 grid border-t-2 border-black md:grid-cols-4" aria-label="Jak GoBrain dopasowuje trening">
            {gb(FLOW.map((step, i) => (
              <li key={step} className="border-b border-black/15 py-8 md:border-b-0 md:pr-8">
                <p style={serif} className="text-6xl md:text-7xl">{gb(i + 1)}</p>
                <p className="mt-4 text-lg leading-snug">{gb(step)}</p>
              </li>
            )))}
          </ol>
          <figure style={{ background: PAPER }} className="mt-20 px-8 py-12 md:px-16 md:py-16">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/50">Pierwsza sesja pomaga dopasować dalszy trening</h3>
            <p style={serif} className="mt-6 text-[1.8rem] leading-[1.25] md:text-[2.5rem]">Już podczas pierwszej sesji system analizuje odpowiedzi dziecka. Informacje te są wykorzystywane do dopasowania dalszego przebiegu treningu, w tym czasu i liczby kolejnych sesji.</p>
          </figure>
        </Wrap>
      </section>

      {/* 7. Parametry – duże liczby */}
      <section id="parametry" className="scroll-mt-20 border-t border-black/10 py-24 md:py-36">
        <Wrap>
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
            <div>
              <Label n="05">Zasady</Label>
              <Display className="mt-6 text-[2.6rem] md:text-[3.8rem]">Jak długo trwa trening <span className="gb-word">GoBrain</span>?</Display>
            </div>
            <div className="lg:pt-14">
              <P>Przebieg treningu jest dopasowywany indywidualnie na podstawie odpowiedzi dziecka. Cały trening obejmuje od 12 do 32 sesji. Czas pojedynczej sesji i liczba sesji są ze sobą powiązane — przy krótszych sesjach ich liczba może być większa, a przy dłuższych mniejsza.</P>
              <P className="mt-4">Rekomendujemy regularny trening minimum 3 razy w tygodniu.</P>
            </div>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-t border-black/15 md:grid-cols-4">
            {gb([
              ["5+", "Wiek", "od 5. roku życia"],
              ["12–32", "Liczba sesji", "cały trening"],
              ["3×", "W tygodniu", "rekomendowane minimum"],
              ["~", "Czas sesji", "dopasowywany indywidualnie"],
            ].map(([big, label, note]) => (
              <div key={label} className="border-b border-black/15 py-8 pr-4 md:border-b-0">
                <dd style={serif} className="text-6xl md:text-8xl">{gb(big)}</dd>
                <dt className="mt-3 text-sm font-semibold">{gb(label)}</dt>
                <p className="text-sm text-black/55">{gb(note)}</p>
              </div>
            )))}
          </dl>
          <DecisionNote id={2} />
        </Wrap>
      </section>

      <FullPhoto name="child-tablet-memo" alt="Dziecko wykonuje zadanie pamięciowe w GoBrain" className="h-[55vh] md:h-[75vh]" position="50% 45%" />

      {/* 8–9. Dlaczego dopasowuje się + technologia */}
      <section id="jak-dziala" className="scroll-mt-20 py-24 md:py-36">
        <Wrap className="grid gap-20 lg:grid-cols-2">
          <div>
            <Label n="06">Metoda</Label>
            <Display className="mt-6 text-[2.4rem] md:text-[3.2rem]">Dlaczego trening <span className="gb-word">GoBrain</span> dopasowuje się do dziecka?</Display>
            <ol className="mt-12 border-t border-black/15">
              {gb(WHY.map((w, i) => (
                <li key={w.t} className="grid grid-cols-[2.5rem_1fr] border-b border-black/15 py-6">
                  <span className="pt-1 text-xs font-semibold tabular-nums text-black/40">{gb(String(i + 1).padStart(2, "0"))}</span>
                  <div><h3 className="text-lg font-semibold">{gb(w.t)}</h3><p className="mt-1.5 leading-relaxed text-black/60">{gb(w.d)}</p></div>
                </li>
              )))}
            </ol>
          </div>
          <div>
            <Label n="07">Technologia</Label>
            <Display className="mt-6 text-[2.4rem] md:text-[3.2rem]">Jak działa adaptacyjny trening <span className="gb-word">GoBrain</span>?</Display>
            <div className="mt-12 border-t border-black/15">
              {gb(TERMS.map((t) => (
                <details key={t.t} className="group border-b border-black/15 py-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                    {gb(t.t)}<Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 max-w-[56ch] leading-relaxed text-black/60">{gb(t.d)}</p>
                </details>
              )))}
            </div>
            <ProposalNote>Objaśnienia terminów napisaliśmy my – do sprawdzenia przez Anetę.</ProposalNote>
          </div>
        </Wrap>
      </section>

      {/* 10. Kto stworzył */}
      <section id="kto-stworzyl" style={{ background: PAPER }} className="scroll-mt-20">
        <div className="grid lg:grid-cols-2">
          <img src={anetaImg} alt="Aneta Pakieła – twórczyni metody GoBrain" loading="lazy" className="h-[70vh] w-full object-cover lg:h-full lg:min-h-[90vh]" style={{ objectPosition: "50% 15%" }} />
          <div className="flex items-center px-6 py-20 md:px-16 lg:py-28">
            <div>
              <Label n="08">Twórczyni metody</Label>
              <Display className="mt-6 text-[2.6rem] md:text-[3.8rem]">Kto stworzył <span className="gb-word">GoBrain</span>?</Display>
              <p style={serif} className="mt-10 text-4xl">Aneta Pakieła</p>
              <p className="mt-2 text-black/60">Neurologopeda, surdologopeda, twórczyni metody <span className="gb-word">GoBrain</span></p>
              <P className="mt-8">Program <span className="gb-word">GoBrain</span> to efekt działań specjalistów z wielu dziedzin — połączenie doświadczenia i wiedzy merytorycznej poradni LogoMedic Anety Pakieły z pasją informatyczną i wiedzą o nowoczesnych technologiach firmy DGD Rafała Sadowskiego.</P>
              <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-black/15 pt-8">
                <div><dd style={serif} className="text-5xl">20+</dd><dt className="mt-2 text-sm text-black/60">lat praktyki klinicznej i terapeutycznej</dt></div>
                <div><dd style={serif} className="text-[1.9rem] leading-tight">Badania doktoranckie</dd><dt className="mt-2 text-sm text-black/60">Warszawski Uniwersytet Medyczny</dt></div>
              </dl>
              <p className="mt-10"><Quiet href="/szkolenia-i-webinary">Pełny profil i szkolenia</Quiet></p>
              <DecisionNote id={6}>Czy możemy pokazać nazwy i logotypy instytucji oraz rekomendacje? Na razie ich tu nie ma.</DecisionNote>
            </div>
          </div>
        </div>
      </section>

      {/* 11–12. Opinie */}
      <section id="opinie" className="scroll-mt-20 py-24 md:py-36">
        <Wrap>
          <Label n="09">Opinie</Label>
          <div className="mt-12 grid gap-14 md:grid-cols-3 md:gap-10">
            {gb(reviews.map((r) => (
              <figure key={r.name} className="border-t border-black/15 pt-8">
                <blockquote style={serif} className="text-[1.65rem] leading-[1.25]">„{gb(r.text)}”</blockquote>
                <figcaption className="mt-6 text-sm"><span className="font-semibold">{gb(r.name)}</span><span className="text-black/50"> — {gb(r.role)}</span></figcaption>
              </figure>
            )))}
          </div>
          <DecisionNote id={7} />
          <DecisionNote id={5}>Na tej stronie celowo nie ma procentów ani „potwierdzone klinicznie”. Które liczby mają źródło?</DecisionNote>
        </Wrap>
      </section>

      {/* 15. Dla kogo */}
      <section id="dla-kogo" className="relative">
        <FullPhoto name="child-tablet-game1" alt="Dziecko gra w ćwiczenie słuchowe GoBrain" className="h-[80vh] min-h-[520px]" position="50% 50%" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <Wrap className="absolute inset-x-0 bottom-0 pb-14 md:pb-20">
          <Display light className="max-w-[18ch] text-[2.4rem] md:text-[3.6rem]">Dla kogo przeznaczony jest <span className="gb-word">GoBrain</span>?</Display>
          <P light className="mt-6"><span className="gb-word">GoBrain</span> jest przeznaczony dla dzieci od 5. roku życia i może być wykorzystywany jako element wspierający rozwój funkcji słuchowych i poznawczych ważnych podczas nauki i codziennej komunikacji.</P>
        </Wrap>
      </section>

      {/* 13–14. Etap 1 i co dalej */}
      <section id="etap-1" className="scroll-mt-20 py-24 md:py-36">
        <Wrap className="grid gap-16 lg:grid-cols-[6fr_5fr] lg:items-end">
          <div>
            <Label n="10">Start</Label>
            <Display className="mt-6 text-[3rem] md:text-[5rem]">Zacznij od Etapu&nbsp;1</Display>
            <ul className="mt-10 border-t border-black/15">
              {gb(["Dla dzieci od 5. roku życia", "12–32 sesje", "Minimum 3 treningi tygodniowo", "Indywidualnie dopasowywany przebieg", "Trening w domu"].map((f) => (
                <li key={f} className="border-b border-black/15 py-4 text-lg">{gb(f)}</li>
              )))}
            </ul>
          </div>
          <div style={{ background: PAPER }} className="p-8 md:p-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/50"><span className="gb-word">ITS</span> <span className="gb-word">GoBrain</span> – Etap 1</p>
            <p style={serif} className="mt-4 text-7xl md:text-8xl">{gb(formatPrice("its-etap1"))}</p>
            <div className="mt-8"><Cta href={AUTOMATER_PRODUCTS.itsEtap1}>Rozpocznij Etap 1</Cta></div>
            <p className="mt-4 text-sm text-black/55">Kod aktywacyjny przychodzi e-mailem po opłaceniu zamówienia.</p>
            <DecisionNote id={1} />
          </div>
        </Wrap>
        <Wrap className="mt-20">
          <div className="grid gap-6 border-t border-black/15 pt-10 md:grid-cols-[5fr_7fr]">
            <h2 style={serif} className="text-3xl">Co dalej po Etapie 1?</h2>
            <div>
              <P>Etap 2 jest kontynuacją treningu i zawiera bardziej zaawansowane zadania. Nie musisz kupować obu etapów na początku. Najpierw dziecko rozpoczyna trening od Etapu 1, a decyzję dotyczącą dalszego treningu można podjąć później.</P>
              <p className="mt-5"><Quiet href="/sklep">Etap 2 w sklepie</Quiet></p>
            </div>
          </div>
        </Wrap>
      </section>

      {/* 16–17. FAQ */}
      <section id="faq" style={{ background: PAPER }} className="scroll-mt-20 py-24 md:py-36">
        <Wrap className="grid gap-14 lg:grid-cols-[5fr_7fr]">
          <div>
            <Label n="11">Pytania</Label>
            <Display className="mt-6 text-[2.6rem] md:text-[3.8rem]">Najczęściej zadawane pytania</Display>
            <p className="mt-8"><Quiet href="/pomoc">Nie ma Twojego pytania? Napisz do nas</Quiet></p>
          </div>
          <div className="border-t border-black/20">
            {gb(FAQ.map((it) => (
              <details key={it.q} className="group border-b border-black/20 py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <h3 className="text-lg font-semibold">{gb(it.q)}</h3>
                  <Plus className="mt-1 h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-[60ch] leading-relaxed text-black/65">{gb(it.a)}</p>
              </details>
            )))}
            <DecisionNote id={3}>W FAQ słuchawki są „opcjonalne”, w regulaminie „wymagane”. Które jest prawdziwe?</DecisionNote>
            <DecisionNote id={4} />
          </div>
        </Wrap>
      </section>

      {/* 21. Końcowe CTA – zdjęcie */}
      <section id="start" className="relative flex min-h-[85vh] items-center overflow-hidden">
        <FullPhoto name="DSC01020" alt="" className="absolute inset-0 h-full" position="60% 35%" />
        <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
        <Wrap className="relative w-full py-24 text-center">
          <Display light className="mx-auto max-w-[16ch] text-[3rem] md:text-[5rem]">Zacznij trening <span className="gb-word">GoBrain</span> od Etapu 1</Display>
          <p className="mx-auto mt-8 max-w-3xl text-sm font-semibold uppercase tracking-[0.18em] text-white/75">Dla dzieci od 5. roku życia · 12–32 sesje · minimum 3 razy w tygodniu · indywidualnie dopasowywany przebieg</p>
          <P light className="mx-auto mt-6 text-center">Rozpocznij od Etapu 1. System analizuje odpowiedzi dziecka i dopasowuje dalszy przebieg treningu.</P>
          <div className="mt-12 flex flex-col items-center gap-6">
            <Cta href={AUTOMATER_PRODUCTS.itsEtap1}>Rozpocznij trening dziecka</Cta>
            <Quiet href="#trening" light>Najpierw zobacz, jak działa <span className="gb-word">GoBrain</span></Quiet>
          </div>
        </Wrap>
      </section>

      {/* 20. Inne rozwiązania – małe, na dole */}
      <section className="border-b border-black/10 py-12">
        <Wrap className="grid gap-6 md:grid-cols-[1fr_1fr_1fr] md:items-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/50">Inne rozwiązania <span className="gb-word">GoBrain</span></p>
          <p className="text-black/70">Jestem terapeutą — <Quiet href="/strefa-terapeuty">Platforma Terapeuta</Quiet></p>
          <p className="text-black/70">Reprezentuję szkołę, przedszkole lub poradnię — <Quiet href="/its-preschool">Pre &amp; School</Quiet></p>
        </Wrap>
      </section>
    </div>
  );
}
