# Wersja WordPress (docelowa na gobrain.pl)

## Co tu jest
- `themes/gobrain-faithful` – motyw, który wyświetla gotowe strony z `dist/` i podstawia treści z panelu.
- `plugins/gobrain-editor` – panel GoBrain (oferta i ceny, programy, FAQ, teksty stron).
- `plugins/gobrain-migracja` – **nowe**: przekierowania 301 starych adresów (`redirects.json`, 56 pozycji), jeden adres kanoniczny,
  przełącznik indeksowania, wysyłka formularzy z potwierdzeniem dla nadawcy, walidacja ceny (> 0) i linku zakupu (tylko automater.pl),
  blokada listy użytkowników i xmlrpc, ukryte komentarze.

## Budowanie
```
npm run build:wordpress
```
Kopiuje gotowe strony do `themes/gobrain-faithful/dist` (z oznaczeniami do edycji w panelu).

## Przełączniki
- **Indeksowanie w Google**: Ustawienia → Czytanie → „Proś wyszukiwarki o nieindeksowanie”. Do dnia przełączenia zaznaczone.
- **Skrzynka na zgłoszenia z formularzy**: Ustawienia → Ogólne → „GoBrain: e-mail na zgłoszenia z formularzy”.
  Wysyłka używa `wp_mail` – na hostingu warto włączyć SMTP (np. wtyczka WP Mail SMTP), żeby maile nie trafiały do spamu.

## Ceny
GoBrain → Oferta i ceny → pole „Cena brutto”. Cena zmienia się wtedy na karcie produktu, w sklepie, we wszystkich tekstach
ze znacznikiem `{cena:…}` i w danych dla Google. **Kwotę w koszyku zmienia się osobno w Automaterze.**

## Kopia i powrót do starej wersji
1. Przed przełączeniem: pełna kopia plików i bazy obecnej strony (panel hostingu → kopia zapasowa, albo UpdraftPlus).
2. Nową stronę stawiamy najpierw na subdomenie testowej (np. nowa.gobrain.pl), z indeksowaniem wyłączonym.
3. Przełączenie = podmiana katalogu/bazy w uzgodnionej godzinie o najmniejszym ruchu.
4. Powrót: przywrócenie kopii z punktu 1 (ok. 15–30 minut).

## Czego tu jeszcze nie sprawdzono
Kod PHP przeszedł kontrolę składni, ale nie był uruchomiony na prawdziwym hostingu – trzeba go przetestować na subdomenie testowej
(formularze, przekierowania, zmiana ceny w panelu).
`ADRESY-DO-DECYZJI.txt` – 72 stare adresy (np. `/web_*`, `/pdf_*`) bez przekierowania: trzeba sprawdzić, czy to pliki lub aplikacje, które nadal działają.
