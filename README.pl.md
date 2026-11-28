# Chess Hints

[![Pobierz](https://img.shields.io/badge/Pobierz-chess--hints.zip-2ea44f?style=for-the-badge)](https://github.com/stxxchu/Chess-best-move-extension/releases/latest/download/chess-hints.zip) [![Najnowsza wersja](https://img.shields.io/github/v/release/stxxchu/Chess-best-move-extension?style=for-the-badge&label=wersja&color=555)](https://github.com/stxxchu/Chess-best-move-extension/releases/latest)

[English](README.md)

Rozszerzenie do Brave, Chrome i Edge. Znajduje szachownicę na ekranie, rozpoznaje pozycję i podpowiada ruchy na wybranym poziomie, od najlepszych po najgorsze. Stockfish 14.1 działa lokalnie w przeglądarce na wszystkich rdzeniach procesora poza jednym, nic nie jest nigdzie wysyłane.

![Demo](docs/demo.gif)

## Co potrafi

- **Dowolna strona i motyw.** Plansza jest znajdowana na zrzucie karty, w obu orientacjach, także gdy jest rysowana w `<canvas>`.
- **Uczy się figur raz na stronę.** Wystarczy pokazać pozycję startową. Po zmianie zestawu figur samo to zauważy i poprosi o ponowną kalibrację.
- **Poziomy podpowiedzi:** Best, Excellent, Good, Average i Worst.
- **Oznaczenia ruchów jak na chess.com:** `!!` Brilliant, `!` Great, `★` Best, rysowane w rogu pola docelowego. Gdy wszystkie trzy podpowiedzi mają takie oznaczenie, czwarta przerywana strzałka pokazuje najlepszy ruch bez oznaczenia.
- **Pasek oceny** obok planszy.
- **Debiuty i pułapki:** wybierasz z listy gambit albo pułapkę z szybkim matem. Dopóki partia idzie tą linią, pierwsza podpowiedź to ruch z książki; gdy przeciwnik wpadnie w pułapkę, panel pokazuje mata; gdy wyjdzie z linii, prowadzi silnik.
- **Tryb matu** (`M`): pokazuje forsownego mata z całą drogą do niego, a gdy mata jeszcze nie ma, ruchy atakujące króla.
- **Tryb Auto** śledzi partię: wie, czyj jest ruch, pilnuje roszad i bicia w przelocie, czeka, gdy myśli przeciwnik.
- **Poprawianie źle rozpoznanego pola** kliknięciem na małej planszy. Poprawka jest zapamiętywana, więc kolejne skany już się nie mylą.
- **Szybkość:** pierwsze strzałki pojawiają się ok. 0,1 s po ruchu przeciwnika i dopracowują się, gdy silnik liczy głębiej.
- Panel jest po angielsku. Motyw ciemny i jasny, tryb kompaktowy, klawisze `1`–`5` zmieniają poziom.

![Oznaczenia i czwarta strzałka](docs/marks.png)

## Instalacja

1. Kliknij **Pobierz** na górze tej strony albo weź **`chess-hints.zip`** z [najnowszego wydania](../../releases/latest). Nie „Source code”: to całe repozytorium, a wtyczka jest w jego podfolderze `extension`.
2. Rozpakuj. W rozpakowanym folderze `manifest.json` jest od razu w środku.
3. Otwórz `brave://extensions` (albo `chrome://extensions`) i włącz **Tryb dewelopera**.
4. Kliknij **Załaduj rozpakowane** i wskaż ten folder.

Komunikat „Brak pliku manifestu lub nie można go odczytać” oznacza zły folder: wskaż ten, w którym leży `manifest.json` (w kodzie źródłowym to `extension`).

## Użycie

1. Otwórz planszę w pozycji startowej, kliknij ikonę Chess Hints (albo `Alt+Shift+C`), potem **Scan**. Pierwszy skan na nowej stronie to kalibracja.
2. Wybierz poziom i włącz **Auto**, żeby podpowiedzi odświeżały się po każdym ruchu.

| Klawisz | Działanie |
|---|---|
| `Alt+Shift+C` | pokaż / ukryj panel |
| `Alt+Shift+S` | skanuj teraz |
| `1`–`5` | zmień poziom (gdy panel jest otwarty) |
| `M` | włącz / wyłącz tryb matu |

Skróty można zmienić w `brave://extensions/shortcuts`.

## Poziomy

Silnik ocenia 12 najlepszych kandydatów. Każdy ruch dostaje kategorię według tego, ile szans na wygraną traci względem najlepszego, w tej samej skali co analiza partii na chess.com.

| Poziom | Ruchy |
|---|---|
| Best | najmocniejsze ruchy silnika |
| Excellent | strata do 2% |
| Good | strata 2–5% |
| Average | strata 5–10% |
| Worst | najsłabsze ruchy w pozycji (silnik sprawdza wtedy wszystkie legalne ruchy) |

Zmiana poziomu działa od razu, poza przejściem na „Worst” i z powrotem. Jeśli na danym poziomie nie ma trzech ruchów, lista jest uzupełniana lepszymi, nigdy gorszymi, i panel o tym informuje. Pomyłki i błędy pojawiają się wyłącznie na poziomie „Worst”, więc w pozycji z jednym ratującym ruchem pozostałe poziomy pokazują tylko ten ruch.

Oznaczenia `!!` i `!` są przybliżeniem, bo chess.com nie publikuje swoich zasad. Tutaj „Brilliant” to poświęcenie figury, które jest najlepszym lub prawie najlepszym ruchem, a „Great” to jedyny dobry ruch w pozycji.

## Debiuty

Wybierasz je z listy **Opening** pod poziomami. Dopasowywana jest pozycja, a nie kolejność ruchów, więc przestawienia też działają. Przy ruchu z książki nadal widać ocenę silnika: część tych gambitów jest obiektywnie wątpliwa, są tu dla pułapek.

| Debiut | Strona | Pomysł |
|---|---|---|
| Alien Gambit | białe | Caro-Kann: poświęcenie skoczka na f7 dla szybkiego ataku na króla. |
| Fried Liver Attack | białe | Partia włoska: po 5...Nxd5 poświęcenie skoczka na f7 wyciąga króla. |
| Scholar's Mate | białe | Hetman i goniec biją w f7. Mat w czterech ruchach, jeśli czarne nie uważają. |
| Légal's Mate | białe | Białe oddają hetmana: po ...Bxd1, Bxf7+ i Nd5 to mat. |
| Fool's Mate | czarne | Gdy białe osłabią króla ruchami f3 lub f4 i g4, Qh4 daje mata. |
| Stafford Gambit | czarne | Obrona rosyjska z oddanym pionem za szybki rozwój i pułapki. |
| Englund Gambit | czarne | Przeciw 1.d4: pion za wypad hetmana, który kończy się matem na ostatniej linii. |
| Blackburne Shilling Gambit | czarne | Partia włoska: 3...Nd4 zaprasza Nxe5, potem hetman i skoczek dają mata. |

## Tryb matu

Włączasz go przełącznikiem **♚ Mate** albo klawiszem `M`; kliknięcie poziomu go wyłącza.

- **Jest forsowny mat:** napis „Mate in N” nad planszą, strzałka Twojego następnego ruchu i cała droga do mata w panelu (Twój ruch, odpowiedź, Twój ruch… aż do mata). W trybie Auto prowadzi przez partię i odlicza.
- **Mata jeszcze nie ma:** do trzech grywalnych ruchów, które najmocniej atakują króla (szachy, odbieranie mu pól, podciąganie figur). Ruchy oddające materiał albo partię nie są pokazywane.
- **Przeciwnik ma forsownego mata:** ostrzeżenie i najlepsza obrona.

## Silnik

Stockfish 14.1 skompilowany do WebAssembly, liczy na wszystkich rdzeniach procesora poza jednym. Używa klasycznej oceny pozycji Stockfisha, więc cały silnik ma mniej niż 1 MB. Poziom Best liczy cztery linie, żeby najlepszy ruch dostał jak najwięcej czasu; pozostałe poziomy liczą dwunastu kandydatów, żeby je ocenić, a Worst sprawdza wszystkie legalne ruchy.

Pomiar na 16 pozycjach ze środka gry, 2 sekundy na ruch, sędzią jest długie liczenie Stockfisha 19 (komputer 16-rdzeniowy):

| Silnik | Średnia strata na ruch |
|---|---|
| Stockfish 19 lite, 1 wątek, 12 linii (do wersji 2.1.0) | 17,5 centypiona |
| Stockfish 14.1, 15 wątków, 12 linii | 7,8 centypiona |
| Stockfish 14.1, 15 wątków, 4 linie (poziom Best) | 5,1 centypiona |

## Szybkość

Czas od ruchu przeciwnika do pierwszych strzałek (`npm run bench`):

| Ustawienie strony | Czas |
|---|---|
| animacja figur wyłączona | ok. 90 ms |
| animacja figur włączona | ok. 300 ms, z czego ok. 200 ms to sama animacja |

Najszybciej działa przy wyłączonej animacji ruchu figur w ustawieniach strony. Chrome pozwala na dwa zrzuty karty na sekundę, więc przy bardzo szybkiej wymianie ruchów skan może chwilę poczekać.

## Coś nie działa?

W ustawieniach panelu (**Settings**) kliknij **Report a problem**. Otworzy się zgłoszenie na GitHubie z wypełnioną wersją, przeglądarką, stroną, pozycją i diagnostyką, a obraz planszy trafi do schowka, żeby wkleić go do zgłoszenia.

## Rozwój

```
cd tests
npm install
npm test
```

Opis skryptów testowych i wydawania wersji jest w [README po angielsku](README.md#development).

## Uczciwa gra

Używanie silnika w partiach z innymi ludźmi łamie regulaminy chess.com i lichess i kończy się banem. Chess Hints jest do analizy, zadań, gry z botami i nauki.

## Licencja

GPL-3.0. W `extension/engine/` jest Stockfish (GPL-3.0) w wersji z projektu stockfish.js (Nathan Rugg, Chess.com). Figury na zrzutach to zestaw cburnett (GPLv2+).
