// Pytania do Anety. Ten sam numer pojawia się w żółtej ramce na stronie i na stronie /do-decyzji.
export type Decision = {
  id: number;
  title: string;
  /** Co jest napisane w różnych miejscach – po ludzku. */
  conflict: { where: string; says: string }[];
  question: string;
  options: string[];
  /** Co jeszcze trzeba zmienić po decyzji. */
  note?: string;
};

export const DECISIONS: Decision[] = [
  {
    id: 1,
    title: "Cena Etapu 1",
    conflict: [
      { where: "Sklep i karta produktu na stronie", says: "390 zł" },
      { where: "Strona Szkolenia (wartość kodu w bonusie)", says: "399 zł" },
      { where: "Twoja lista poprawek", says: "„250 zł … 399 zł”" },
    ],
    question: "Ile kosztuje Etap 1 dla rodzica?",
    options: ["250 zł", "390 zł", "399 zł", "Inna kwota"],
    note: "Po decyzji zmieniamy cenę w jednym miejscu na stronie i tę samą cenę w Automaterze (koszyk).",
  },
  {
    id: 2,
    title: "Liczba i długość sesji (oraz regulamin aplikacji)",
    conflict: [
      { where: "Twoja lista poprawek (nowa strona)", says: "12–32 sesje, czas sesji dopasowywany indywidualnie, min. 3× w tygodniu, od 5. roku życia" },
      { where: "Obecna strona ITS", says: "10–25 sesji" },
      { where: "Regulamin aplikacji", says: "„Czas trwania sesji: 30 minut dziennie”, wiek 4–12 lat" },
    ],
    question: "Czy wszędzie wpisujemy Twoje parametry (12–32 sesje, od 5. roku życia) i poprawiamy też regulamin aplikacji?",
    options: ["Tak, wszędzie, także w regulaminie", "Tak na stronie, regulamin zostaje bez zmian", "Inaczej (napiszę)"],
    note: "Regulamin to dokument prawny – zmiana w nim powinna mieć nową datę obowiązywania.",
  },
  {
    id: 3,
    title: "Słuchawki",
    conflict: [
      { where: "Regulamin aplikacji", says: "„Słuchawki: wymagane”" },
      { where: "Strefa terapeuty", says: "„zalecane”" },
      { where: "Twoje FAQ", says: "„opcjonalne”" },
    ],
    question: "Słuchawki są…",
    options: ["Wymagane", "Zalecane", "Opcjonalne"],
  },
  {
    id: 4,
    title: "Na czym działa GoBrain",
    conflict: [
      { where: "Strona główna i FAQ", says: "Komputer z Windows i Android" },
      { where: "Strefa terapeuty", says: "Windows 8/10/11, Android 7+" },
      { where: "Regulamin aplikacji", says: "Windows 7+, macOS 10.12+, ChromeOS, Android 8+, iOS 13+, przeglądarka" },
    ],
    question: "Jaka jest aktualna, sprawdzona lista urządzeń? (iPhone/iPad i Mac – tak czy nie?)",
    options: ["Windows + Android + przeglądarka", "Wszystko z regulaminu (też Mac i iPhone)", "Inna lista (napiszę)"],
  },
  {
    id: 5,
    title: "Liczby i „badania” na stronie",
    conflict: [
      { where: "Strona główna", says: "„Potwierdzona klinicznie”" },
      { where: "Strefa terapeuty", says: "„Potwierdzone badaniami na 5000+ dzieci”, „98%”, „100% skuteczność terapii”, „100+ Providerów”" },
      { where: "Szkolenia i bio", says: "„Ponad 500 certyfikowanych specjalistów” / „przeszkoliła ponad 500 terapeutów”" },
      { where: "Twoja lista (punkt 11)", says: "dane z doktoratu: ankiety użytkowników i porównanie wyników pierwszego i najlepszego" },
    ],
    question: "Które liczby możemy zostawić, bo mamy na nie dokument? Resztę usuwamy.",
    options: ["Zostawiamy tylko te z doktoratu (podam opis)", "Usuwamy wszystkie liczby na razie", "Podam listę liczb ze źródłami"],
    note: "Do czasu decyzji na nowej stronie rodzica nie pokazujemy żadnych procentów ani „potwierdzone klinicznie”.",
  },
  {
    id: 6,
    title: "Logotypy i nazwy instytucji, rekomendacje",
    conflict: [
      { where: "Obecna strona", says: "nazwy i logotypy uczelni, rekomendacja prof. Gałkowskiego, Warszawski Uniwersytet Medyczny" },
    ],
    question: "Czy mamy pisemną zgodę na używanie tych nazw, logotypów i rekomendacji?",
    options: ["Tak, na wszystkie", "Tylko na część (napiszę które)", "Nie – usuwamy"],
  },
  {
    id: 7,
    title: "Opinie rodziców i terapeutów",
    conflict: [
      { where: "Obecna strona", says: "22 opinie, wszystkie 5/5, imię i inicjał, plakietka „Zweryfikowana”" },
      { where: "Twoja lista (punkt 12)", says: "tylko prawdziwe, 3 rodzaje: rodzic, terapeuta, placówka" },
    ],
    question: "Czy te opinie są prawdziwe i czy autorzy zgodzili się na publikację?",
    options: ["Tak – zostawiamy wybrane 3", "Przyślę 3 prawdziwe opinie", "Na razie bez opinii"],
    note: "Plakietkę „Zweryfikowana” już usunęliśmy.",
  },
  {
    id: 8,
    title: "Kurs Provider – cena i co zawiera",
    conflict: [
      { where: "Strona Szkolenia", says: "ceny kursu nie ma; Platforma Terapeuta raz „gratis w kursie”, raz osobno za 799 zł" },
      { where: "Strona Szkolenia (bonusy)", says: "„ponad 1 190 zł” i w innym miejscu „1 198 zł”" },
      { where: "Wyliczenia zarobku", says: "150–250 zł, 200 zł, 600–700 zł, 500–800 zł" },
    ],
    question: "Ile kosztuje kurs Provider, co dokładnie dostaje uczestnik i jakie jedno wyliczenie zarobku zostawiamy?",
    options: ["Podam cenę i listę", "Bez ceny – „zapytaj o cenę”"],
  },
  {
    id: 9,
    title: "Gdzie mają przychodzić zgłoszenia i jaki telefon podajemy",
    conflict: [
      { where: "Różne strony", says: "gobrainterapeuta@gmail.com oraz kontakt@gobrain.pl" },
      { where: "Różne strony", says: "tel. 608 650 435 oraz 572 557 326" },
    ],
    question: "Jeden adres e-mail i jeden telefon dla klientów – które?",
    options: ["gobrainterapeuta@gmail.com", "kontakt@gobrain.pl", "Osobno: rodzice / terapeuci (napiszę)"],
  },
  {
    id: 10,
    title: "Ekrany „Zobacz, jak wygląda trening”",
    conflict: [
      { where: "Twoja lista (punkt 4)", says: "przy każdym ekranie: co dziecko słyszy, co ma zrobić, co się dzieje po odpowiedzi" },
      { where: "Podgląd", says: "opisy przy ekranach są ogólne – nie znamy dokładnie każdego zadania" },
    ],
    question: "Proszę o 2–3 zdania do każdego z 3 ekranów (albo wskazanie innych ekranów).",
    options: ["Przyślę opisy", "Wybierzmy inne ekrany (przyślę)"],
  },
  {
    id: 11,
    title: "Linki do 5 webinarów w WebToLearn",
    conflict: [
      { where: "Twój mail (Szkolenia)", says: "przy każdym webinarze bezpośredni link do WebToLearn" },
      { where: "Obecna strona", says: "5 nagrań jest na YouTube; linków do WebToLearn nie mamy" },
    ],
    question: "Proszę o 5 linków do WebToLearn (i informację, czy WebToLearn pozwala osadzić odtwarzacz na naszej stronie).",
    options: ["Przyślę linki", "Zostajemy przy YouTube"],
  },
  {
    id: 12,
    title: "Warsztat Karta Mowy – szczegóły",
    conflict: [
      { where: "Twój mail (Szkolenia)", says: "osobny formularz zgłoszeniowy na warsztat Karta Mowy" },
      { where: "Podgląd", says: "formularz gotowy; brakuje terminu, miejsca, ceny i skrzynki na zgłoszenia" },
    ],
    question: "Termin, miejsce/forma (online czy stacjonarnie), cena i na jaki e-mail mają przychodzić zgłoszenia?",
    options: ["Przyślę szczegóły", "Na razie „termin wkrótce”"],
  },
];

export const decision = (id: number) => DECISIONS.find((d) => d.id === id)!;
