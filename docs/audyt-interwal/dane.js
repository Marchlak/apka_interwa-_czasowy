const AUDIT = {
 "features": [
  [
   "0",
   "Plan na dziś",
   "Plany → Dziś",
   "Bez aktywnej sesji dzień tygodnia wybiera pozycję z listy. Wtorek, piątek i sobota mają własne indeksy. Pozostałe dni wskazują pierwszy plan.",
   "F41 R20",
   "",
   "2"
  ],
  [
   "0",
   "Karty i podgląd",
   "Dotknij nagłówka planu",
   "Rozwiń lub zwiń listę. Zobacz liczbę serii, szacowany czas, cele, obciążenie i oznaczenia progresji. Trwający trening ma pierwszeństwo.",
   "F45 F95",
   "0",
   "10"
  ],
  [
   "0",
   "Szczegóły planu",
   "Plany → Szczegóły",
   "Sprawdź opis, obie przerwy, grupy, zamienniki, obciążenie i wyniki z poprzedniej sesji.",
   "F119 F138 Y69",
   "27,28"
  ],
  [
   "0",
   "Szybki start",
   "Start na karcie lub Rozpocznij trening",
   "Obie drogi przygotowują ciężary i czasy z historii. Nowa sesja używa kopii planu. Przy aktywnej sesji można do niej wrócić.",
   "F75 F127 A67 D16",
   "90,94,20"
  ],
  [
   "0",
   "Wznawianie treningu",
   "Trening w toku → Wróć do treningu",
   "Aktywna kopia planu pozostaje dostępna również po usunięciu oryginału. Pusta zakładka Trening prowadzi do planów.",
   "F42 F75 I225 R225",
   "90"
  ],
  [
   "0",
   "Zakończenie z listy",
   "Trening w toku → Zakończ trening",
   "Po potwierdzeniu zachowuje wyniki, a niewypełnione etapy oznacza jako brakujące.",
   "F82 A105 E273",
   "22,85",
   "3"
  ],
  [
   "0",
   "Kopiowanie",
   "Szczegóły → Kopiuj",
   "Kopia ma nowe ID planu i wpisów, ale zachowuje tożsamość ćwiczeń. Może korzystać ze wspólnej historii i ciężarów.",
   "A111 H10",
   "34"
  ],
  [
   "0",
   "Usuwanie planu",
   "Szczegóły → Usuń → potwierdzenie",
   "Usuwa plan z listy. Nie usuwa kopii w zapisanych treningach. Sprawdź rekomendację dnia po usunięciu.",
   "F157 R161",
   "90",
   "2"
  ],
  [
   "1",
   "Tworzenie i zapis planu",
   "Plany → Nowy lub Szczegóły → ołówek",
   "Nadaj nazwę, opis lub dzień oraz wskazówki. Zapis wymaga nazwy i przynajmniej jednej pozycji. Wyjście z edycji zmienionego planu wymaga decyzji.",
   "C31 C52 C73 R153",
   "24",
   "2"
  ],
  [
   "1",
   "Lista ćwiczeń",
   "Edytor → Dodaj, ołówek, strzałki, Usuń",
   "Zmiana kolejności odłącza przenoszone ćwiczenie. Usuwanie partnera może pozostawić oznaczenie grupy.",
   "C41 C45 C47",
   "",
   "8"
  ],
  [
   "1",
   "Tryby pracy",
   "Edytor ćwiczenia → tryb",
   "Wybierz Powtórzenia, Na czas lub Odhaczane. Ten ostatni wyłącza kilogramy i zapisuje wykonanie bez liczby powtórzeń.",
   "C103 M9 E80",
   "35,103",
   "5"
  ],
  [
   "1",
   "Liczba serii i cele",
   "Powtórzenia → Cel każdej serii",
   "Od 1 do 20 serii. Jedna liczba ustawia wspólny cel, lista po przecinku osobne cele 1–999. Dolnej granicy z planu źródłowego nie widać w schemacie.",
   "C92 C107 C143 U152",
   "43,24",
   "9"
  ],
  [
   "1",
   "Limit powtórzeń",
   "Powtórzenia → Limit czasu serii",
   "0 oznacza brak limitu. Dodatnia liczba do 86 400 s uruchamia zegar. Przy potwierdzeniu koniec czasu nie wpisuje sam wyniku.",
   "C108 E71 M50",
   "49,50",
   "5"
  ],
  [
   "1",
   "Czas i potwierdzenie",
   "Na czas → Czas każdej serii",
   "Ustaw 1–86 400 s i krok 1–3600 s. Dla zwykłego ćwiczenia czasowego możesz włączyć potwierdzenie końca.",
   "C110 C131 E71",
   "51,52",
   "6"
  ],
  [
   "1",
   "Lewa i prawa strona",
   "Osobno lewa i prawa",
   "Silnik tworzy dwa kroki na serię. Strony mają wspólny cel i ustawienie ciężaru, ale zapisują oddzielne wyniki.",
   "C119 E14 M93",
   "46,47,10",
   "1"
  ],
  [
   "1",
   "Serie łączone",
   "Połącz z poprzednim",
   "Sąsiedzi tworzą rundę. Liczbę rund ustala największa liczba serii. Odpoczynek wyznacza ostatni uczestnik danej rundy.",
   "C60 M81 E10",
   "48,67,100",
   "8"
  ],
  [
   "1",
   "Ciężar i progresja",
   "Dodatkowy ciężar → Progresja ciężaru",
   "Ustaw początkowe kg oraz automatyczną propozycję i jej krok. Domyślnie 1,25 kg. Krok obsługuje ułamki.",
   "C120 C125 M33",
   "42,44,24"
  ],
  [
   "1",
   "Przejścia i przerwy",
   "Edytor → Przejścia między etapami",
   "Ustaw dwa czasy i opcjonalne potwierdzenie końca przerwy. Wpisz wskazówki do ćwiczenia. Przejście do serii na czas nadal może wymagać Start.",
   "C134 C137 C139 E47",
   "55,63,41"
  ],
  [
   "2",
   "Dostosowanie sesji",
   "Szczegóły → Dostosuj trening",
   "Przed startem przejrzyj roboczą kopię planu. Start używa jej bieżących wartości. Część ustawień zapisuje się nawet bez startu.",
   "F160 F230 A113",
   "16,26"
  ],
  [
   "2",
   "Ciężar przed startem",
   "Dostosuj trening → Ciężar",
   "Każda poprawna wartość trafia do kolejki zapisu według exerciseId. Puste pole przywraca propozycję, błędna wartość blokuje start. Przecinek i kropka są dozwolone.",
   "F190 R136 M137",
   "2,26,95,96,97"
  ],
  [
   "2",
   "Guma i własna jednostka",
   "Edytuj obciążenie w planie, przygotowaniu lub edytorze",
   "Łącz kg, opór gumy i własną jednostkę albo wyłącz wszystko. W planie i przygotowaniu zapis jest trwały. W edytorze czeka na zapis planu. Dodatki nie zwiększają progu progresji kg.",
   "L32 L55 R163 M58 E315",
   "",
   "11"
  ],
  [
   "2",
   "Zamiennik ćwiczenia",
   "Przygotowanie GÓRY A → Zamień na Dipy",
   "Wariant zmienia exerciseId, ustawienia obciążenia i historię. Sam wybór dotyczy przygotowywanej sesji.",
   "F177 R163 H10",
   "33"
  ],
  [
   "2",
   "Dwie długości przerwy",
   "Dostosuj trening → przerwy",
   "Zapisz osobno czas między seriami i przed następnym ćwiczeniem. Zakres 0–3600 s. Zero wyłącza wybraną przerwę. Zmiana przelicza czas planu.",
   "T21 F218 R185",
   "3,16,63,102"
  ],
  [
   "2",
   "Szacowany czas",
   "Karta planu lub informacja przed startem",
   "Rozpiska bierze kroki z silnika. Seria bez limitu to szacunkowo 45 s, odhaczenie 60 s. Pauzy i czas na decyzje są pomijane.",
   "D22 T85 F69",
   "98,99,100,101,103"
  ],
  [
   "2",
   "Poprzednie serie",
   "Plan i przygotowanie → wyniki",
   "Łączy historię po ćwiczeniu i trybie. Preferuje ten sam wpis, odróżnia strony oraz brak wyniku od pominięcia.",
   "H10 Y32 Y69",
   "27,28,29,30,32,34",
   "4"
  ],
  [
   "3",
   "Dziennik serii",
   "Tabela na ekranie treningu",
   "Porównuj bieżący wynik z poprzednim. Przy grupie widać partnerów. Okno tabeli podąża za aktywną pozycją. Górny licznik uwzględnia też braki i pominięcia.",
   "J35 J50 W92 W127",
   "6,7,8,15",
   "10"
  ],
  [
   "3",
   "Wpisanie powtórzeń",
   "Kafelki, przyciski −/+ lub liczba",
   "Domyślnie ostatni wynik tej strony albo cel. Kafelki pokazują do 12 liczb kończących się na celu. Ręcznie można wpisać 0–999.",
   "W57 W288 J207 E345",
   "91,15"
  ],
  [
   "3",
   "Zmiana bieżącego ciężaru",
   "Przytrzymaj, aby odblokować kg",
   "Kroki minus i plus lub ręczny wpis zmieniają obciążenie wpisu w kopii sesji. Zapisane wcześniej wyniki mają własne wartości.",
   "W275 J179 E303",
   "15,86"
  ],
  [
   "3",
   "Ciężar nadchodzącej serii",
   "Przygotuj → ołówek lub przytrzymanie ±5 s",
   "Cel wybiera ID kroku. Silnik zapisuje zmianę we wpisie ćwiczenia, więc może objąć także bieżącą stronę.",
   "W75 W259 W390 E292",
   "5",
   "1"
  ],
  [
   "3",
   "Zapowiedź i wskazówki",
   "Następne ćwiczenie → data lub ikona informacji",
   "W zależności od miejsca pokazuje serię, wcześniejsze wyniki, ciężar i opis. Przy zmianie ćwiczenia zapowiedź może sięgnąć do starszego wykonania.",
   "W79 W184 W252 W369",
   "9,31",
   "4"
  ],
  [
   "3",
   "Zapis serii",
   "Zapisz serię, Zapisz czas lub Wykonane",
   "Zapisuje rzeczywisty wynik i przechodzi dalej w jednej zmianie sesji. Zapis przed końcem timera uwzględnia wykonany czas.",
   "W310 E80 R235",
   "54,20"
  ],
  [
   "3",
   "Bez wyniku",
   "Bez wyniku lub opcje rozgrzewki",
   "Przechodzi o jeden etap. Zapisuje MISSING zamiast zera. Nie zalicza celu.",
   "W94 E80",
   "45,106"
  ],
  [
   "3",
   "Pominięcie ćwiczenia",
   "Przytrzymaj Pomiń",
   "Pomija pozostałe serie bieżącego wpisu, zachowuje wcześniejsze wyniki i pozostałe rundy partnera. Samo dotknięcie nie wystarcza.",
   "W422 E262",
   "11,13,14,69,70",
   "4"
  ],
  [
   "3",
   "Cofanie o etap",
   "Strzałka Cofnij o jeden etap",
   "Wraca po odwiedzonych krokach. Powrót do odpoczynku przywraca pełny czas. Powrót do serii usuwa jej wynik. Można cofnąć pominięcie.",
   "W110 E237 E249",
   "12,73,77,78,79,80,81,82"
  ],
  [
   "3",
   "Korekta w tabeli",
   "Dotknij zapisanej serii",
   "Rozwiń ukończone ćwiczenie lub popraw wynik w dzienniku. Przytrzymanie odblokowuje pole kg. Można uzupełnić brak.",
   "W230 J125 J148 E281",
   "15,20"
  ],
  [
   "3",
   "Wyniki podczas treningu",
   "Ikona wyników → Bieżące wyniki",
   "Podgląd całej sesji. Edycja aktywnego treningu dotyczy kroków z istniejącym wpisem. Przycisk ekranu i systemowe Wstecz mają osobne ścieżki.",
   "A120 A126 I168 A71",
   "",
   "12"
  ],
  [
   "3",
   "Zakończenie i podsumowanie",
   "Krzyżyk → Zakończ i zapisz",
   "Potwierdzenie kończy przed czasem. Po ostatnim kroku silnik kończy sam bez końcowej przerwy. Z ekranu treningu przechodzi do szczegółów.",
   "W415 E273 A83 E48",
   "85,98,22",
   "3"
  ],
  [
   "3",
   "Układ ekranu",
   "Obróć ekran lub zwiększ czcionkę",
   "W poziomie dwie kolumny. Małe okno lub duża czcionka uruchamiają zwarty układ i zmieniają liczbę widocznych wierszy.",
   "W107 W330 J42",
   "6,7,8"
  ],
  [
   "4",
   "Rozgrzewka",
   "Start planu z ćwiczeniem Rozgrzewka",
   "Timer uruchamia się od razu. Niebieski panel, korekta o 5 s i menu opcji. Koniec zapisuje czas i prowadzi dalej.",
   "M46 E124 W358",
   "40,53,9",
   "6"
  ],
  [
   "4",
   "Ręczny start timera",
   "Seria czasowa → Start",
   "Każda strona osobno czeka na uruchomienie. Widok zegara pokazuje wykonany czas i limit. Start dostępny też w powiadomieniu.",
   "E64 W310 S124",
   "41,10",
   "7"
  ],
  [
   "4",
   "Pauza i wznowienie",
   "Dotknij zegara lub przycisku pauzy",
   "Zamraża pozostały czas i czas wykonania. Wznowienie odbudowuje termin. Pauza nie działa podczas oczekiwania na Start lub potwierdzenie.",
   "W90 W237 E94",
   "56,108"
  ],
  [
   "4",
   "Koniec odliczania",
   "Upływ czasu → potwierdź lub przejdź dalej",
   "AUTO kończy krok, CONFIRM czeka na decyzję. Oczekiwanie nie powiększa wyniku czasowego. Automatyczny koniec serii powtórzeń bez wyniku zapisuje brak.",
   "E71 E80",
   "49,50,51,52,55",
   "5"
  ],
  [
   "4",
   "Jednorazowa korekta",
   "Podczas przerwy dotknij −5 s lub +5 s",
   "Zmienia wyłącznie bieżącą przerwę. Można wydłużyć zakończone oczekiwanie albo skrócić odliczanie.",
   "W151 E138 E144",
   "5,57,58,59"
  ],
  [
   "4",
   "Stała korekta przerw",
   "Przerwa → ustawienia → Zapisz na stałe",
   "Wybierz typ i sprawdź nazwę właściciela. Zmiana dotyczy sesji i wpisu planu, uwzględnia upływ czasu. Zero usuwa dany odpoczynek z dalszego przebiegu.",
   "W345 T46 R196 E151",
   "21,38,39,60,61,64,65,66"
  ],
  [
   "4",
   "Wcześniejszy koniec przerwy",
   "Zacznij serię teraz lub Zakończ przerwę",
   "Przechodzi do kolejnego kroku bez zmiany długości następnych odpoczynków.",
   "W318 E82 S106",
   "55"
  ],
  [
   "5",
   "Lista treningów",
   "Historia → Treningi",
   "Sesje od najnowszej. Dotknięcie otwiera szczegóły. Ostatnia karta ma podgląd, rozwijanie listy, braki, postęp i wykresy.",
   "I33 I54 I72",
   "0",
   "10"
  ],
  [
   "5",
   "Progres ćwiczeń",
   "Historia → Progres ćwiczeń",
   "Rozwiń ćwiczenie i wybierz datę. Wykres przedstawia maksymalne kg, a bez ciężaru czas lub powtórzenia. Pomija rozgrzewkę i punkty odhaczane.",
   "I89 I103 I124",
   "",
   "13"
  ],
  [
   "5",
   "Poprawienie historii",
   "Podsumowanie → seria → Popraw wynik",
   "Zmień kg, powtórzenia lub sekundy. Puste pole liczby oznacza brak. Korekta ostatniej sesji wpływa na następną sugestię.",
   "I166 W439 E281",
   "20,87"
  ],
  [
   "5",
   "Propozycja obciążenia",
   "Po zaliczeniu wszystkich celów",
   "Wymagane są wszystkie serie i strony, identyczny ciężar i aktywna progresja. Program dodaje krok jeden raz. Nowszy ręczny wpis ma pierwszeństwo.",
   "E315 E324 D16",
   "42,43,44,45,46,86,96,97",
   "3"
  ],
  [
   "5",
   "Dłuższy cel czasowy",
   "Podsumowanie → + sekundy na następny trening",
   "Przycisk przełącza podwyżkę raz na ćwiczenie i sesję. Późniejsza edycja czasu planu ma pierwszeństwo.",
   "I182 E308 E335",
   "88,93"
  ],
  [
   "5",
   "Historia między planami",
   "To samo ćwiczenie w dwóch planach",
   "Wznosy bokiem w obu planach GÓRA współdzielą historię przez exerciseId. Nazwa sama nie łączy dwóch wpisów. Warianty mają osobne ID.",
   "H10 E324 M16",
   "33,34",
   "4"
  ],
  [
   "6",
   "Dzwonki",
   "Ustawienia → Dźwięk",
   "Gong pracy i osobny dzwonek przerwy korzystają z głośności multimediów. Sygnały zależą od zmiany etapu, potwierdzenia i zakończenia.",
   "I205 S133 B19",
   "105,106,107,108,111",
   "7"
  ],
  [
   "6",
   "Przypomnienia",
   "Limit serii powtórzeń z potwierdzeniem",
   "Po upływie limitu dźwięk wraca co 10 s do potwierdzenia, bez ponownej wibracji. Dla ćwiczenia czasowego brak cyklicznych przypomnień.",
   "S58 B16",
   "36,37,19"
  ],
  [
   "6",
   "Lektor offline",
   "Ustawienia → Lektor",
   "Polski głos zapowiada nazwę, numer serii i stronę. Osobny przełącznik. Mowa może czekać na uruchomienie silnika. Zmiana etapu przerywa starą zapowiedź.",
   "B5 S154 V123",
   "109,110,17,18"
  ],
  [
   "6",
   "Próba i instalacja głosu",
   "Sprawdź lektora lub Pobierz polski głos",
   "Pokazuje stan głosu, odtwarza próbkę, kieruje do ustawień Androida i ponawia sprawdzenie po powrocie.",
   "N26 N34 N42 V90",
   "17,18"
  ],
  [
   "6",
   "Wibracje",
   "Ustawienia → Wibracja",
   "Niezależne od dźwięku. Od API 26 dwa impulsy, na starszych urządzeniach jeden impuls 300 ms.",
   "I208 S149"
  ],
  [
   "6",
   "Podtrzymanie ekranu",
   "Ustawienia → Włączony ekran",
   "Aktywna sesja i włączona opcja ustawiają flagę okna. To osobny mechanizm od utrzymywania pracy procesora.",
   "A73 I209"
  ],
  [
   "6",
   "Sterowanie z powiadomienia",
   "Powiadomienie aktywnego treningu",
   "Otwórz aplikację, uruchom timer, wstrzymaj, wznów lub zakończ przerwę. Dostępność akcji zależy od stanu i zgody na powiadomienia.",
   "S99 S115 A62",
   "25"
  ],
  [
   "6",
   "Praca w tle i blokada",
   "Zgaś ekran podczas odliczania",
   "Usługa pierwszoplanowa sprawdza termin co około 200 ms. Blokada CPU obejmuje także oczekiwanie na dźwiękowe przypomnienia. Odmowa powiadomień nie zmienia logiki zegara.",
   "S72 S84 X4",
   "23,25",
   "14"
  ],
  [
   "6",
   "Wskazówki tygodniowe",
   "Ustawienia → opis tygodnia",
   "Notatka o bieganiu, wolnym i masażu pochodzi z danych startowych. Nie tworzy osobnych treningów w kalendarzu.",
   "I215 R124 Z3"
  ],
  [
   "7",
   "Pierwsze uruchomienie",
   "Automatycznie przy otwarciu bazy",
   "Importuje cztery plany raz. Znacznik starter-v1 chroni przed ponownym importem po usunięciu planu.",
   "R73 Z4",
   "1,92"
  ],
  [
   "7",
   "Aktualizacja starych planów",
   "Jednorazowe operacje na danych",
   "Osobne znaczniki dla przerw oraz obciążeń. Dopasowanie wpisów po ID. Warto osobno sprawdzić zachowanie ręcznych ustawień kilogramów i gumy.",
   "R81 R95",
   "4",
   "11"
  ],
  [
   "7",
   "Trwałość lokalna",
   "Po każdym zatwierdzonym zapisie",
   "Room ma trzy tabele. Plany i sesje to dokumenty JSON. Metadane obejmują zapamiętane kg. Cztery opcje interfejsu przechowuje DataStore.",
   "R15 R122 P13",
   "1,2,3,90"
  ],
  [
   "7",
   "Jedna aktywna sesja",
   "Próba drugiego startu",
   "Sprawdzenie wewnątrz transakcji blokuje równoległy start. Kopia planu zachowuje parametry użyte przy starcie.",
   "R225 E32",
   "90,1"
  ],
  [
   "7",
   "Ochrona przed podwójnym zapisem",
   "Szybkie kliknięcia, timer i powiadomienie",
   "Muteks i transakcja serializują zmiany. Przekazana stara rewizja jest odrzucana. Wybrane operacje z null pomijają kontrolę wersji.",
   "A119 A127 R235 S103",
   "1"
  ],
  [
   "7",
   "Odtworzenie po zamknięciu",
   "Ponownie otwórz aplikację",
   "W ramach tego samego uruchomienia systemu zachowuje termin i historię cofania. Obsługuje też starsze sesje bez listy odwiedzonych kroków.",
   "R115 E102 E218",
   "76,82,83,89"
  ],
  [
   "7",
   "Restart urządzenia",
   "Powrót po restarcie Androida",
   "Zmiana numeru rozruchu zwykle przywraca pauzę i pełny czas etapu. Nierozpoczęta seria na czas nadal czeka na Start.",
   "R68 E118",
   "89,41"
  ],
  [
   "7",
   "Błędy odczytu i zapisu",
   "Komunikaty przy otwieraniu i edycji",
   "Błąd otwarcia zatrzymuje ładowanie. Błędy zapisu są prezentowane na ekranie. Odczyt ustawień po błędzie wejścia lub wyjścia używa domyślnych wartości.",
   "R127 R144 A56 P17"
  ]
 ],
 "issues": [
  [
   "1",
   "JVM",
   "Ciężar następnej strony zmienia wynik bieżącej",
   "Ćwiczenie na czas, dwie strony. Uruchom lewą z 8 kg, ustaw 12 kg w zapowiedzi prawej i zapisz obie po 20 s.",
   "Wynik lewej wyniósł 12 kg. Obie strony odczytują ten sam wpis planu. setUpcomingWeight odnajduje krok, po czym zmienia ciężar całego ćwiczenia. Zapis poprzedza faktyczne użycie nowego ciężaru.",
   "Oddzielić ciężar bieżącego kroku od przyszłych ustawień. Dodać test 8 → 12 kg i sprawdzić cofnięcie, odtworzenie i starsze sesje.",
   "W259 W390 E292 E89",
   "Jaki zakres ma zmiana z zapowiedzi?",
   "Od wskazanej serii dalej/Tylko wskazany krok/Całe ćwiczenie łącznie z bieżącą stroną"
  ],
  [
   "1",
   "SQL",
   "Karta „Dziś” zmienia plan po edycji",
   "W pamięci odtworzono sortowanie czterech planów startowych i zapis GÓRY A z nowym updatedAt. Porównano poniedziałek, wtorek, piątek i sobotę.",
   "Kolejność GÓRA A → DÓŁ A → GÓRA B → DÓŁ B przesunęła się o jedno miejsce. Poniedziałek wskazuje DÓŁ A. Karta używa indeksu po sortowaniu według daty modyfikacji. Środa, czwartek i niedziela także wskazują pierwszy plan.",
   "Przypisać dni do stabilnych ID i jawnie obsłużyć wolne dni. Sprawdzić edycję, trwałą zmianę przerwy, kopię i usunięcie.",
   "F41 R20 R158 R222 Z3",
   "Co ma wyznaczać trening dnia?",
   "Jawny dzień przypisany do planu/Kolejka po ostatniej sesji/Wybieram sam bez podpowiedzi"
  ],
  [
   "2",
   "JVM",
   "Propozycja może pochodzić z niewykonanej serii",
   "Zapisz pierwszą serię z 20 kg, ustaw następną na 30 kg i zakończ przed jej rozpoczęciem.",
   "Wyniki 2 i 3 otrzymały status MISSING i 30 kg. Kolejna propozycja to 30 kg bez podwyżki. Funkcja suggest bierze ostatni niepusty ciężar bez sprawdzenia statusu.",
   "Jeśli liczy się wykonanie, wybierać ostatni RECORDED z ciężarem. Osobno oznaczać zamiar użycia innego obciążenia. Sprawdzić także zakończenie przed pierwszą serią.",
   "E273 E329 E335",
   "Po przedwczesnym zakończeniu jaki ciężar podpowiedzieć?",
   "Ostatnio wykonany/Ostatnio ustawiony/Pytaj przy następnym starcie"
  ],
  [
   "2",
   "JVM",
   "Trzy znaczenia poprzedniego treningu",
   "Wykonaj 8 powtórzeń z 20 kg, w kolejnej sesji pomiń całe ćwiczenie. Porównaj dziennik, zapowiedź innego ćwiczenia i propozycję.",
   "Dziennik bierze nowsze pominięcie. Zapowiedź z wymogiem zapisanego wyniku sięga do starszej sesji. Progresja pomija całkowicie pominięte ćwiczenie i proponuje 21,25 kg. Testy historii sprawdzają oba warianty osobno.",
   "Nazwać obie daty w UI i ustalić jedną regułę dla podwyżki. Dodać test łączący wszystkie trzy odczyty oraz rozróżnić SKIPPED i MISSING.",
   "J39 W79 H10 E324",
   "Co z podwyżką po pominięciu całego ćwiczenia?",
   "Wstrzymaj podwyżkę/Użyj ostatniego wykonania/Pokaż obie możliwości"
  ],
  [
   "2",
   "Kod + JVM",
   "Niewidoczny tryb automatyczny może zakończyć serię",
   "W Na czas wyłącz potwierdzenie. Zmień tryb na Powtórzenia, wpisz cel i limit 10 s. Osobno sprawdzono w silniku taki zestaw parametrów.",
   "Edytor zachowuje workTransition, choć ukrywa przełącznik. Silnik po 10 s przeszedł dalej z MISSING. Podobnie tryb Odhaczane może odziedziczyć dwie strony. Przebieg kliknięć wymaga testu UI.",
   "Przy zmianie trybu normalizować nieaktywne pola i walidować wyłącznie widoczne opcje. Sprawdzić wszystkie przejścia między trzema trybami.",
   "C94 C103 C131 C144 E71",
   "Jak kończyć serię powtórzeń po limicie?",
   "Zawsze czekaj na zapis/Daj widoczny wybór/Przejdź dalej bez wyniku"
  ],
  [
   "2",
   "JVM",
   "Nazwa steruje działaniem rozgrzewki",
   "Porównaj ćwiczenie na czas „Rozgrzewka” i „Rozgrzewka 1” z identycznym czasem.",
   "Po zmianie nazwy silnik czeka na Start. isWarmup porównuje tekst bez rozróżniania wielkości liter. Zmienia to również wygląd, przejście i widoczność w historii postępów.",
   "Wprowadzić jawną rolę ćwiczenia. Przy odczycie starych danych zachować dotychczasowe rozpoznanie. Sprawdzić dowolną nazwę i zwykły timer.",
   "M46 E47 W52 I89",
   "Jak oznaczać rozgrzewkę?",
   "Osobny typ lub opcja w edytorze/Pozostaw nazwę specjalną"
  ],
  [
   "2",
   "JVM",
   "Gong jest związany z wejściem na etap",
   "Wejdź w serię na czas, odczekaj 3 s i uruchom odliczanie. Sprawdzono sygnał logiczny bez odtwarzania dźwięku.",
   "Przy oczekiwaniu na Start shouldSignal zwróciło true. Po faktycznym starcie zwróciło false, bo indeks się nie zmienił. Zapowiedź głosowa także zależy od wejścia.",
   "Rozdzielić zapowiedź przygotowania od sygnału startu. Testować wejście, ręczny start, wznowienie i koniec bez duplikatów.",
   "B5 B19 E64 S38",
   "Kiedy ma zabrzmieć gong serii na czas?",
   "Przy naciśnięciu Start/Przy wejściu na etap/W obu momentach różne sygnały"
  ],
  [
   "2",
   "Kod + JVM",
   "Etykieta superserii może pozostać bez partnera",
   "Połącz dwa ćwiczenia i usuń jedno albo przenieś je w edytorze. Sprawdzono w silniku wpis z osamotnionym ID grupy.",
   "Edytor rysuje etykietę dla każdego niepustego group. linkedExercises zwraca pustą listę dla pojedynczego członka. Czyszczenie grup występuje przy zapisie ćwiczenia, pomijają je strzałki i usuwanie.",
   "Po każdej zmianie listy przeliczać spójne grupy. Skontrolować parę i grupę trzyosobową po przesunięciu środkowego elementu.",
   "C43 C45 C47 C67 M81",
   "Co ma robić przesuwanie członka grupy?",
   "Odłącz i uporządkuj grupę/Przenieś całą grupę/Pytaj o rozłączenie"
  ],
  [
   "3",
   "Kod",
   "Zakres 6–8 jest prezentowany jako 8",
   "Otwórz wyciskanie sztangi w GÓRZE A i porównaj opis źródłowy z celami.",
   "Model ma repMin, lecz schemat serii, kafelki i progresja korzystają z targets. Użytkownik może nie widzieć dolnej granicy zakresu. To może być zamierzone uproszczenie.",
   "Wyświetlić zakres obok celu, jeżeli ma być częścią planu. Przetestować 6, 7, 8 i 9 powtórzeń.",
   "M22 U152 E315 E345 Z4",
   "Co pokazywać przy ćwiczeniach z zakresem?",
   "Zakres i cel progresji/Tylko cel/Osobny zakres dla każdej serii"
  ],
  [
   "3",
   "Kod",
   "Licznik serii ma różne jednostki",
   "Porównaj liczbę w planie, na pasku treningu i w historii po pominięciu ćwiczenia jednostronnego.",
   "Plan sumuje serie. Trening zlicza osobno strony i wszystkie zapisane statusy. Historia liczy wykonane kroki i włącza rozgrzewkę. To różne miary pod podobnym nagłówkiem.",
   "Nazwać miary i pokazać oddzielnie wykonane, pominięte i brakujące. Sprawdzić trzy serie na obie strony.",
   "F125 W92 I50 I147",
   "Jak liczyć ćwiczenia jednostronne?",
   "Serie i osobny znacznik strony/Każda strona osobno"
  ],
  [
   "2",
   "Kod",
   "Aktualizacja obciążeń może przywrócić wyłączone kg",
   "Sprawdzić na kopii starszej bazy bez znacznika starter-exercise-loads. Użytkownik wcześniej wyłączył kg lub usunął gumę przy pozycji z domyślną wartością.",
   "Jednorazowa aktualizacja przywraca wybrane wartości na podstawie szablonu. Kod nie rozróżnia braku starego pola od decyzji użytkownika. Nie uruchamiano migracji na urządzeniu.",
   "Dodać test migracji z ręcznie wyłączonymi polami. Zachować świadome zmiany i sprawdzić ponowne otwarcie.",
   "R95 R102 R108",
   "Czy aktualizować ręcznie zmienione plany startowe?",
   "Zachowaj moje zmiany/Zapytaj przed zmianą/Zastosuj nowe domyślne wartości"
  ],
  [
   "3",
   "Kod",
   "Dwie drogi powrotu z bieżących wyników",
   "Podczas treningu wejdź w wyniki. Porównaj strzałkę nagłówka i systemowe Wstecz.",
   "Strzałka aktywnej sesji prowadzi do treningu, a ogólna obsługa detail kieruje do historii. Wymaga potwierdzenia na Androidzie.",
   "Ujednolicić regułę powrotu według miejsca wejścia. Sprawdzić też sesję zakończoną w trakcie oglądania wyników.",
   "A71 A120 A126",
   "Gdzie powinno wracać systemowe Wstecz?",
   "Do aktywnego treningu/Do historii"
  ],
  [
   "3",
   "Kod",
   "Wykres pomija opór gumy i własne jednostki",
   "Zmień samą gumę lub własny poziom przy stałych powtórzeniach i kilogramach.",
   "Wykres bierze jedno maksimum na sesję. Priorytet mają kg, potem sekundy albo powtórzenia. Dodatkowe obciążenia są etykietami na poziomie ćwiczenia. Nie zmieniają kryterium osiągnięcia celu.",
   "Wyjaśnić metrykę na wykresie. Rozdzielić nieporównywalne jednostki i sprawdzić zmiany oporu między treningami.",
   "M58 M100 I124 E315",
   "Czy uwzględniać gumę w progresji?",
   "Oddzielny trend gumy/Tylko opis/Warunek porównywalności serii"
  ],
  [
   "3",
   "Kod",
   "Blokada CPU może trwać po limicie",
   "Włącz dźwięk i pozostaw serię na powtórzenia w oczekiwaniu na potwierdzenie.",
   "Warunek needsLock obejmuje przypomnienia co 10 s. Opis w README sugeruje zwolnienie blokady w oczekiwaniu. Faktycznego zużycia baterii nie mierzono.",
   "Uzgodnić limit przypomnień i opis. Sprawdzić oddawanie blokady przy wyciszeniu, pauzie i zakończeniu na osobnym urządzeniu.",
   "S58 S84 B16",
   "Jak długo przypominać po limicie?",
   "Do potwierdzenia/Przez minutę/Tylko jeden gong"
  ],
  [
   "3",
   "Kod",
   "Ustawienia pokazują inną wersję",
   "Porównaj ustawienia i konfigurację wariantu aplikacji.",
   "Gradle deklaruje 0.1.2, a etykieta w ustawieniach ma wpisane 0.1.1. Nie sprawdzano wersji na telefonie.",
   "Pobierać wersję z metadanych zainstalowanego pakietu i porównać w teście z informacją systemową.",
   "I219 K16",
   "Co pokazywać w ustawieniach?",
   "Wersję z pakietu/Wersję i numer kompilacji"
  ]
 ],
 "graphs": [
  {
   "title": "Mapa funkcji",
   "head": "Od planu do kolejnego treningu",
   "lead": "Wybierz obszar, aby przejrzeć funkcje i powiązane ryzyka.",
   "type": "TB",
   "nodes": [
    [
     "Plany",
     "Lista, podpowiedź dnia i szybki start. Tu wracasz do aktywnego treningu.",
     "F36",
     "0"
    ],
    [
     "Edytor",
     "Tworzy plan, wpisy, cele i grupy ćwiczeń.",
     "C27",
     "1"
    ],
    [
     "Przygotowanie",
     "Dobiera ciężary i szacuje czas przed startem.",
     "D16 F160",
     "2"
    ],
    [
     "Trening",
     "Dziennik, sterowanie, zapis oraz korekta wyników.",
     "W45 J31",
     "3"
    ],
    [
     "Przerwy i czas",
     "Silnik tworzy kroki, usługa pilnuje terminów.",
     "E7 S72",
     "4"
    ],
    [
     "Historia i progresja",
     "Wyniki zakończonych treningów zasilają kolejne propozycje.",
     "I33 E324",
     "5"
    ],
    [
     "Android i sygnały",
     "Powiadomienia, głos, gong, ekran i wibracje.",
     "S25 I200",
     "6"
    ],
    [
     "Dane lokalne",
     "Przechowywanie planów, sesji oraz ustawień offline.",
     "R57 P13",
     "7"
    ]
   ],
   "edges": [
    [
     0,
     1,
     "edytuj"
    ],
    [
     0,
     2,
     "dostosuj"
    ],
    [
     0,
     3,
     "start"
    ],
    [
     2,
     3,
     "rozpocznij"
    ],
    [
     3,
     4,
     "steruj"
    ],
    [
     3,
     5,
     "zakończ"
    ],
    [
     3,
     6,
     "sygnały"
    ],
    [
     5,
     7,
     "historia"
    ],
    [
     1,
     7,
     "plan"
    ],
    [
     4,
     7,
     "stan"
    ],
    [
     6,
     7,
     "opcje"
    ]
   ],
   "svg": "<svg width=\"535pt\" height=\"465pt\"\n viewBox=\"0.00 0.00 534.68 464.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 448.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M125.97,-392.79C110.69,-379.55 91,-360.98 76.5,-342 63.67,-325.2 52.38,-304.08 44.6,-287.9\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"46.5,-286.86 41.89,-282.18 42.58,-288.72 46.5,-286.86\"/>\n<text text-anchor=\"middle\" x=\"120\" y=\"-365\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">edytuj</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M149.5,-392.69C149.5,-379.74 149.5,-362.56 149.5,-348.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"151.67,-348.47 149.5,-342.27 147.33,-348.47 151.67,-348.47\"/>\n<text text-anchor=\"middle\" x=\"170.5\" y=\"-365\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">dostosuj</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M176.94,-392.73C192.76,-380.12 211.62,-362.27 222.5,-342 242.23,-305.25 251.55,-257.15 255.64,-228.24\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"257.8,-228.46 256.48,-222.03 253.5,-227.88 257.8,-228.46\"/>\n<text text-anchor=\"middle\" x=\"250\" y=\"-319.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">start</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M27.48,-241.81C18.2,-208.24 4.4,-137.96 34.5,-91 53.84,-60.83 89.92,-43.45 121.85,-33.55\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"122.85,-35.51 128.18,-31.67 121.62,-31.35 122.85,-35.51\"/>\n<text text-anchor=\"middle\" x=\"28.5\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">plan</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M155.58,-301.86C161.85,-284.56 173.04,-259.23 189.5,-242 197.05,-234.1 206.55,-227.35 216.07,-221.79\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"217.32,-223.58 221.67,-218.66 215.2,-219.79 217.32,-223.58\"/>\n<text text-anchor=\"middle\" x=\"214.5\" y=\"-259.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">rozpocznij</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M225.68,-181.91C201.68,-167.95 169.05,-148.97 143.85,-134.31\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"144.72,-132.3 138.27,-131.06 142.54,-136.05 144.72,-132.3\"/>\n<text text-anchor=\"middle\" x=\"204.5\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">steruj</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M259.8,-181.69C260.67,-168.74 261.83,-151.56 262.78,-137.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"264.95,-137.61 263.2,-131.27 260.62,-137.31 264.95,-137.61\"/>\n<text text-anchor=\"middle\" x=\"281.5\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">zakończ</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M295.19,-182.34C322.9,-168.25 361.03,-148.85 390.24,-134\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"391.41,-135.84 395.96,-131.09 389.45,-131.97 391.41,-135.84\"/>\n<text text-anchor=\"middle\" x=\"375\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">sygnały</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M122.64,-90.69C134.55,-77.28 150.49,-59.31 163.21,-44.98\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"164.9,-46.35 167.39,-40.27 161.65,-43.47 164.9,-46.35\"/>\n<text text-anchor=\"middle\" x=\"161.5\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">stan</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M247.14,-90.69C235.09,-77.28 218.94,-59.31 206.06,-44.98\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"207.58,-43.43 201.82,-40.27 204.36,-46.34 207.58,-43.43\"/>\n<text text-anchor=\"middle\" x=\"247\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">historia</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M380.08,-90.91C340.04,-76.59 285.24,-57.01 243.84,-42.21\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"244.4,-40.1 237.83,-40.06 242.94,-44.19 244.4,-40.1\"/>\n<text text-anchor=\"middle\" x=\"337\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">opcje</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"Plany\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M167.5,-433C167.5,-433 131.5,-433 131.5,-433 125.5,-433 119.5,-427 119.5,-421 119.5,-421 119.5,-405 119.5,-405 119.5,-399 125.5,-393 131.5,-393 131.5,-393 167.5,-393 167.5,-393 173.5,-393 179.5,-399 179.5,-405 179.5,-405 179.5,-421 179.5,-421 179.5,-427 173.5,-433 167.5,-433\"/>\n<text text-anchor=\"middle\" x=\"149.5\" y=\"-409.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">Plany</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Edytor\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M55,-282C55,-282 12,-282 12,-282 6,-282 0,-276 0,-270 0,-270 0,-254 0,-254 0,-248 6,-242 12,-242 12,-242 55,-242 55,-242 61,-242 67,-248 67,-254 67,-254 67,-270 67,-270 67,-276 61,-282 55,-282\"/>\n<text text-anchor=\"middle\" x=\"33.5\" y=\"-258.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Edytor</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Przygotowanie\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M198,-342C198,-342 101,-342 101,-342 95,-342 89,-336 89,-330 89,-330 89,-314 89,-314 89,-308 95,-302 101,-302 101,-302 198,-302 198,-302 204,-302 210,-308 210,-314 210,-314 210,-330 210,-330 210,-336 204,-342 198,-342\"/>\n<text text-anchor=\"middle\" x=\"149.5\" y=\"-318.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Przygotowanie</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"Trening\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M283,-222C283,-222 234,-222 234,-222 228,-222 222,-216 222,-210 222,-210 222,-194 222,-194 222,-188 228,-182 234,-182 234,-182 283,-182 283,-182 289,-182 295,-188 295,-194 295,-194 295,-210 295,-210 295,-216 289,-222 283,-222\"/>\n<text text-anchor=\"middle\" x=\"258.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">Trening</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Przerwy i czas\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M152.5,-131C152.5,-131 58.5,-131 58.5,-131 52.5,-131 46.5,-125 46.5,-119 46.5,-119 46.5,-103 46.5,-103 46.5,-97 52.5,-91 58.5,-91 58.5,-91 152.5,-91 152.5,-91 158.5,-91 164.5,-97 164.5,-103 164.5,-103 164.5,-119 164.5,-119 164.5,-125 158.5,-131 152.5,-131\"/>\n<text text-anchor=\"middle\" x=\"105.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Przerwy i czas</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Historia i progresja\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M328,-131C328,-131 201,-131 201,-131 195,-131 189,-125 189,-119 189,-119 189,-103 189,-103 189,-97 195,-91 201,-91 201,-91 328,-91 328,-91 334,-91 340,-97 340,-103 340,-103 340,-119 340,-119 340,-125 334,-131 328,-131\"/>\n<text text-anchor=\"middle\" x=\"264.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Historia i progresja</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Android i sygnały\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M491,-131C491,-131 376,-131 376,-131 370,-131 364,-125 364,-119 364,-119 364,-103 364,-103 364,-97 370,-91 376,-91 376,-91 491,-91 491,-91 497,-91 503,-97 503,-103 503,-103 503,-119 503,-119 503,-125 497,-131 491,-131\"/>\n<text text-anchor=\"middle\" x=\"433.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Android i sygnały</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Dane lokalne\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M228.5,-40C228.5,-40 140.5,-40 140.5,-40 134.5,-40 128.5,-34 128.5,-28 128.5,-28 128.5,-12 128.5,-12 128.5,-6 134.5,0 140.5,0 140.5,0 228.5,0 228.5,0 234.5,0 240.5,-6 240.5,-12 240.5,-12 240.5,-28 240.5,-28 240.5,-34 234.5,-40 228.5,-40\"/>\n<text text-anchor=\"middle\" x=\"184.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Dane lokalne</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Ekrany",
   "head": "Cztery zakładki i osiem ekranów",
   "lead": "Strzałki pokazują nawigację. Okna dialogowe pozostają na ekranie nadrzędnym.",
   "type": "TB",
   "nodes": [
    [
     "Dolny pasek",
     "Zakładki są widoczne na listach, w ustawieniach i na pustym ekranie treningu.",
     "A91 A136"
    ],
    [
     "Plany",
     "Rozwiń kartę. Wybierz plan, nowy wpis lub rozpocznij trening bez konfiguracji.",
     "F36"
    ],
    [
     "Szczegóły planu",
     "Podgląd, kopia, usuwanie, zmiana obciążenia i start.",
     "F119"
    ],
    [
     "Edytor",
     "Zapis otwiera plan. Wyjście z niezapisanymi zmianami otwiera dialog.",
     "C31 A117"
    ],
    [
     "Dostosowanie",
     "Przygotowuje roboczą sesję. Część zmian zapisuje się natychmiast.",
     "F160"
    ],
    [
     "Trening",
     "Bez sesji prowadzi do wyboru planu. Przy aktywnej sesji dolny pasek znika.",
     "W45 I225"
    ],
    [
     "Wyniki / podsumowanie",
     "Ten sam ekran dla bieżącej i zakończonej sesji. Sprawdź obie drogi powrotu.",
     "I145 A126",
     "!12"
    ],
    [
     "Historia",
     "Treningi i Progres ćwiczeń prowadzą do szczegółów po ID sesji.",
     "I33"
    ],
    [
     "Ustawienia",
     "Preferencje, lektor i wskazówki tygodniowe.",
     "I200"
    ]
   ],
   "edges": [
    [
     0,
     1,
     ""
    ],
    [
     0,
     7,
     ""
    ],
    [
     0,
     8,
     ""
    ],
    [
     0,
     5,
     ""
    ],
    [
     1,
     2,
     "szczegóły"
    ],
    [
     1,
     3,
     "nowy"
    ],
    [
     1,
     5,
     "start"
    ],
    [
     2,
     3,
     "edytuj"
    ],
    [
     2,
     4,
     "dostosuj"
    ],
    [
     2,
     5,
     "start"
    ],
    [
     4,
     5,
     "start"
    ],
    [
     5,
     6,
     "wyniki"
    ],
    [
     7,
     6,
     "wybór daty"
    ],
    [
     6,
     5,
     "aktywna"
    ]
   ],
   "svg": "<svg width=\"554pt\" height=\"546pt\"\n viewBox=\"0.00 0.00 554.45 545.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 529.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M327.69,-473.88C304.82,-461.58 275.2,-445.67 252.25,-433.33\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"253.05,-431.3 246.56,-430.28 251,-435.13 253.05,-431.3\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M353.54,-473.73C346.52,-458.06 338.27,-435.15 338.27,-414 338.27,-414 338.27,-414 338.27,-201 338.27,-149.54 273,-127.36 227.45,-118.15\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"227.66,-115.98 221.16,-116.93 226.84,-120.24 227.66,-115.98\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M367.79,-473.96C373.61,-449.46 383.74,-406.79 390.22,-379.5\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"392.38,-379.79 391.7,-373.25 388.16,-378.78 392.38,-379.79\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M390.14,-473.88C405.71,-462.8 425.41,-448.78 441.83,-437.09\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"443.47,-438.58 447.27,-433.22 440.96,-435.05 443.47,-438.58\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M207.15,-392.78C197.59,-372.64 182.54,-340.91 172.08,-318.87\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"174.01,-317.88 169.39,-313.21 170.09,-319.74 174.01,-317.88\"/>\n<text text-anchor=\"middle\" x=\"221.77\" y=\"-350.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">szczegóły</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M238.6,-392.85C243.98,-387.04 249.09,-380.26 252.27,-373 273.2,-325.34 271.99,-262.98 269.18,-228.58\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"271.31,-228.06 268.6,-222.08 266.99,-228.45 271.31,-228.06\"/>\n<text text-anchor=\"middle\" x=\"284.77\" y=\"-290.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">nowy</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M185.96,-397.08C135.75,-370.3 37.7,-308.66 6.27,-222 0.21,-205.29 -3.74,-196.69 6.27,-182 36.33,-137.89 98.82,-121.57 141.17,-115.54\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"141.66,-117.66 147.52,-114.69 141.09,-113.36 141.66,-117.66\"/>\n<text text-anchor=\"middle\" x=\"31.77\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">start</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M183.01,-272.91C199.36,-259.18 221.48,-240.61 238.82,-226.05\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"240.22,-227.71 243.57,-222.06 237.43,-224.39 240.22,-227.71\"/>\n<text text-anchor=\"middle\" x=\"235.77\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">edytuj</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M141.18,-272.71C135.08,-266.47 128.35,-259.49 122.27,-253 114.47,-244.67 106.07,-235.41 98.66,-227.15\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"99.94,-225.33 94.19,-222.16 96.71,-228.22 99.94,-225.33\"/>\n<text text-anchor=\"middle\" x=\"143.27\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">dostosuj</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M163.3,-272.97C164.28,-266.62 165.36,-259.51 166.27,-253 171.94,-212.73 177.77,-165.88 181.2,-137.61\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"183.39,-137.59 181.98,-131.18 179.08,-137.07 183.39,-137.59\"/>\n<text text-anchor=\"middle\" x=\"187.77\" y=\"-199.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">start</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M100.23,-181.91C116.73,-168.18 139.06,-149.61 156.56,-135.05\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"157.98,-136.69 161.36,-131.06 155.2,-133.36 157.98,-136.69\"/>\n<text text-anchor=\"middle\" x=\"148.77\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">start</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M208.97,-90.7C215.68,-84.79 222.64,-78 228.27,-71 234.36,-63.45 239.87,-54.39 244.36,-46.08\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"246.35,-46.97 247.3,-40.47 242.5,-44.95 246.35,-46.97\"/>\n<text text-anchor=\"middle\" x=\"252.77\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">wyniki</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M199.78,-40.12C191.62,-45.31 184.29,-51.83 179.27,-60 174.83,-67.23 174.49,-76.17 175.76,-84.5\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"173.66,-85.05 177.02,-90.7 177.92,-84.19 173.66,-85.05\"/>\n<text text-anchor=\"middle\" x=\"200.77\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">aktywna</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M397.16,-332.93C398.04,-312.17 399.27,-277.98 399.27,-248.5 399.27,-248.5 399.27,-248.5 399.27,-110 399.27,-77.1 371.66,-55.93 340.7,-42.53\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"341.44,-40.49 334.88,-40.12 339.78,-44.5 341.44,-40.49\"/>\n<text text-anchor=\"middle\" x=\"426.77\" y=\"-199.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">wybór daty</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"Dolny pasek\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M404.27,-514C404.27,-514 322.27,-514 322.27,-514 316.27,-514 310.27,-508 310.27,-502 310.27,-502 310.27,-486 310.27,-486 310.27,-480 316.27,-474 322.27,-474 322.27,-474 404.27,-474 404.27,-474 410.27,-474 416.27,-480 416.27,-486 416.27,-486 416.27,-502 416.27,-502 416.27,-508 410.27,-514 404.27,-514\"/>\n<text text-anchor=\"middle\" x=\"363.27\" y=\"-490.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">Dolny pasek</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Plany\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M234.27,-433C234.27,-433 198.27,-433 198.27,-433 192.27,-433 186.27,-427 186.27,-421 186.27,-421 186.27,-405 186.27,-405 186.27,-399 192.27,-393 198.27,-393 198.27,-393 234.27,-393 234.27,-393 240.27,-393 246.27,-399 246.27,-405 246.27,-405 246.27,-421 246.27,-421 246.27,-427 240.27,-433 234.27,-433\"/>\n<text text-anchor=\"middle\" x=\"216.27\" y=\"-409.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Plany</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Szczegóły planu\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M213.77,-313C213.77,-313 106.77,-313 106.77,-313 100.77,-313 94.77,-307 94.77,-301 94.77,-301 94.77,-285 94.77,-285 94.77,-279 100.77,-273 106.77,-273 106.77,-273 213.77,-273 213.77,-273 219.77,-273 225.77,-279 225.77,-285 225.77,-285 225.77,-301 225.77,-301 225.77,-307 219.77,-313 213.77,-313\"/>\n<text text-anchor=\"middle\" x=\"160.27\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Szczegóły planu</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"Edytor\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M287.77,-222C287.77,-222 244.77,-222 244.77,-222 238.77,-222 232.77,-216 232.77,-210 232.77,-210 232.77,-194 232.77,-194 232.77,-188 238.77,-182 244.77,-182 244.77,-182 287.77,-182 287.77,-182 293.77,-182 299.77,-188 299.77,-194 299.77,-194 299.77,-210 299.77,-210 299.77,-216 293.77,-222 287.77,-222\"/>\n<text text-anchor=\"middle\" x=\"266.27\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">Edytor</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Dostosowanie\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M123.77,-222C123.77,-222 30.77,-222 30.77,-222 24.77,-222 18.77,-216 18.77,-210 18.77,-210 18.77,-194 18.77,-194 18.77,-188 24.77,-182 30.77,-182 30.77,-182 123.77,-182 123.77,-182 129.77,-182 135.77,-188 135.77,-194 135.77,-194 135.77,-210 135.77,-210 135.77,-216 129.77,-222 123.77,-222\"/>\n<text text-anchor=\"middle\" x=\"77.27\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Dostosowanie</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Trening\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M208.77,-131C208.77,-131 159.77,-131 159.77,-131 153.77,-131 147.77,-125 147.77,-119 147.77,-119 147.77,-103 147.77,-103 147.77,-97 153.77,-91 159.77,-91 159.77,-91 208.77,-91 208.77,-91 214.77,-91 220.77,-97 220.77,-103 220.77,-103 220.77,-119 220.77,-119 220.77,-125 214.77,-131 208.77,-131\"/>\n<text text-anchor=\"middle\" x=\"184.27\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Trening</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Wyniki / podsumowanie\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M334.77,-40C334.77,-40 177.77,-40 177.77,-40 171.77,-40 165.77,-34 165.77,-28 165.77,-28 165.77,-12 165.77,-12 165.77,-6 171.77,0 177.77,0 177.77,0 334.77,0 334.77,0 340.77,0 346.77,-6 346.77,-12 346.77,-12 346.77,-28 346.77,-28 346.77,-34 340.77,-40 334.77,-40\"/>\n<text text-anchor=\"middle\" x=\"256.27\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Wyniki / podsumowanie</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Historia\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M422.27,-373C422.27,-373 370.27,-373 370.27,-373 364.27,-373 358.27,-367 358.27,-361 358.27,-361 358.27,-345 358.27,-345 358.27,-339 364.27,-333 370.27,-333 370.27,-333 422.27,-333 422.27,-333 428.27,-333 434.27,-339 434.27,-345 434.27,-345 434.27,-361 434.27,-361 434.27,-367 428.27,-373 422.27,-373\"/>\n<text text-anchor=\"middle\" x=\"396.27\" y=\"-349.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Historia</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"8\" aria-label=\"Ustawienia\">\n<path fill=\"#242439\" stroke=\"#b4befe\" stroke-width=\"1.35\" d=\"M510.77,-433C510.77,-433 437.77,-433 437.77,-433 431.77,-433 425.77,-427 425.77,-421 425.77,-421 425.77,-405 425.77,-405 425.77,-399 431.77,-393 437.77,-393 437.77,-393 510.77,-393 510.77,-393 516.77,-393 522.77,-399 522.77,-405 522.77,-405 522.77,-421 522.77,-421 522.77,-427 516.77,-433 510.77,-433\"/>\n<text text-anchor=\"middle\" x=\"474.27\" y=\"-409.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#b4befe\">Ustawienia</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Architektura",
   "head": "Kto odpowiada za trening?",
   "lead": "Aplikacja ma jeden moduł Androida. Diagram pokazuje przepływ wywołań i stanu, a nie osobne procesy.",
   "type": "TB",
   "nodes": [
    [
     "GymApplication",
     "Tworzy wspólne repozytorium i preferencje w zakresie życia aplikacji.",
     "G8"
    ],
    [
     "Compose · MainActivity",
     "Steruje nawigacją, obserwuje oba strumienie stanu i przekazuje operacje do ekranów. Stan lokalny opiera na remember i rememberSaveable.",
     "A42 A104"
    ],
    [
     "WorkoutService",
     "Niezależnie od ekranu sprawdza termin, odbiera akcje i obserwuje aktywną sesję.",
     "S25 S72"
    ],
    [
     "LocalWorkoutRepository",
     "Jedna implementacja trzech interfejsów. Łączy import, zapis, synchronizację aktualizacji i odtwarzanie stanu.",
     "R44 R57 R122"
    ],
    [
     "Domena Kotlin",
     "WorkoutEngine oblicza nowy stan. Progression i ExerciseHistory czytają historię. Czas przychodzi jako argument.",
     "E4 E315 H10"
    ],
    [
     "Room · SQLite",
     "Trzy tabele, JSON w rekordach, transakcje i obserwowane zapytania.",
     "R15 R235"
    ],
    [
     "Preferences · DataStore",
     "Cztery niezależne opcje systemowe ustawiane przez interfejs.",
     "P12 P21"
    ],
    [
     "Dźwięk · TTS · system",
     "MediaPlayer, polska mowa, wibracje, blokada CPU oraz powiadomienia.",
     "S115 S133 V90"
    ]
   ],
   "edges": [
    [
     0,
     3,
     "tworzy"
    ],
    [
     0,
     6,
     "tworzy"
    ],
    [
     1,
     2,
     "uruchamia"
    ],
    [
     1,
     3,
     "polecenia"
    ],
    [
     2,
     3,
     "odczyt i zapis"
    ],
    [
     3,
     4,
     "start / recover"
    ],
    [
     1,
     4,
     "akcje"
    ],
    [
     2,
     4,
     "tick"
    ],
    [
     3,
     5,
     "transakcje"
    ],
    [
     6,
     1,
     "opcje"
    ],
    [
     6,
     2,
     "opcje"
    ],
    [
     2,
     7,
     "sygnały"
    ],
    [
     3,
     1,
     "StateFlow"
    ]
   ],
   "svg": "<svg width=\"667pt\" height=\"436pt\"\n viewBox=\"0.00 0.00 667.18 435.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 419.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M218.31,-363.91C235.43,-350.18 258.6,-331.61 276.75,-317.05\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"278.25,-318.63 281.73,-313.06 275.53,-315.25 278.25,-318.63\"/>\n<text text-anchor=\"middle\" x=\"274.5\" y=\"-336\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">tworzy</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M172.4,-363.91C156.65,-350.3 135.39,-331.92 118.61,-317.43\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"119.67,-315.47 113.56,-313.06 116.83,-318.76 119.67,-315.47\"/>\n<text text-anchor=\"middle\" x=\"166.5\" y=\"-336\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">tworzy</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M274.74,-181.91C246.9,-167.83 208.98,-148.65 179.89,-133.94\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"180.71,-131.92 174.19,-131.06 178.75,-135.8 180.71,-131.92\"/>\n<text text-anchor=\"middle\" x=\"261.5\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">uruchamia</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M317.96,-222.04C319.92,-231.39 321.27,-242.81 319.5,-253 318.7,-257.58 317.42,-262.33 315.94,-266.88\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"313.82,-266.35 313.83,-272.92 317.92,-267.78 313.82,-266.35\"/>\n<text text-anchor=\"middle\" x=\"344.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">polecenia</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M312.5,-181.74C312.5,-149.12 312.5,-83.03 312.5,-46.57\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"314.67,-46.32 312.5,-40.12 310.33,-46.32 314.67,-46.32\"/>\n<text text-anchor=\"middle\" x=\"326\" y=\"-108.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">akcje</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M131.93,-131.05C127.43,-154.65 123.66,-195.03 142.5,-222 158.41,-244.77 183.33,-260.18 208.95,-270.6\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"208.21,-272.63 214.77,-272.87 209.79,-268.59 208.21,-272.63\"/>\n<text text-anchor=\"middle\" x=\"176\" y=\"-199.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">odczyt i zapis</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M174.26,-90.91C202.1,-76.83 240.02,-57.65 269.11,-42.94\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"270.25,-44.8 274.81,-40.06 268.29,-40.92 270.25,-44.8\"/>\n<text text-anchor=\"middle\" x=\"245\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">tick</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M136.5,-90.69C136.5,-77.74 136.5,-60.56 136.5,-46.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"138.67,-46.47 136.5,-40.27 134.33,-46.47 138.67,-46.47\"/>\n<text text-anchor=\"middle\" x=\"156\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">sygnały</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M275.79,-272.88C266.14,-264.15 259.14,-253.25 264.5,-242 267.2,-236.33 271.17,-231.21 275.69,-226.69\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"277.29,-228.18 280.37,-222.38 274.35,-224.99 277.29,-228.18\"/>\n<text text-anchor=\"middle\" x=\"289\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">StateFlow</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M397.05,-278.87C461.39,-267.51 539.28,-248.67 558.5,-222 616.64,-141.33 470.88,-74.6 379.57,-42.18\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"380.21,-40.1 373.64,-40.09 378.77,-44.19 380.21,-40.1\"/>\n<text text-anchor=\"middle\" x=\"601\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">start / recover</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M344.33,-272.91C372.96,-258.83 411.97,-239.65 441.88,-224.94\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"443.13,-226.74 447.74,-222.06 441.21,-222.85 443.13,-226.74\"/>\n<text text-anchor=\"middle\" x=\"433.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">transakcje</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M138.91,-272.91C174.3,-258.65 222.69,-239.17 259.38,-224.39\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"260.23,-226.39 265.17,-222.06 258.61,-222.36 260.23,-226.39\"/>\n<text text-anchor=\"middle\" x=\"229\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">opcje</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M82.45,-272.7C73.24,-250.24 61.85,-212.35 73.5,-182 80.39,-164.05 94.23,-147.83 107.2,-135.53\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"108.83,-136.97 111.92,-131.18 105.89,-133.78 108.83,-136.97\"/>\n<text text-anchor=\"middle\" x=\"87\" y=\"-199.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">opcje</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"GymApplication\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M247,-404C247,-404 142,-404 142,-404 136,-404 130,-398 130,-392 130,-392 130,-376 130,-376 130,-370 136,-364 142,-364 142,-364 247,-364 247,-364 253,-364 259,-370 259,-376 259,-376 259,-392 259,-392 259,-398 253,-404 247,-404\"/>\n<text text-anchor=\"middle\" x=\"194.5\" y=\"-380.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">GymApplication</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Compose · MainActivity\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M391,-222C391,-222 234,-222 234,-222 228,-222 222,-216 222,-210 222,-210 222,-194 222,-194 222,-188 228,-182 234,-182 234,-182 391,-182 391,-182 397,-182 403,-188 403,-194 403,-194 403,-210 403,-210 403,-216 397,-222 391,-222\"/>\n<text text-anchor=\"middle\" x=\"312.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Compose · MainActivity</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"WorkoutService\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M188,-131C188,-131 85,-131 85,-131 79,-131 73,-125 73,-119 73,-119 73,-103 73,-103 73,-97 79,-91 85,-91 85,-91 188,-91 188,-91 194,-91 200,-97 200,-103 200,-103 200,-119 200,-119 200,-125 194,-131 188,-131\"/>\n<text text-anchor=\"middle\" x=\"136.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">WorkoutService</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"LocalWorkoutRepository\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M385,-313C385,-313 226,-313 226,-313 220,-313 214,-307 214,-301 214,-301 214,-285 214,-285 214,-279 220,-273 226,-273 226,-273 385,-273 385,-273 391,-273 397,-279 397,-285 397,-285 397,-301 397,-301 397,-307 391,-313 385,-313\"/>\n<text text-anchor=\"middle\" x=\"305.5\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">LocalWorkoutRepository</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Domena Kotlin\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M361.5,-40C361.5,-40 263.5,-40 263.5,-40 257.5,-40 251.5,-34 251.5,-28 251.5,-28 251.5,-12 251.5,-12 251.5,-6 257.5,0 263.5,0 263.5,0 361.5,0 361.5,0 367.5,0 373.5,-6 373.5,-12 373.5,-12 373.5,-28 373.5,-28 373.5,-34 367.5,-40 361.5,-40\"/>\n<text text-anchor=\"middle\" x=\"312.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Domena Kotlin</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Room · SQLite\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M534,-222C534,-222 439,-222 439,-222 433,-222 427,-216 427,-210 427,-210 427,-194 427,-194 427,-188 433,-182 439,-182 439,-182 534,-182 534,-182 540,-182 546,-188 546,-194 546,-194 546,-210 546,-210 546,-216 540,-222 534,-222\"/>\n<text text-anchor=\"middle\" x=\"486.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Room · SQLite</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Preferences · DataStore\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M171,-313C171,-313 12,-313 12,-313 6,-313 0,-307 0,-301 0,-301 0,-285 0,-285 0,-279 6,-273 12,-273 12,-273 171,-273 171,-273 177,-273 183,-279 183,-285 183,-285 183,-301 183,-301 183,-307 177,-313 171,-313\"/>\n<text text-anchor=\"middle\" x=\"91.5\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Preferences · DataStore</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Dźwięk · TTS · system\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M209,-40C209,-40 64,-40 64,-40 58,-40 52,-34 52,-28 52,-28 52,-12 52,-12 52,-6 58,0 64,0 64,0 209,0 209,0 215,0 221,-6 221,-12 221,-12 221,-28 221,-28 221,-34 215,-40 209,-40\"/>\n<text text-anchor=\"middle\" x=\"136.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Dźwięk · TTS · system</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Zależności",
   "head": "Gdzie skupia się odpowiedzialność?",
   "lead": "Wybrane zależności wywołań i typów. To mapa miejsc do przeglądu, nie ocena jakości na podstawie liczby linii.",
   "type": "TB",
   "nodes": [
    [
     "MainActivity",
     "Łączy trasę, operacje asynchroniczne, zgody i obsługę błędów. Różne akcje przekazują rewizję lub null.",
     "A53 A118"
    ],
    [
     "WorkoutScreen · 463 l.",
     "Układ, gesty, okna edycji, czas odświeżany co 100 ms i wywołania silnika są w jednym pliku. Tu zacznij analizę kolizji stanu.",
     "W45 W90 W345"
    ],
    [
     "Plany i historia",
     "Ekrany obliczają propozycje bezpośrednio. Wybór dnia zależy od kolejności z bazy.",
     "F41 I92",
     "!2"
    ],
    [
     "WorkoutService",
     "Powiadomienie i zegar stanowią dodatkowe źródła poleceń, równoległe do kliknięć.",
     "S81 S103"
    ],
    [
     "Repozytorium · 252 l.",
     "Implementacja ma więcej metod niż interfejsy. MainActivity zależy od konkretnego typu przez GymApplication.",
     "R44 R163 R196 G10"
    ],
    [
     "WorkoutEngine · 346 l.",
     "Tworzenie etapów, sterowanie i cofanie. Ten sam plik zawiera też obiekt Progression. Brak zależności od Androida w silniku.",
     "E7 E249 E314"
    ],
    [
     "Dziennik i historia",
     "Dziennik, podsumowanie i zapowiedź wołają ExerciseHistory.latest z różnymi warunkami.",
     "J39 H10 W79",
     "!4"
    ],
    [
     "Progression",
     "Własne wyszukiwanie poprzedniej sesji, niezależne od ExerciseHistory. Przy zmianach sprawdź oba miejsca.",
     "E324",
     "!4"
    ],
    [
     "Modele danych",
     "Exercise łączy tożsamość, parametry i ciężar. WorkoutSession przechowuje równocześnie kilka flag stanu.",
     "M16 M106",
     "!1"
    ]
   ],
   "edges": [
    [
     0,
     1,
     ""
    ],
    [
     0,
     2,
     ""
    ],
    [
     0,
     4,
     ""
    ],
    [
     3,
     4,
     ""
    ],
    [
     3,
     5,
     ""
    ],
    [
     1,
     5,
     ""
    ],
    [
     1,
     6,
     ""
    ],
    [
     2,
     6,
     ""
    ],
    [
     2,
     7,
     ""
    ],
    [
     4,
     5,
     ""
    ],
    [
     4,
     8,
     ""
    ],
    [
     5,
     8,
     ""
    ],
    [
     6,
     8,
     ""
    ],
    [
     7,
     8,
     ""
    ]
   ],
   "svg": "<svg width=\"584pt\" height=\"309pt\"\n viewBox=\"0.00 0.00 584.18 308.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 292.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M318.5,-236.97C318.5,-227.16 318.5,-215.06 318.5,-204.46\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"320.67,-204.28 318.5,-198.08 316.33,-204.28 320.67,-204.28\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M361.26,-236.97C386.01,-225.95 417.23,-212.06 442.9,-200.63\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"443.85,-202.59 448.63,-198.08 442.08,-198.62 443.85,-202.59\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M270.3,-236.97C242.29,-225.91 206.92,-211.94 177.91,-200.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"178.39,-198.34 171.82,-198.08 176.79,-202.38 178.39,-198.34\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M267.33,-157.97C237.48,-146.86 199.74,-132.82 168.87,-121.34\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"169.36,-119.21 162.8,-119.08 167.85,-123.28 169.36,-119.21\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M325.17,-157.97C328.65,-148.06 332.94,-135.83 336.68,-125.16\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"338.81,-125.65 338.81,-119.08 334.71,-124.21 338.81,-125.65\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M455.41,-157.97C434.79,-147.09 408.84,-133.41 387.33,-122.06\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"388.18,-120.05 381.68,-119.08 386.15,-123.89 388.18,-120.05\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M491.5,-157.97C491.5,-148.16 491.5,-136.06 491.5,-125.46\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"493.67,-125.28 491.5,-119.08 489.33,-125.28 493.67,-125.28\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M78.33,-236.97C86.26,-226.79 96.12,-214.14 104.59,-203.26\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"106.53,-204.31 108.63,-198.08 103.11,-201.64 106.53,-204.31\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M47.61,-236.94C32.8,-216.7 14.89,-184.11 28.5,-158 36.17,-143.27 49.49,-131.52 63.23,-122.55\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"64.61,-124.25 68.71,-119.12 62.31,-120.57 64.61,-124.25\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M120.53,-157.97C119,-148.16 117.12,-136.06 115.47,-125.46\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"117.57,-124.87 114.47,-119.08 113.28,-125.54 117.57,-124.87\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M157,-157.94C173.91,-147.53 194.24,-133.76 210.5,-119 235.24,-96.55 258.82,-66.18 273.89,-45.23\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"275.7,-46.42 277.53,-40.11 272.17,-43.9 275.7,-46.42\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M155.75,-78.97C181.35,-67.95 213.66,-54.06 240.22,-42.63\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"241.3,-44.53 246.14,-40.08 239.59,-40.54 241.3,-44.53\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M331.9,-78.97C324.63,-68.79 315.6,-56.14 307.83,-45.26\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"309.5,-43.87 304.13,-40.08 305.97,-46.39 309.5,-43.87\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M441.81,-78.97C412.82,-67.86 376.18,-53.82 346.21,-42.34\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"346.88,-40.27 340.31,-40.08 345.32,-44.33 346.88,-40.27\"/>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"MainActivity\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M359.5,-277C359.5,-277 277.5,-277 277.5,-277 271.5,-277 265.5,-271 265.5,-265 265.5,-265 265.5,-249 265.5,-249 265.5,-243 271.5,-237 277.5,-237 277.5,-237 359.5,-237 359.5,-237 365.5,-237 371.5,-243 371.5,-249 371.5,-249 371.5,-265 371.5,-265 371.5,-271 365.5,-277 359.5,-277\"/>\n<text text-anchor=\"middle\" x=\"318.5\" y=\"-253.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">MainActivity</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"WorkoutScreen · 463 l.\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M394,-198C394,-198 243,-198 243,-198 237,-198 231,-192 231,-186 231,-186 231,-170 231,-170 231,-164 237,-158 243,-158 243,-158 394,-158 394,-158 400,-158 406,-164 406,-170 406,-170 406,-186 406,-186 406,-192 400,-198 394,-198\"/>\n<text text-anchor=\"middle\" x=\"318.5\" y=\"-174.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">WorkoutScreen · 463 l.</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Plany i historia\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M540.5,-198C540.5,-198 442.5,-198 442.5,-198 436.5,-198 430.5,-192 430.5,-186 430.5,-186 430.5,-170 430.5,-170 430.5,-164 436.5,-158 442.5,-158 442.5,-158 540.5,-158 540.5,-158 546.5,-158 552.5,-164 552.5,-170 552.5,-170 552.5,-186 552.5,-186 552.5,-192 546.5,-198 540.5,-198\"/>\n<text text-anchor=\"middle\" x=\"491.5\" y=\"-174.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Plany i historia</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"WorkoutService\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M115,-277C115,-277 12,-277 12,-277 6,-277 0,-271 0,-265 0,-265 0,-249 0,-249 0,-243 6,-237 12,-237 12,-237 115,-237 115,-237 121,-237 127,-243 127,-249 127,-249 127,-265 127,-265 127,-271 121,-277 115,-277\"/>\n<text text-anchor=\"middle\" x=\"63.5\" y=\"-253.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">WorkoutService</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Repozytorium · 252 l.\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M194.5,-198C194.5,-198 52.5,-198 52.5,-198 46.5,-198 40.5,-192 40.5,-186 40.5,-186 40.5,-170 40.5,-170 40.5,-164 46.5,-158 52.5,-158 52.5,-158 194.5,-158 194.5,-158 200.5,-158 206.5,-164 206.5,-170 206.5,-170 206.5,-186 206.5,-186 206.5,-192 200.5,-198 194.5,-198\"/>\n<text text-anchor=\"middle\" x=\"123.5\" y=\"-174.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Repozytorium · 252 l.</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"WorkoutEngine · 346 l.\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M187,-119C187,-119 36,-119 36,-119 30,-119 24,-113 24,-107 24,-107 24,-91 24,-91 24,-85 30,-79 36,-79 36,-79 187,-79 187,-79 193,-79 199,-85 199,-91 199,-91 199,-107 199,-107 199,-113 193,-119 187,-119\"/>\n<text text-anchor=\"middle\" x=\"111.5\" y=\"-95.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">WorkoutEngine · 346 l.</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Dziennik i historia\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M405,-119C405,-119 286,-119 286,-119 280,-119 274,-113 274,-107 274,-107 274,-91 274,-91 274,-85 280,-79 286,-79 286,-79 405,-79 405,-79 411,-79 417,-85 417,-91 417,-91 417,-107 417,-107 417,-113 411,-119 405,-119\"/>\n<text text-anchor=\"middle\" x=\"345.5\" y=\"-95.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Dziennik i historia</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Progression\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M530,-119C530,-119 453,-119 453,-119 447,-119 441,-113 441,-107 441,-107 441,-91 441,-91 441,-85 447,-79 453,-79 453,-79 530,-79 530,-79 536,-79 542,-85 542,-91 542,-91 542,-107 542,-107 542,-113 536,-119 530,-119\"/>\n<text text-anchor=\"middle\" x=\"491.5\" y=\"-95.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Progression</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"8\" aria-label=\"Modele danych\">\n<path fill=\"#242439\" stroke=\"#b4befe\" stroke-width=\"1.35\" d=\"M341,-40C341,-40 240,-40 240,-40 234,-40 228,-34 228,-28 228,-28 228,-12 228,-12 228,-6 234,0 240,0 240,0 341,0 341,0 347,0 353,-6 353,-12 353,-12 353,-28 353,-28 353,-34 347,-40 341,-40\"/>\n<text text-anchor=\"middle\" x=\"290.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#b4befe\">Modele danych</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Stany treningu",
   "head": "Co dzieje się po kliknięciu?",
   "lead": "Stany wynikają z pól sesji. Pauza, pominięcie i cofanie działają na konkretnym kroku.",
   "type": "TB",
   "nodes": [
    [
     "Wejście w krok",
     "enter pomija wyłączone przerwy i pominięte ćwiczenia. Koniec listy ustawia finishedAt.",
     "E40"
    ],
    [
     "Czeka na Start",
     "awaitingStart dotyczy zwykłego ćwiczenia czasowego. Każda strona rusza osobno.",
     "E48 E64",
     "!7"
    ],
    [
     "Praca",
     "Może mieć termin albo tylko mierzyć czas od początku. Rozgrzewka startuje sama.",
     "E48 M50"
    ],
    [
     "Odpoczynek",
     "Przerwa po rundzie lub ćwiczeniu. Nie dodaje wyniku. Można skracać, wydłużać i zakończyć wcześniej.",
     "E138 E151"
    ],
    [
     "Pauza",
     "Zachowuje czas i usuwa termin do wznowienia. Dotyczy pracy i przerwy.",
     "E94"
    ],
    [
     "Czeka na decyzję",
     "waiting po wygaśnięciu CONFIRM. Czas wykonania przestaje rosnąć.",
     "E71 M128"
    ],
    [
     "Zapis / przejście",
     "RECORDED lub MISSING. Pominięcie wstawia SKIPPED do pozostałych serii. Cofnięcie korzysta z historii kroków.",
     "E80 E262 E237"
    ],
    [
     "Koniec",
     "Brak kolejnego kroku lub wcześniejsze zakończenie. Wcześniejszy koniec uzupełnia braki.",
     "E273 E52"
    ]
   ],
   "edges": [
    [
     0,
     1,
     "czas"
    ],
    [
     0,
     2,
     "praca"
    ],
    [
     0,
     3,
     "przerwa"
    ],
    [
     1,
     2,
     "Start"
    ],
    [
     2,
     4,
     "pauza"
    ],
    [
     4,
     2,
     "wznów"
    ],
    [
     3,
     4,
     "pauza"
    ],
    [
     4,
     3,
     "wznów"
    ],
    [
     2,
     5,
     "limit"
    ],
    [
     3,
     5,
     "limit"
    ],
    [
     5,
     6,
     "potwierdź"
    ],
    [
     2,
     6,
     "zapisz / AUTO"
    ],
    [
     3,
     6,
     "dalej"
    ],
    [
     6,
     0,
     "kolejny"
    ],
    [
     0,
     7,
     "brak kroku"
    ],
    [
     2,
     7,
     "zakończ"
    ]
   ],
   "svg": "<svg width=\"464pt\" height=\"618pt\"\n viewBox=\"0.00 0.00 463.68 617.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 601.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M228,-545.69C228,-532.74 228,-515.56 228,-501.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"230.17,-501.47 228,-495.27 225.83,-501.47 230.17,-501.47\"/>\n<text text-anchor=\"middle\" x=\"239\" y=\"-518\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">czas</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M182.83,-545.93C161.81,-534.48 138.88,-517.68 127,-495 111.9,-466.17 133.1,-431.57 151.91,-408.98\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"153.74,-410.18 156.13,-404.06 150.44,-407.36 153.74,-410.18\"/>\n<text text-anchor=\"middle\" x=\"141\" y=\"-472.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">praca</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M166.4,-564.8C102.24,-560.95 11,-543.59 11,-476 11,-476 11,-476 11,-292 11,-268.67 22.95,-244.9 34.1,-227.81\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"36.17,-228.63 37.84,-222.27 32.57,-226.2 36.17,-228.63\"/>\n<text text-anchor=\"middle\" x=\"31\" y=\"-381.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">przerwa</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M256.83,-545.95C272.95,-533.54 291.63,-515.81 301,-495 327.23,-436.75 320.06,-359.12 313.83,-319.55\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"315.91,-318.84 312.76,-313.07 311.63,-319.54 315.91,-318.84\"/>\n<text text-anchor=\"middle\" x=\"344\" y=\"-427\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">brak kroku</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M216.5,-454.69C208.65,-441.51 198.19,-423.94 189.73,-409.73\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"191.51,-408.49 186.48,-404.27 187.79,-410.71 191.51,-408.49\"/>\n<text text-anchor=\"middle\" x=\"216\" y=\"-427\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">Start</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M147.99,-363.98C140.44,-358.03 132.53,-351.14 126,-344 119.04,-336.39 112.52,-327.18 107.15,-318.75\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"108.73,-317.18 103.62,-313.06 105.05,-319.47 108.73,-317.18\"/>\n<text text-anchor=\"middle\" x=\"141\" y=\"-336\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">pauza</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M171.77,-363.94C163.65,-316.13 142.42,-191.06 133.28,-137.24\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"135.41,-136.78 132.23,-131.04 131.13,-137.51 135.41,-136.78\"/>\n<text text-anchor=\"middle\" x=\"163.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">limit</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M181.08,-363.7C182.87,-357.46 184.7,-350.48 186,-344 209.99,-224.16 211.65,-193 219,-71 219.29,-66.12 220,-64.79 219,-60 218.05,-55.43 216.53,-50.73 214.78,-46.26\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"216.69,-45.2 212.28,-40.32 212.68,-46.88 216.69,-45.2\"/>\n<text text-anchor=\"middle\" x=\"245\" y=\"-199.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">zapisz / AUTO</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M205.76,-365.28C216.7,-358.79 229.02,-351.25 240,-344 252.85,-335.52 266.65,-325.67 278.51,-316.96\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"280.11,-318.48 283.81,-313.06 277.53,-314.99 280.11,-318.48\"/>\n<text text-anchor=\"middle\" x=\"275\" y=\"-336\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">zakończ</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M48.98,-222.23C47.86,-231.84 47.89,-243.42 52,-253 54.33,-258.44 57.84,-263.47 61.83,-268\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"60.47,-269.72 66.33,-272.7 63.61,-266.72 60.47,-269.72\"/>\n<text text-anchor=\"middle\" x=\"67\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">pauza</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M69.49,-181.69C80.84,-168.39 96.02,-150.62 108.2,-136.36\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"110.17,-137.4 112.54,-131.27 106.86,-134.58 110.17,-137.4\"/>\n<text text-anchor=\"middle\" x=\"107.5\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">limit</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M38.68,-181.93C23.11,-158.68 2.84,-119 22,-91 45.99,-55.93 90.33,-38.43 129,-29.69\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"129.56,-31.8 135.16,-28.37 128.64,-27.55 129.56,-31.8\"/>\n<text text-anchor=\"middle\" x=\"34.5\" y=\"-108.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">dalej</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M79.31,-313.19C74.1,-323.01 70.76,-334.8 77,-344 90.57,-364 116.19,-373.74 137.83,-378.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"137.6,-380.66 144.11,-379.76 138.46,-376.4 137.6,-380.66\"/>\n<text text-anchor=\"middle\" x=\"94\" y=\"-336\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">wznów</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M91.77,-272.82C90.61,-263.23 88.36,-251.64 84,-242 81.75,-237.02 78.71,-232.11 75.42,-227.56\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"76.96,-226 71.48,-222.38 73.51,-228.63 76.96,-226\"/>\n<text text-anchor=\"middle\" x=\"105\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">wznów</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M143.57,-90.81C150.8,-81.43 159.73,-70.02 168,-60 172.03,-55.11 176.42,-49.96 180.66,-45.06\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"182.41,-46.36 184.84,-40.26 179.13,-43.51 182.41,-46.36\"/>\n<text text-anchor=\"middle\" x=\"192.5\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">potwierdź</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M268.76,-24.81C324.88,-32.05 396,-52.56 396,-110 396,-476 396,-476 396,-476 396,-523.7 342.47,-545.91 295.84,-556.2\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"295.22,-554.11 289.6,-557.52 296.12,-558.36 295.22,-554.11\"/>\n<text text-anchor=\"middle\" x=\"414\" y=\"-290.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">kolejny</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"Wejście w krok\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M277.5,-586C277.5,-586 178.5,-586 178.5,-586 172.5,-586 166.5,-580 166.5,-574 166.5,-574 166.5,-558 166.5,-558 166.5,-552 172.5,-546 178.5,-546 178.5,-546 277.5,-546 277.5,-546 283.5,-546 289.5,-552 289.5,-558 289.5,-558 289.5,-574 289.5,-574 289.5,-580 283.5,-586 277.5,-586\"/>\n<text text-anchor=\"middle\" x=\"228\" y=\"-562.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">Wejście w krok</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Czeka na Start\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M277,-495C277,-495 179,-495 179,-495 173,-495 167,-489 167,-483 167,-483 167,-467 167,-467 167,-461 173,-455 179,-455 179,-455 277,-455 277,-455 283,-455 289,-461 289,-467 289,-467 289,-483 289,-483 289,-489 283,-495 277,-495\"/>\n<text text-anchor=\"middle\" x=\"228\" y=\"-471.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Czeka na Start</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Praca\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M193.5,-404C193.5,-404 156.5,-404 156.5,-404 150.5,-404 144.5,-398 144.5,-392 144.5,-392 144.5,-376 144.5,-376 144.5,-370 150.5,-364 156.5,-364 156.5,-364 193.5,-364 193.5,-364 199.5,-364 205.5,-370 205.5,-376 205.5,-376 205.5,-392 205.5,-392 205.5,-398 199.5,-404 193.5,-404\"/>\n<text text-anchor=\"middle\" x=\"175\" y=\"-380.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Praca</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"Odpoczynek\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M94,-222C94,-222 12,-222 12,-222 6,-222 0,-216 0,-210 0,-210 0,-194 0,-194 0,-188 6,-182 12,-182 12,-182 94,-182 94,-182 100,-182 106,-188 106,-194 106,-194 106,-210 106,-210 106,-216 100,-222 94,-222\"/>\n<text text-anchor=\"middle\" x=\"53\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">Odpoczynek</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Pauza\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M113,-313C113,-313 73,-313 73,-313 67,-313 61,-307 61,-301 61,-301 61,-285 61,-285 61,-279 67,-273 73,-273 73,-273 113,-273 113,-273 119,-273 125,-279 125,-285 125,-285 125,-301 125,-301 125,-307 119,-313 113,-313\"/>\n<text text-anchor=\"middle\" x=\"93\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Pauza</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Czeka na decyzję\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M187,-131C187,-131 71,-131 71,-131 65,-131 59,-125 59,-119 59,-119 59,-103 59,-103 59,-97 65,-91 71,-91 71,-91 187,-91 187,-91 193,-91 199,-97 199,-103 199,-103 199,-119 199,-119 199,-125 193,-131 187,-131\"/>\n<text text-anchor=\"middle\" x=\"129\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Czeka na decyzję</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Zapis / przejście\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M256.5,-40C256.5,-40 147.5,-40 147.5,-40 141.5,-40 135.5,-34 135.5,-28 135.5,-28 135.5,-12 135.5,-12 135.5,-6 141.5,0 147.5,0 147.5,0 256.5,0 256.5,0 262.5,0 268.5,-6 268.5,-12 268.5,-12 268.5,-28 268.5,-28 268.5,-34 262.5,-40 256.5,-40\"/>\n<text text-anchor=\"middle\" x=\"202\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Zapis / przejście</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Koniec\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M331.5,-313C331.5,-313 286.5,-313 286.5,-313 280.5,-313 274.5,-307 274.5,-301 274.5,-301 274.5,-285 274.5,-285 274.5,-279 280.5,-273 286.5,-273 286.5,-273 331.5,-273 331.5,-273 337.5,-273 343.5,-279 343.5,-285 343.5,-285 343.5,-301 343.5,-301 343.5,-307 337.5,-313 331.5,-313\"/>\n<text text-anchor=\"middle\" x=\"309\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Koniec</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Zapis serii",
   "head": "Od kliknięcia do dzwonka",
   "lead": "Przykład zapisu ósmego powtórzenia z następującą przerwą. Obserwatorzy po zapisie mogą zareagować w różnej kolejności.",
   "type": "SEQ",
   "nodes": [
    [
     "Ekran",
     "Przycisk Zapisz serię przekazuje funkcję zmieniającą sesję. MainActivity blokuje równoczesne kliknięcia flagą busy.",
     "W310 A53"
    ],
    [
     "Repozytorium",
     "Po gotowości bazy zajmuje muteks i otwiera transakcję. Przy niezgodności rewizji kończy bez zapisu.",
     "R235"
    ],
    [
     "Silnik",
     "complete buduje SetResult z bieżącym ciężarem. enter wyznacza dalszy krok i zwiększa rewizję.",
     "E80 E40"
    ],
    [
     "Room",
     "Zapisuje cały dokument sesji w jednym wierszu. Obserwatorzy odczytują nowy stan.",
     "R251 R122"
    ],
    [
     "Usługa",
     "Obserwuje aktywną sesję. Dzwonek zmiany kroku oraz odświeżanie notyfikacji mają osobne pętle.",
     "S35 S84"
    ]
   ],
   "edges": [
    [
     0,
     1,
     "ID sesji i rewizja"
    ],
    [
     1,
     3,
     "pobierz aktualną sesję"
    ],
    [
     3,
     1,
     "sprawdź rewizję"
    ],
    [
     1,
     2,
     "complete · 8 powt."
    ],
    [
     2,
     1,
     "wynik i krok REST"
    ],
    [
     1,
     3,
     "zapisz nową rewizję"
    ],
    [
     3,
     1,
     "odczytaj zmianę"
    ],
    [
     1,
     0,
     "StateFlow · przerwa"
    ],
    [
     1,
     4,
     "StateFlow · sygnał"
    ],
    [
     4,
     1,
     "po czasie · tick"
    ]
   ]
  },
  {
   "title": "Model danych",
   "head": "Co trafia do bazy?",
   "lead": "Trzy tabele Room na górze. Niżej struktury wewnątrz JSON. Powiązania przez ID nie są kluczami obcymi SQLite.",
   "type": "TB",
   "nodes": [
    [
     "plans · id",
     "PlanRow ma id, content i updatedAt. Porządek zależy od updatedAt.",
     "R15 R20"
    ],
    [
     "sessions · id",
     "SessionRow ma id, content, startedAt i opcjonalne finishedAt. NULL oznacza aktywną sesję.",
     "R16 R24"
    ],
    [
     "metadata · key",
     "Znaczniki importu oraz prepared-weight z ID ćwiczenia. DataStore jest oddzielny.",
     "R17 R136"
    ],
    [
     "WorkoutPlan",
     "Plan zawiera uporządkowaną listę wpisów ćwiczeń. Kopia w sesji zachowuje stan z chwili rozpoczęcia.",
     "M75"
    ],
    [
     "WorkoutSession",
     "Plan, lista kroków, mapa wyników, rewizja, stan czasu i historia nawigacji.",
     "M106"
    ],
    [
     "Exercise",
     "entryId identyfikuje wystąpienie w planie, exerciseId łączy historię. Dodatkowe obciążenia są częścią wpisu.",
     "M16 M58"
    ],
    [
     "Step",
     "Krok pracy lub przerwy identyfikuje wpis, serię, stronę i warunki przejścia.",
     "M93"
    ],
    [
     "SetResult",
     "Status, kg, czas lub powtórzenia i data. Wynik należy do kroku pracy. Nie ma osobnej tabeli wyników.",
     "M100"
    ],
    [
     "PreparedWeight",
     "Ciężar w gramach i data ręcznej zmiany. Odczytywany według exerciseId.",
     "M131 R125"
    ]
   ],
   "edges": [
    [
     0,
     3,
     "JSON"
    ],
    [
     1,
     4,
     "JSON"
    ],
    [
     2,
     8,
     "kg"
    ],
    [
     4,
     3,
     "1 kopia"
    ],
    [
     3,
     5,
     "0…n"
    ],
    [
     4,
     6,
     "1…n"
    ],
    [
     4,
     7,
     "0…n"
    ],
    [
     6,
     5,
     "entryId"
    ],
    [
     7,
     6,
     "stepId"
    ],
    [
     8,
     5,
     "exerciseId"
    ]
   ],
   "svg": "<svg width=\"482pt\" height=\"436pt\"\n viewBox=\"0.00 0.00 481.68 435.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 419.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M45.65,-272.85C47.36,-263.47 49.7,-252.06 52.5,-242 53.74,-237.52 55.25,-232.82 56.81,-228.29\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"58.92,-228.83 58.95,-222.26 54.83,-227.38 58.92,-228.83\"/>\n<text text-anchor=\"middle\" x=\"65\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">JSON</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M173.5,-363.69C173.5,-350.74 173.5,-333.56 173.5,-319.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"175.67,-319.47 173.5,-313.27 171.33,-319.47 175.67,-319.47\"/>\n<text text-anchor=\"middle\" x=\"186\" y=\"-336\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">JSON</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M382.08,-181.69C378.44,-168.74 373.61,-151.56 369.66,-137.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"371.68,-136.66 367.91,-131.27 367.5,-137.83 371.68,-136.66\"/>\n<text text-anchor=\"middle\" x=\"383\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">kg</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M76.9,-181.66C89.31,-159.15 111.19,-121.22 133.5,-91 145.44,-74.83 160.33,-57.93 172.52,-44.79\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"174.24,-46.13 176.89,-40.12 171.07,-43.17 174.24,-46.13\"/>\n<text text-anchor=\"middle\" x=\"144.5\" y=\"-108.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">0…n</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M140.12,-272.84C130.83,-266.94 120.97,-260.11 112.5,-253 103.2,-245.2 93.94,-235.59 86.19,-226.88\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"87.77,-225.39 82.05,-222.16 84.51,-228.25 87.77,-225.39\"/>\n<text text-anchor=\"middle\" x=\"130.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">1 kopia</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M173.56,-272.83C173.86,-250.8 175.06,-213.63 179.5,-182 181.6,-167.04 185.3,-150.56 188.61,-137.35\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"190.76,-137.69 190.2,-131.15 186.56,-136.62 190.76,-137.69\"/>\n<text text-anchor=\"middle\" x=\"190.5\" y=\"-199.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">1…n</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M191.73,-272.69C204.39,-259.28 221.34,-241.31 234.86,-226.98\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"236.63,-228.27 239.31,-222.27 233.48,-225.29 236.63,-228.27\"/>\n<text text-anchor=\"middle\" x=\"232.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">0…n</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M195.5,-90.69C195.5,-77.74 195.5,-60.56 195.5,-46.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"197.67,-46.47 195.5,-40.27 193.33,-46.47 197.67,-46.47\"/>\n<text text-anchor=\"middle\" x=\"213\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">entryId</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M244.05,-181.69C234.87,-168.51 222.62,-150.94 212.73,-136.73\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"214.25,-135.12 208.93,-131.27 210.69,-137.6 214.25,-135.12\"/>\n<text text-anchor=\"middle\" x=\"246\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">stepId</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M326.67,-90.91C300.37,-76.89 264.57,-57.81 237.01,-43.12\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"237.76,-41.06 231.27,-40.06 235.72,-44.89 237.76,-41.06\"/>\n<text text-anchor=\"middle\" x=\"314.5\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">exerciseId</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"plans · id\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M73,-313C73,-313 12,-313 12,-313 6,-313 0,-307 0,-301 0,-301 0,-285 0,-285 0,-279 6,-273 12,-273 12,-273 73,-273 73,-273 79,-273 85,-279 85,-285 85,-285 85,-301 85,-301 85,-307 79,-313 73,-313\"/>\n<text text-anchor=\"middle\" x=\"42.5\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">plans · id</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"sessions · id\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M214.5,-404C214.5,-404 132.5,-404 132.5,-404 126.5,-404 120.5,-398 120.5,-392 120.5,-392 120.5,-376 120.5,-376 120.5,-370 126.5,-364 132.5,-364 132.5,-364 214.5,-364 214.5,-364 220.5,-364 226.5,-370 226.5,-376 226.5,-376 226.5,-392 226.5,-392 226.5,-398 220.5,-404 214.5,-404\"/>\n<text text-anchor=\"middle\" x=\"173.5\" y=\"-380.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">sessions · id</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"metadata · key\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M438,-222C438,-222 337,-222 337,-222 331,-222 325,-216 325,-210 325,-210 325,-194 325,-194 325,-188 331,-182 337,-182 337,-182 438,-182 438,-182 444,-182 450,-188 450,-194 450,-194 450,-210 450,-210 450,-216 444,-222 438,-222\"/>\n<text text-anchor=\"middle\" x=\"387.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">metadata · key</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"WorkoutPlan\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M107.5,-222C107.5,-222 25.5,-222 25.5,-222 19.5,-222 13.5,-216 13.5,-210 13.5,-210 13.5,-194 13.5,-194 13.5,-188 19.5,-182 25.5,-182 25.5,-182 107.5,-182 107.5,-182 113.5,-182 119.5,-188 119.5,-194 119.5,-194 119.5,-210 119.5,-210 119.5,-216 113.5,-222 107.5,-222\"/>\n<text text-anchor=\"middle\" x=\"66.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">WorkoutPlan</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"WorkoutSession\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M226,-313C226,-313 121,-313 121,-313 115,-313 109,-307 109,-301 109,-301 109,-285 109,-285 109,-279 115,-273 121,-273 121,-273 226,-273 226,-273 232,-273 238,-279 238,-285 238,-285 238,-301 238,-301 238,-307 232,-313 226,-313\"/>\n<text text-anchor=\"middle\" x=\"173.5\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">WorkoutSession</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Exercise\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M223.5,-40C223.5,-40 167.5,-40 167.5,-40 161.5,-40 155.5,-34 155.5,-28 155.5,-28 155.5,-12 155.5,-12 155.5,-6 161.5,0 167.5,0 167.5,0 223.5,0 223.5,0 229.5,0 235.5,-6 235.5,-12 235.5,-12 235.5,-28 235.5,-28 235.5,-34 229.5,-40 223.5,-40\"/>\n<text text-anchor=\"middle\" x=\"195.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Exercise</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Step\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M211,-131C211,-131 180,-131 180,-131 174,-131 168,-125 168,-119 168,-119 168,-103 168,-103 168,-97 174,-91 180,-91 180,-91 211,-91 211,-91 217,-91 223,-97 223,-103 223,-103 223,-119 223,-119 223,-125 217,-131 211,-131\"/>\n<text text-anchor=\"middle\" x=\"195.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Step</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"SetResult\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M289,-222C289,-222 226,-222 226,-222 220,-222 214,-216 214,-210 214,-210 214,-194 214,-194 214,-188 220,-182 226,-182 226,-182 289,-182 289,-182 295,-182 301,-188 301,-194 301,-194 301,-210 301,-210 301,-216 295,-222 289,-222\"/>\n<text text-anchor=\"middle\" x=\"257.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">SetResult</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"8\" aria-label=\"PreparedWeight\">\n<path fill=\"#242439\" stroke=\"#b4befe\" stroke-width=\"1.35\" d=\"M415.5,-131C415.5,-131 309.5,-131 309.5,-131 303.5,-131 297.5,-125 297.5,-119 297.5,-119 297.5,-103 297.5,-103 297.5,-97 303.5,-91 309.5,-91 309.5,-91 415.5,-91 415.5,-91 421.5,-91 427.5,-97 427.5,-103 427.5,-103 427.5,-119 427.5,-119 427.5,-125 421.5,-131 415.5,-131\"/>\n<text text-anchor=\"middle\" x=\"362.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#b4befe\">PreparedWeight</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Przepływ danych",
   "head": "Gdzie zostaje zmiana?",
   "lead": "Prześledź zasięg edycji. Zapisany wynik jest migawką, a parametr ćwiczenia może nadal się zmieniać.",
   "type": "TB",
   "nodes": [
    [
     "Wpisane kg",
     "Zapis w przygotowaniu działa również bez rozpoczęcia sesji.",
     "F195 R136"
    ],
    [
     "Zapis na stałe",
     "W oknie przerwy wybór rodzaju i właściciela kieruje do konkretnego wpisu.",
     "T46 R196"
    ],
    [
     "Korekta ±5 s",
     "Krótkie dotknięcie dotyczy tylko jednego odcinka. Przytrzymanie otwiera ciężar.",
     "W151 E138"
    ],
    [
     "Ciężar w treningu",
     "Zmienia wpis w kopii planu. Edycja nadchodzącego kroku może naruszyć trwającą stronę.",
     "E292 E303",
     "!1"
    ],
    [
     "Preferencja ćwiczenia",
     "Klucz wspólny dla planów z tym samym exerciseId.",
     "R136 M131"
    ],
    [
     "Plan w bazie",
     "Stałe ustawienie przerwy trafia do wybranego wpisu jednego planu.",
     "R217"
    ],
    [
     "Aktywna sesja",
     "Zawiera kopię planu i własne kroki. Zmiany czasu i kg są zapisywane z sesją.",
     "M106 R251"
    ],
    [
     "Wynik w historii",
     "Zapisany krok przechowuje własne kg. Edycja wyniku może przeliczyć propozycję.",
     "M100 E281"
    ],
    [
     "Kolejny start",
     "prepare dobiera czas i kg dla każdego ćwiczenia, potem start tworzy kopię.",
     "D16 E324"
    ]
   ],
   "edges": [
    [
     0,
     4,
     ""
    ],
    [
     1,
     5,
     ""
    ],
    [
     1,
     6,
     ""
    ],
    [
     2,
     6,
     ""
    ],
    [
     3,
     6,
     ""
    ],
    [
     6,
     7,
     "zapisz"
    ],
    [
     4,
     8,
     "ręczny wpis"
    ],
    [
     5,
     8,
     "parametry"
    ],
    [
     7,
     8,
     "progresja"
    ]
   ],
   "svg": "<svg width=\"610pt\" height=\"364pt\"\n viewBox=\"0.00 0.00 609.68 363.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 347.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M84.5,-210.78C84.5,-190.81 84.5,-159.45 84.5,-137.44\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"86.67,-137.41 84.5,-131.21 82.33,-137.41 86.67,-137.41\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M218.36,-291.96C218.19,-267.46 217.88,-224.79 217.68,-197.5\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"219.85,-197.44 217.64,-191.25 215.51,-197.47 219.85,-197.44\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M252.15,-291.88C272.06,-280.56 297.38,-266.17 318.21,-254.33\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"319.36,-256.17 323.68,-251.22 317.22,-252.4 319.36,-256.17\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M357.5,-291.88C357.5,-281.57 357.5,-268.71 357.5,-257.56\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"359.67,-257.42 357.5,-251.22 355.33,-257.42 359.67,-257.42\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M471.19,-291.88C449.53,-280.47 421.94,-265.94 399.36,-254.05\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"400.23,-252.05 393.74,-251.08 398.21,-255.89 400.23,-252.05\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M103.42,-90.85C113.81,-80.93 127.26,-69.04 140.5,-60 149.4,-53.93 159.37,-48.19 169.11,-43.08\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"170.29,-44.91 174.81,-40.14 168.31,-41.05 170.29,-44.91\"/>\n<text text-anchor=\"middle\" x=\"169.5\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">ręczny wpis</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M217.5,-150.83C217.5,-124.23 217.5,-76.07 217.5,-46.48\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"219.67,-46.3 217.5,-40.1 215.33,-46.3 219.67,-46.3\"/>\n<text text-anchor=\"middle\" x=\"243.5\" y=\"-108.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">parametry</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M357.66,-210.78C357.83,-190.81 358.1,-159.45 358.28,-137.44\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"360.45,-137.43 358.34,-131.21 356.11,-137.39 360.45,-137.43\"/>\n<text text-anchor=\"middle\" x=\"374\" y=\"-168.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">zapisz</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M328.25,-90.91C306.23,-77.01 276.32,-58.13 253.14,-43.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"254.1,-41.54 247.7,-40.06 251.78,-45.21 254.1,-41.54\"/>\n<text text-anchor=\"middle\" x=\"319.5\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">progresja</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"Wpisane kg\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M123,-251C123,-251 46,-251 46,-251 40,-251 34,-245 34,-239 34,-239 34,-223 34,-223 34,-217 40,-211 46,-211 46,-211 123,-211 123,-211 129,-211 135,-217 135,-223 135,-223 135,-239 135,-239 135,-245 129,-251 123,-251\"/>\n<text text-anchor=\"middle\" x=\"84.5\" y=\"-227.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">Wpisane kg</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Zapis na stałe\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M265.5,-332C265.5,-332 171.5,-332 171.5,-332 165.5,-332 159.5,-326 159.5,-320 159.5,-320 159.5,-304 159.5,-304 159.5,-298 165.5,-292 171.5,-292 171.5,-292 265.5,-292 265.5,-292 271.5,-292 277.5,-298 277.5,-304 277.5,-304 277.5,-320 277.5,-320 277.5,-326 271.5,-332 265.5,-332\"/>\n<text text-anchor=\"middle\" x=\"218.5\" y=\"-308.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Zapis na stałe</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Korekta ±5 s\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M401,-332C401,-332 314,-332 314,-332 308,-332 302,-326 302,-320 302,-320 302,-304 302,-304 302,-298 308,-292 314,-292 314,-292 401,-292 401,-292 407,-292 413,-298 413,-304 413,-304 413,-320 413,-320 413,-326 407,-332 401,-332\"/>\n<text text-anchor=\"middle\" x=\"357.5\" y=\"-308.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Korekta ±5 s</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"Ciężar w treningu\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M566,-332C566,-332 449,-332 449,-332 443,-332 437,-326 437,-320 437,-320 437,-304 437,-304 437,-298 443,-292 449,-292 449,-292 566,-292 566,-292 572,-292 578,-298 578,-304 578,-304 578,-320 578,-320 578,-326 572,-332 566,-332\"/>\n<text text-anchor=\"middle\" x=\"507.5\" y=\"-308.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">Ciężar w treningu</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Preferencja ćwiczenia\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M157,-131C157,-131 12,-131 12,-131 6,-131 0,-125 0,-119 0,-119 0,-103 0,-103 0,-97 6,-91 12,-91 12,-91 157,-91 157,-91 163,-91 169,-97 169,-103 169,-103 169,-119 169,-119 169,-125 163,-131 157,-131\"/>\n<text text-anchor=\"middle\" x=\"84.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Preferencja ćwiczenia</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Plan w bazie\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M259,-191C259,-191 176,-191 176,-191 170,-191 164,-185 164,-179 164,-179 164,-163 164,-163 164,-157 170,-151 176,-151 176,-151 259,-151 259,-151 265,-151 271,-157 271,-163 271,-163 271,-179 271,-179 271,-185 265,-191 259,-191\"/>\n<text text-anchor=\"middle\" x=\"217.5\" y=\"-167.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Plan w bazie</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Aktywna sesja\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M405,-251C405,-251 310,-251 310,-251 304,-251 298,-245 298,-239 298,-239 298,-223 298,-223 298,-217 304,-211 310,-211 310,-211 405,-211 405,-211 411,-211 417,-217 417,-223 417,-223 417,-239 417,-239 417,-245 411,-251 405,-251\"/>\n<text text-anchor=\"middle\" x=\"357.5\" y=\"-227.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Aktywna sesja</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Wynik w historii\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M411,-131C411,-131 306,-131 306,-131 300,-131 294,-125 294,-119 294,-119 294,-103 294,-103 294,-97 300,-91 306,-91 306,-91 411,-91 411,-91 417,-91 423,-97 423,-103 423,-103 423,-119 423,-119 423,-125 417,-131 411,-131\"/>\n<text text-anchor=\"middle\" x=\"358.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Wynik w historii</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"8\" aria-label=\"Kolejny start\">\n<path fill=\"#242439\" stroke=\"#b4befe\" stroke-width=\"1.35\" d=\"M259.5,-40C259.5,-40 175.5,-40 175.5,-40 169.5,-40 163.5,-34 163.5,-28 163.5,-28 163.5,-12 163.5,-12 163.5,-6 169.5,0 175.5,0 175.5,0 259.5,0 259.5,0 265.5,0 271.5,-6 271.5,-12 271.5,-12 271.5,-28 271.5,-28 271.5,-34 265.5,-40 259.5,-40\"/>\n<text text-anchor=\"middle\" x=\"217.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#b4befe\">Kolejny start</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Progresja",
   "head": "Skąd bierze się następny ciężar?",
   "lead": "Diagram opisuje propozycję kg dla ćwiczenia na powtórzenia z włączonym obciążeniem. Reguła czasu działa osobno.",
   "type": "TB",
   "nodes": [
    [
     "Poprzednia sesja?",
     "Szukana jest ostatnia zakończona sesja z pasującym ćwiczeniem i trybem. Całkowicie pominięte ćwiczenie może zostać ominięte w wyszukiwaniu.",
     "E324",
     "!4"
    ],
    [
     "Wartość początkowa",
     "Pierwszeństwo ma zapis ręczny, dalej ustawienie planu lub zero.",
     "E329 M45"
    ],
    [
     "Nowszy ręczny wpis?",
     "Data ustawienia jest porównywana z początkiem poprzedniej sesji.",
     "E332"
    ],
    [
     "Ręczny ciężar",
     "Nowsza wartość zastępuje propozycję, bez automatycznego dodawania kroku.",
     "E337"
    ],
    [
     "Wszystkie cele?",
     "Każda seria i strona musi mieć wynik, osiągnięty cel i identyczny ciężar. Progresja musi być włączona dla poprzedniego i obecnego wpisu.",
     "E315 E333"
    ],
    [
     "Ostatni ciężar",
     "Ostatnia niepusta liczba kg może towarzyszyć brakowi wyniku. Nie ma automatycznej obniżki.",
     "E331",
     "!3"
    ],
    [
     "Ciężar + krok",
     "Dla 3 × 8 przy 20 kg i kroku 1,25 kg następna propozycja wynosi 21,25 kg. Otwarcie ekranu nie dodaje kolejnego kroku.",
     "E337"
    ],
    [
     "Osobno · czas",
     "Ręczny znacznik timeIncreases zwiększa cel raz. Nowsza edycja czasu w planie wygrywa z historią.",
     "E308 E334 I182"
    ]
   ],
   "edges": [
    [
     0,
     1,
     "nie"
    ],
    [
     0,
     2,
     "tak"
    ],
    [
     2,
     3,
     "tak"
    ],
    [
     2,
     4,
     "nie"
    ],
    [
     4,
     5,
     "nie"
    ],
    [
     4,
     6,
     "tak"
    ]
   ],
   "svg": "<svg width=\"524pt\" height=\"345pt\"\n viewBox=\"0.00 0.00 524.18 344.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 328.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M97.23,-272.69C94.03,-259.74 89.78,-242.56 86.3,-228.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"88.36,-227.77 84.76,-222.27 84.15,-228.81 88.36,-227.77\"/>\n<text text-anchor=\"middle\" x=\"101\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">nie</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M137.18,-272.91C163.02,-258.89 198.17,-239.81 225.23,-225.12\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"226.46,-226.93 230.88,-222.06 224.39,-223.11 226.46,-226.93\"/>\n<text text-anchor=\"middle\" x=\"202\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">tak</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M255.58,-181.69C248.48,-168.51 239,-150.94 231.34,-136.73\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"233.25,-135.7 228.39,-131.27 229.43,-137.76 233.25,-135.7\"/>\n<text text-anchor=\"middle\" x=\"253\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">tak</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M287.48,-181.69C302.53,-168.16 322.73,-150 338.74,-135.61\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"340.4,-137.03 343.56,-131.27 337.5,-133.81 340.4,-137.03\"/>\n<text text-anchor=\"middle\" x=\"330\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">nie</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M349.81,-90.69C339.35,-77.39 325.38,-59.62 314.16,-45.36\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"315.7,-43.81 310.16,-40.27 312.29,-46.49 315.7,-43.81\"/>\n<text text-anchor=\"middle\" x=\"343\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">nie</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M380.19,-90.69C390.65,-77.39 404.62,-59.62 415.84,-45.36\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"417.71,-46.49 419.84,-40.27 414.3,-43.81 417.71,-46.49\"/>\n<text text-anchor=\"middle\" x=\"412\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">tak</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"Poprzednia sesja?\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M161,-313C161,-313 43,-313 43,-313 37,-313 31,-307 31,-301 31,-301 31,-285 31,-285 31,-279 37,-273 43,-273 43,-273 161,-273 161,-273 167,-273 173,-279 173,-285 173,-285 173,-301 173,-301 173,-307 167,-313 161,-313\"/>\n<text text-anchor=\"middle\" x=\"102\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">Poprzednia sesja?</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Wartość początkowa\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M148,-222C148,-222 12,-222 12,-222 6,-222 0,-216 0,-210 0,-210 0,-194 0,-194 0,-188 6,-182 12,-182 12,-182 148,-182 148,-182 154,-182 160,-188 160,-194 160,-194 160,-210 160,-210 160,-216 154,-222 148,-222\"/>\n<text text-anchor=\"middle\" x=\"80\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Wartość początkowa</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Nowszy ręczny wpis?\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M335.5,-222C335.5,-222 196.5,-222 196.5,-222 190.5,-222 184.5,-216 184.5,-210 184.5,-210 184.5,-194 184.5,-194 184.5,-188 190.5,-182 196.5,-182 196.5,-182 335.5,-182 335.5,-182 341.5,-182 347.5,-188 347.5,-194 347.5,-194 347.5,-210 347.5,-210 347.5,-216 341.5,-222 335.5,-222\"/>\n<text text-anchor=\"middle\" x=\"266\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Nowszy ręczny wpis?</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"Ręczny ciężar\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M264,-131C264,-131 172,-131 172,-131 166,-131 160,-125 160,-119 160,-119 160,-103 160,-103 160,-97 166,-91 172,-91 172,-91 264,-91 264,-91 270,-91 276,-97 276,-103 276,-103 276,-119 276,-119 276,-125 270,-131 264,-131\"/>\n<text text-anchor=\"middle\" x=\"218\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">Ręczny ciężar</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Wszystkie cele?\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M417.5,-131C417.5,-131 312.5,-131 312.5,-131 306.5,-131 300.5,-125 300.5,-119 300.5,-119 300.5,-103 300.5,-103 300.5,-97 306.5,-91 312.5,-91 312.5,-91 417.5,-91 417.5,-91 423.5,-91 429.5,-97 429.5,-103 429.5,-103 429.5,-119 429.5,-119 429.5,-125 423.5,-131 417.5,-131\"/>\n<text text-anchor=\"middle\" x=\"365\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Wszystkie cele?</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Ostatni ciężar\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M341.5,-40C341.5,-40 248.5,-40 248.5,-40 242.5,-40 236.5,-34 236.5,-28 236.5,-28 236.5,-12 236.5,-12 236.5,-6 242.5,0 248.5,0 248.5,0 341.5,0 341.5,0 347.5,0 353.5,-6 353.5,-12 353.5,-12 353.5,-28 353.5,-28 353.5,-34 347.5,-40 341.5,-40\"/>\n<text text-anchor=\"middle\" x=\"295\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Ostatni ciężar</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Ciężar + krok\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M480.5,-40C480.5,-40 389.5,-40 389.5,-40 383.5,-40 377.5,-34 377.5,-28 377.5,-28 377.5,-12 377.5,-12 377.5,-6 383.5,0 389.5,0 389.5,0 480.5,0 480.5,0 486.5,0 492.5,-6 492.5,-12 492.5,-12 492.5,-28 492.5,-28 492.5,-34 486.5,-40 480.5,-40\"/>\n<text text-anchor=\"middle\" x=\"435\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Ciężar + krok</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Osobno · czas\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M303,-313C303,-313 209,-313 209,-313 203,-313 197,-307 197,-301 197,-301 197,-285 197,-285 197,-279 203,-273 209,-273 209,-273 303,-273 303,-273 309,-273 315,-279 315,-285 315,-285 315,-301 315,-301 315,-307 309,-313 303,-313\"/>\n<text text-anchor=\"middle\" x=\"256\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Osobno · czas</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Oś czasu",
   "head": "Cztery plany krok po kroku",
   "lead": "Kolejność z WorkoutEngine.compile i czas z WorkoutPreparation.estimate dla danych startowych. To nie jest historia użytkownika.",
   "type": "TIME",
   "nodes": [],
   "edges": []
  },
  {
   "title": "Cykl życia",
   "head": "Co przetrwa zamknięcie aplikacji?",
   "lead": "Czas trwania opiera się na zegarze monotonicznym. Znaczniki kalendarzowe porządkują historię.",
   "type": "TB",
   "nodes": [
    [
     "Aktywna sesja",
     "Room ma zapisane kroki i stan zegara. Aplikacja uruchamia usługę po starcie lub odczycie aktywnej sesji.",
     "A58 A83 R225"
    ],
    [
     "Ekran zablokowany",
     "Usługa odlicza w tle. Dźwięki i przypomnienia mogą wymagać blokady CPU.",
     "S72 S84",
     "!14"
    ],
    [
     "Przerwany proces",
     "Usługa zwraca START_STICKY. Ponowny start przez system nie jest gwarantowany. Po wymuszonym zatrzymaniu potrzebne jest ponowne otwarcie.",
     "S99 S112"
    ],
    [
     "Odczyt sesji",
     "Odczyt w transakcji porównuje numer rozruchu Androida z zapisanym bootId.",
     "R68 R115"
    ],
    [
     "Ten sam rozruch",
     "Silnik zachowuje termin. Po opóźnieniu tick obsługuje wygasły etap. Następny aktywny krok dostaje nowy punkt startu.",
     "E111 E71"
    ],
    [
     "Po restarcie",
     "Zwykle pauza z pełnym czasem. Seria oczekująca na Start pozostaje nierozpoczęta.",
     "E118"
    ],
    [
     "Wznowienie",
     "Stan płynie do UI i usługi. Przy braku zgody na powiadomienia sterowanie z panelu może być niedostępne.",
     "A83 S31"
    ],
    [
     "Zakończenie",
     "finishedAt wyłącza sesję z aktywnych. Usługa pozwala wybrzmieć dzwonkowi i zwalnia zasoby.",
     "E273 S52 S167"
    ]
   ],
   "edges": [
    [
     0,
     1,
     "w tle"
    ],
    [
     0,
     2,
     "zatrzymanie"
    ],
    [
     2,
     3,
     "otwarcie"
    ],
    [
     3,
     4,
     "bootId zgodny"
    ],
    [
     3,
     5,
     "inny bootId"
    ],
    [
     4,
     6,
     ""
    ],
    [
     5,
     6,
     "Start / wznów"
    ],
    [
     1,
     6,
     "powrót"
    ],
    [
     6,
     7,
     "koniec"
    ]
   ],
   "svg": "<svg width=\"405pt\" height=\"556pt\"\n viewBox=\"0.00 0.00 404.68 555.68\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g class=\"graph\" transform=\"scale(1 1) rotate(0) translate(15.84 539.84)\">\n\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M99.03,-483.83C94.21,-457.23 85.48,-409.07 80.12,-379.48\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"82.2,-378.81 78.96,-373.1 77.93,-379.59 82.2,-378.81\"/>\n<text text-anchor=\"middle\" x=\"108\" y=\"-456\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">w tle</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M120.08,-483.69C132.28,-470.28 148.63,-452.31 161.67,-437.98\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"163.39,-439.32 165.96,-433.27 160.18,-436.4 163.39,-439.32\"/>\n<text text-anchor=\"middle\" x=\"179\" y=\"-456\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">zatrzymanie</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M74.21,-332.83C72.84,-299.89 73.82,-231.33 100.5,-182 110.61,-163.32 127.75,-147.21 143.49,-135.16\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"145.09,-136.68 148.77,-131.24 142.5,-133.2 145.09,-136.68\"/>\n<text text-anchor=\"middle\" x=\"97.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">powrót</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M183.5,-392.78C183.5,-372.81 183.5,-341.45 183.5,-319.44\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"185.67,-319.41 183.5,-313.21 181.33,-319.41 185.67,-319.41\"/>\n<text text-anchor=\"middle\" x=\"205\" y=\"-350.5\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">otwarcie</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M182.63,-272.69C182.05,-259.74 181.28,-242.56 180.65,-228.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"182.81,-228.37 180.37,-222.27 178.48,-228.57 182.81,-228.37\"/>\n<text text-anchor=\"middle\" x=\"217.5\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">bootId zgodny</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M223.62,-272.93C235.14,-266.98 247.54,-260.11 258.5,-253 270.9,-244.96 283.81,-235.03 294.69,-226.14\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"296.14,-227.76 299.54,-222.14 293.37,-224.41 296.14,-227.76\"/>\n<text text-anchor=\"middle\" x=\"300\" y=\"-245\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">inny bootId</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M179.5,-181.69C179.5,-168.74 179.5,-151.56 179.5,-137.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"181.67,-137.47 179.5,-131.27 177.33,-137.47 181.67,-137.47\"/>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M291.04,-181.91C268.86,-168.01 238.74,-149.13 215.39,-134.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"216.32,-132.52 209.91,-131.06 214.01,-136.19 216.32,-132.52\"/>\n<text text-anchor=\"middle\" x=\"292\" y=\"-154\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">Start / wznów</text>\n</g>\n\n<g class=\"edge\">\n\n<path fill=\"none\" stroke=\"#77809e\" stroke-width=\"1.2\" d=\"M179.5,-90.69C179.5,-77.74 179.5,-60.56 179.5,-46.49\"/>\n<polygon fill=\"#77809e\" stroke=\"#77809e\" stroke-width=\"1.2\" points=\"181.67,-46.47 179.5,-40.27 177.33,-46.47 181.67,-46.47\"/>\n<text text-anchor=\"middle\" x=\"195.5\" y=\"-63\" font-family=\"DejaVu Sans\" font-size=\"10.00\" fill=\"#bac2de\">koniec</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"0\" aria-label=\"Aktywna sesja\">\n<path fill=\"#242439\" stroke=\"#89b4fa\" stroke-width=\"1.35\" d=\"M150,-524C150,-524 55,-524 55,-524 49,-524 43,-518 43,-512 43,-512 43,-496 43,-496 43,-490 49,-484 55,-484 55,-484 150,-484 150,-484 156,-484 162,-490 162,-496 162,-496 162,-512 162,-512 162,-518 156,-524 150,-524\"/>\n<text text-anchor=\"middle\" x=\"102.5\" y=\"-500.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89b4fa\">Aktywna sesja</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"1\" aria-label=\"Ekran zablokowany\">\n<path fill=\"#242439\" stroke=\"#cba6f7\" stroke-width=\"1.35\" d=\"M139,-373C139,-373 12,-373 12,-373 6,-373 0,-367 0,-361 0,-361 0,-345 0,-345 0,-339 6,-333 12,-333 12,-333 139,-333 139,-333 145,-333 151,-339 151,-345 151,-345 151,-361 151,-361 151,-367 145,-373 139,-373\"/>\n<text text-anchor=\"middle\" x=\"75.5\" y=\"-349.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#cba6f7\">Ekran zablokowany</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"2\" aria-label=\"Przerwany proces\">\n<path fill=\"#242439\" stroke=\"#94e2d5\" stroke-width=\"1.35\" d=\"M242,-433C242,-433 125,-433 125,-433 119,-433 113,-427 113,-421 113,-421 113,-405 113,-405 113,-399 119,-393 125,-393 125,-393 242,-393 242,-393 248,-393 254,-399 254,-405 254,-405 254,-421 254,-421 254,-427 248,-433 242,-433\"/>\n<text text-anchor=\"middle\" x=\"183.5\" y=\"-409.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#94e2d5\">Przerwany proces</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"3\" aria-label=\"Odczyt sesji\">\n<path fill=\"#242439\" stroke=\"#fab387\" stroke-width=\"1.35\" d=\"M223.5,-313C223.5,-313 143.5,-313 143.5,-313 137.5,-313 131.5,-307 131.5,-301 131.5,-301 131.5,-285 131.5,-285 131.5,-279 137.5,-273 143.5,-273 143.5,-273 223.5,-273 223.5,-273 229.5,-273 235.5,-279 235.5,-285 235.5,-285 235.5,-301 235.5,-301 235.5,-307 229.5,-313 223.5,-313\"/>\n<text text-anchor=\"middle\" x=\"183.5\" y=\"-289.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#fab387\">Odczyt sesji</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"4\" aria-label=\"Ten sam rozruch\">\n<path fill=\"#242439\" stroke=\"#f9e2af\" stroke-width=\"1.35\" d=\"M234,-222C234,-222 125,-222 125,-222 119,-222 113,-216 113,-210 113,-210 113,-194 113,-194 113,-188 119,-182 125,-182 125,-182 234,-182 234,-182 240,-182 246,-188 246,-194 246,-194 246,-210 246,-210 246,-216 240,-222 234,-222\"/>\n<text text-anchor=\"middle\" x=\"179.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f9e2af\">Ten sam rozruch</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"5\" aria-label=\"Po restarcie\">\n<path fill=\"#242439\" stroke=\"#a6e3a1\" stroke-width=\"1.35\" d=\"M361,-222C361,-222 282,-222 282,-222 276,-222 270,-216 270,-210 270,-210 270,-194 270,-194 270,-188 276,-182 282,-182 282,-182 361,-182 361,-182 367,-182 373,-188 373,-194 373,-194 373,-210 373,-210 373,-216 367,-222 361,-222\"/>\n<text text-anchor=\"middle\" x=\"321.5\" y=\"-198.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#a6e3a1\">Po restarcie</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"6\" aria-label=\"Wznowienie\">\n<path fill=\"#242439\" stroke=\"#f5c2e7\" stroke-width=\"1.35\" d=\"M219,-131C219,-131 140,-131 140,-131 134,-131 128,-125 128,-119 128,-119 128,-103 128,-103 128,-97 134,-91 140,-91 140,-91 219,-91 219,-91 225,-91 231,-97 231,-103 231,-103 231,-119 231,-119 231,-125 225,-131 219,-131\"/>\n<text text-anchor=\"middle\" x=\"179.5\" y=\"-107.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#f5c2e7\">Wznowienie</text>\n</g>\n\n<g class=\"node\" role=\"button\" tabindex=\"0\" data-node=\"7\" aria-label=\"Zakończenie\">\n<path fill=\"#242439\" stroke=\"#89dceb\" stroke-width=\"1.35\" d=\"M221.5,-40C221.5,-40 137.5,-40 137.5,-40 131.5,-40 125.5,-34 125.5,-28 125.5,-28 125.5,-12 125.5,-12 125.5,-6 131.5,0 137.5,0 137.5,0 221.5,0 221.5,0 227.5,0 233.5,-6 233.5,-12 233.5,-12 233.5,-28 233.5,-28 233.5,-34 227.5,-40 221.5,-40\"/>\n<text text-anchor=\"middle\" x=\"179.5\" y=\"-16.6\" font-family=\"DejaVu Sans\" font-size=\"13.00\" fill=\"#89dceb\">Zakończenie</text>\n</g>\n</g>\n</svg>\n"
  },
  {
   "title": "Mapa testów",
   "head": "Które zachowania zostały sprawdzone?",
   "lead": "Macierz wiąże funkcje z wybranymi scenariuszami. Nie mierzy procentu pokrycia linii kodu.",
   "type": "TEST",
   "nodes": [],
   "edges": []
  }
 ],
 "plans": [
  {
   "id": "fe90c360-a2ea-5b9f-9765-e3555b3c6681",
   "name": "GÓRA A",
   "subtitle": "Poniedziałek · siła i objętość",
   "note": "",
   "exercises": [
    {
     "entryId": "542ca6da-7976-5ce5-abc5-404683ff37aa",
     "exerciseId": "f0320689-69cd-510f-9473-9e6414b6cf03",
     "name": "Rozgrzewka",
     "sets": 1,
     "repMin": 6,
     "targets": [
      0
     ],
     "restSeconds": 0,
     "mode": "TIME",
     "seconds": 300,
     "weighted": false,
     "note": "Rozgrzej każdy ćwiczony staw wymachami i dynamicznym rozciąganiem. Lekko pobudź mięśnie gumą oporową. Opcjonalnie 2–3 min skakanki lub walki z cieniem. W planie: 5–10 min.",
     "progression": false,
     "restAfterSeconds": 0,
     "line": 12
    },
    {
     "entryId": "f0aa83de-816f-50d8-9326-f5472edd757e",
     "exerciseId": "0fad91db-1de5-5e1d-ae8c-690b8273dfc0",
     "name": "Wyciskanie sztangi leżąc",
     "sets": 3,
     "repMin": 6,
     "targets": [
      8,
      8,
      8
     ],
     "restSeconds": 180,
     "restAfterSeconds": 120,
     "line": 29
    },
    {
     "entryId": "0f6d9b03-494f-53ad-bc68-df070033f21a",
     "exerciseId": "4c0d1eb0-7fbc-54d7-a502-2674b168689d",
     "name": "Wiosłowanie sztangą w opadzie",
     "sets": 3,
     "repMin": 8,
     "targets": [
      10,
      10,
      10
     ],
     "restSeconds": 180,
     "restAfterSeconds": 120,
     "line": 43
    },
    {
     "entryId": "66d62bf5-bb11-52d3-aadb-2b3df670428d",
     "exerciseId": "cb227d20-5299-5c36-ba7f-aa1b795ae349",
     "name": "Wyciskanie hantli nad głowę",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 180,
     "alternativeName": "Dipy",
     "alternativeId": "6c7c0c46-5cbe-5829-a71f-a8b14a24b050",
     "alternativeWeighted": true,
     "note": "Możesz wykonywać zamiennie z dipami, np. co drugi trening.",
     "restAfterSeconds": 120,
     "line": 57
    },
    {
     "entryId": "fa21eed1-f20a-5815-83db-4baebba564c6",
     "exerciseId": "4a720e79-04d0-5cb5-a35e-25dcd7e98b40",
     "name": "Rozpiętki",
     "sets": 3,
     "repMin": 12,
     "targets": [
      15,
      15,
      15
     ],
     "restSeconds": 90,
     "restAfterSeconds": 90,
     "line": 75
    },
    {
     "entryId": "c9b2c60e-4c19-5a38-b8f9-4b8f50471e00",
     "exerciseId": "2cd00c12-4c79-50f1-bb66-f174b756dc29",
     "name": "Wznosy bokiem",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 90,
     "restAfterSeconds": 90,
     "line": 89
    },
    {
     "entryId": "cf2fd15d-c207-51bd-8686-42d18bf5a26d",
     "exerciseId": "0459d158-5acb-5016-b993-fc9df4389d13",
     "name": "Wyciskanie francuskie",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 120,
     "group": "824b0ea2-7f89-52de-853e-623e7e51e794",
     "note": "Seria łączona: triceps → biceps → przerwa.",
     "restAfterSeconds": 90,
     "line": 103
    },
    {
     "entryId": "f3cd4741-9d2a-5795-8651-3d05a7dc52b0",
     "exerciseId": "af88ca58-13c4-5d72-9cb9-fe69dcd81ff0",
     "name": "Uginanie młotkowe",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 120,
     "group": "824b0ea2-7f89-52de-853e-623e7e51e794",
     "restAfterSeconds": 0,
     "line": 119
    }
   ],
   "steps": [
    [
     0,
     1,
     "BOTH",
     "WORK",
     300,
     "AUTO"
    ],
    [
     1,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     2,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     3,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     4,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     6,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     1,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     6,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     2,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     6,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ]
   ],
   "duration": 3465
  },
  {
   "id": "5184ae3b-099f-5d31-9ab6-f682bea928fb",
   "name": "DÓŁ A",
   "subtitle": "Wtorek · nogi i stabilizacja",
   "note": "Aktywna stopa na trzech punktach podparcia; pracuj na aktywnym brzuchu.",
   "exercises": [
    {
     "entryId": "c32551dd-ac95-5124-8693-82fda19df1b1",
     "exerciseId": "f0320689-69cd-510f-9473-9e6414b6cf03",
     "name": "Rozgrzewka",
     "sets": 1,
     "repMin": 6,
     "targets": [
      0
     ],
     "restSeconds": 0,
     "mode": "TIME",
     "seconds": 300,
     "weighted": false,
     "note": "Rozgrzej każdy ćwiczony staw wymachami i dynamicznym rozciąganiem. Lekko pobudź mięśnie gumą oporową. Opcjonalnie 2–3 min skakanki lub walki z cieniem. W planie: 5–10 min.",
     "progression": false,
     "restAfterSeconds": 0,
     "line": 142
    },
    {
     "entryId": "6f334247-6357-5ce8-9ec6-65a2719377e8",
     "exerciseId": "3b6f26bc-7363-5ccc-af1e-ba80eb43402b",
     "name": "Box squat",
     "sets": 3,
     "repMin": 6,
     "targets": [
      8,
      8,
      8
     ],
     "restSeconds": 180,
     "restAfterSeconds": 180,
     "line": 159
    },
    {
     "entryId": "3956ca7b-3331-5b21-be07-2ed3499506c2",
     "exerciseId": "01cbf21e-1cba-51b4-864b-87ec1e6b59b5",
     "name": "Żurawie",
     "sets": 3,
     "repMin": 8,
     "targets": [
      10,
      10,
      10
     ],
     "restSeconds": 180,
     "weighted": false,
     "progression": false,
     "restAfterSeconds": 180,
     "line": 173
    },
    {
     "entryId": "9d18595a-c2d0-5280-8f76-9184276b9f14",
     "exerciseId": "e7e26cd9-e05d-5b33-86c3-f44b34ae3bc0",
     "name": "Bułgary",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 180,
     "unilateral": true,
     "restAfterSeconds": 120,
     "line": 189
    },
    {
     "entryId": "27ed7434-092c-560b-9440-08966dc8e7e8",
     "exerciseId": "8f88196f-55fa-5e0e-933d-d54f4d8fda29",
     "name": "Łydka jednonóż na podwyższeniu",
     "sets": 3,
     "repMin": 12,
     "targets": [
      15,
      15,
      15
     ],
     "restSeconds": 90,
     "unilateral": true,
     "weighted": true,
     "progression": false,
     "restAfterSeconds": 90,
     "weightGrams": 0,
     "line": 204
    },
    {
     "entryId": "a0d7f37b-076f-52da-b48b-5fe73c118d11",
     "exerciseId": "f4d74aea-404c-5bde-b843-93724c0a95fd",
     "name": "Przywodziciel w desce bokiem",
     "sets": 3,
     "repMin": 15,
     "targets": [
      20,
      20,
      20
     ],
     "restSeconds": 90,
     "unilateral": true,
     "weighted": false,
     "mode": "TIME",
     "seconds": 20,
     "note": "Oryginalny zakres: 15–20 s na stronę.",
     "progression": false,
     "restAfterSeconds": 90,
     "line": 222
    },
    {
     "entryId": "e0465083-6d2a-501b-a4da-42e4c79515b5",
     "exerciseId": "e6c1e170-bd19-59d1-9134-eef6a11b6aa0",
     "name": "Core, stopy i guma",
     "sets": 1,
     "repMin": 6,
     "targets": [
      0
     ],
     "restSeconds": 0,
     "mode": "NOTE",
     "weighted": false,
     "note": "Core/brzuch oraz ćwiczenia ze stopą i gumą. Oryginalny plan nie podaje konkretnych ćwiczeń ani objętości; ten punkt możesz samodzielnie rozwinąć w edytorze.",
     "progression": false,
     "restAfterSeconds": 0,
     "line": 242
    }
   ],
   "steps": [
    [
     0,
     1,
     "BOTH",
     "WORK",
     300,
     "AUTO"
    ],
    [
     1,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     3,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     3,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     1,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     2,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     3,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     4,
     1,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     1,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     2,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     2,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     3,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     3,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     1,
     "LEFT",
     "WORK",
     20,
     "CONFIRM"
    ],
    [
     5,
     1,
     "RIGHT",
     "WORK",
     20,
     "CONFIRM"
    ],
    [
     5,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     2,
     "LEFT",
     "WORK",
     20,
     "CONFIRM"
    ],
    [
     5,
     2,
     "RIGHT",
     "WORK",
     20,
     "CONFIRM"
    ],
    [
     5,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     3,
     "LEFT",
     "WORK",
     20,
     "CONFIRM"
    ],
    [
     5,
     3,
     "RIGHT",
     "WORK",
     20,
     "CONFIRM"
    ],
    [
     5,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     6,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ]
   ],
   "duration": 3390
  },
  {
   "id": "c2452165-a86a-5abc-8870-159900c8f641",
   "name": "GÓRA B",
   "subtitle": "Piątek · plecy i barki",
   "note": "",
   "exercises": [
    {
     "entryId": "42dd7e09-bca3-5fd5-add5-d4c3a7a8c36c",
     "exerciseId": "f0320689-69cd-510f-9473-9e6414b6cf03",
     "name": "Rozgrzewka",
     "sets": 1,
     "repMin": 6,
     "targets": [
      0
     ],
     "restSeconds": 0,
     "mode": "TIME",
     "seconds": 300,
     "weighted": false,
     "note": "Rozgrzej każdy ćwiczony staw wymachami i dynamicznym rozciąganiem. Lekko pobudź mięśnie gumą oporową. Opcjonalnie 2–3 min skakanki lub walki z cieniem. W planie: 5–10 min.",
     "progression": false,
     "restAfterSeconds": 0,
     "line": 266
    },
    {
     "entryId": "71b070ec-d33f-5390-877e-76aaf5eb5fd2",
     "exerciseId": "d51a063d-1aae-51f8-816e-52594eb5d845",
     "name": "Podciąganie",
     "sets": 3,
     "repMin": 6,
     "targets": [
      8,
      8,
      8
     ],
     "restSeconds": 180,
     "weighted": true,
     "progression": false,
     "restAfterSeconds": 120,
     "weightGrams": 0,
     "line": 283
    },
    {
     "entryId": "e6244b2d-8673-555a-a58e-7fb4ad42e91a",
     "exerciseId": "3de93233-4db1-5d57-b813-55820a1cd267",
     "name": "Wyciskanie hantli na skosie",
     "sets": 3,
     "repMin": 8,
     "targets": [
      10,
      10,
      10
     ],
     "restSeconds": 180,
     "restAfterSeconds": 120,
     "line": 300
    },
    {
     "entryId": "896202d7-4698-50a9-b873-aa66f9c282ea",
     "exerciseId": "2bad6580-061c-51de-b4c6-9b38cebd2d65",
     "name": "Wiosłowanie hantlem jednorącz",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 180,
     "unilateral": true,
     "restAfterSeconds": 120,
     "line": 314
    },
    {
     "entryId": "3f0c3428-f431-511e-af90-7e5dadb718bd",
     "exerciseId": "8b2d8abd-6daf-5922-bfd3-b63c99995564",
     "name": "Y raise",
     "sets": 3,
     "repMin": 12,
     "targets": [
      15,
      15,
      15
     ],
     "restSeconds": 90,
     "restAfterSeconds": 90,
     "line": 329
    },
    {
     "entryId": "9ea50e7e-911f-5911-953e-aab8b31b70b4",
     "exerciseId": "2cd00c12-4c79-50f1-bb66-f174b756dc29",
     "name": "Wznosy bokiem",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 90,
     "restAfterSeconds": 90,
     "line": 343
    },
    {
     "entryId": "f0ab18fb-5e3a-5cbb-a663-f0041c5d56f9",
     "exerciseId": "2260b314-2c59-55aa-b42d-ea8a66a03104",
     "name": "Ściąganie gumy z góry na triceps",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 120,
     "weighted": true,
     "group": "574499ab-9e85-5aaf-9278-974e26d2edf8",
     "note": "Seria łączona: triceps → biceps → przerwa.",
     "progression": false,
     "restAfterSeconds": 90,
     "extraLoads": {
      "bandGrams": 0
     },
     "weightGrams": 0,
     "line": 357
    },
    {
     "entryId": "a1348614-5c4f-522e-bd18-5dbd812993fd",
     "exerciseId": "bd65d4f6-db28-5b59-a815-49037ea1f231",
     "name": "Uginanie z supinacją w oparciu o kolano",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 120,
     "unilateral": true,
     "group": "574499ab-9e85-5aaf-9278-974e26d2edf8",
     "restAfterSeconds": 0,
     "line": 379
    }
   ],
   "steps": [
    [
     0,
     1,
     "BOTH",
     "WORK",
     300,
     "AUTO"
    ],
    [
     1,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     2,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     2,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     2,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     3,
     1,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     2,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     3,
     3,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     4,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     6,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     1,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     1,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     1,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     6,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     2,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     2,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     2,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     6,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     3,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     7,
     3,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ]
   ],
   "duration": 3735
  },
  {
   "id": "d96844bf-9eff-5259-996a-5c55adb81467",
   "name": "DÓŁ B",
   "subtitle": "Sobota · tył nóg i kontrola",
   "note": "Aktywna stopa na trzech punktach podparcia; pracuj na aktywnym brzuchu.",
   "exercises": [
    {
     "entryId": "f977f541-c890-5445-9cd1-165b4e661410",
     "exerciseId": "f0320689-69cd-510f-9473-9e6414b6cf03",
     "name": "Rozgrzewka",
     "sets": 1,
     "repMin": 6,
     "targets": [
      0
     ],
     "restSeconds": 0,
     "mode": "TIME",
     "seconds": 300,
     "weighted": false,
     "note": "Rozgrzej każdy ćwiczony staw wymachami i dynamicznym rozciąganiem. Lekko pobudź mięśnie gumą oporową. Opcjonalnie 2–3 min skakanki lub walki z cieniem. W planie: 5–10 min.",
     "progression": false,
     "restAfterSeconds": 0,
     "line": 403
    },
    {
     "entryId": "39e1626c-4657-5732-af6d-a31db1c5e9b7",
     "exerciseId": "9b3801a7-fe0b-5f56-9078-5b42dcd93b22",
     "name": "RDL",
     "sets": 3,
     "repMin": 6,
     "targets": [
      8,
      8,
      8
     ],
     "restSeconds": 180,
     "restAfterSeconds": 120,
     "line": 420
    },
    {
     "entryId": "cd21eb57-064f-58eb-b8ef-7d5b8762cfb2",
     "exerciseId": "0b1249d1-449b-58e7-a1ee-06f4c80adbf6",
     "name": "Krzesełko przy ścianie",
     "sets": 3,
     "repMin": 8,
     "targets": [
      10,
      10,
      10
     ],
     "restSeconds": 90,
     "weighted": false,
     "mode": "TIME",
     "seconds": 10,
     "note": "Zapis 3×8–10 z dokumentu interpretujemy jako sekundy, zgodnie z ustaleniem.",
     "progression": false,
     "restAfterSeconds": 90,
     "line": 434
    },
    {
     "entryId": "7692bb83-e312-5408-bce6-728f09e933f7",
     "exerciseId": "c19dcd49-9064-5a18-93e4-5d9615c1d00f",
     "name": "Glute bridge jednonóż",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 120,
     "unilateral": true,
     "weighted": false,
     "progression": false,
     "restAfterSeconds": 120,
     "line": 453
    },
    {
     "entryId": "defb529d-48c7-5b05-880f-c00042c1db47",
     "exerciseId": "14f48176-7903-51fe-a4c0-9809f6ac8818",
     "name": "Ćwiczenie na piszczelowy",
     "sets": 3,
     "repMin": 12,
     "targets": [
      15,
      15,
      15
     ],
     "restSeconds": 90,
     "weighted": false,
     "progression": false,
     "restAfterSeconds": 90,
     "line": 470
    },
    {
     "entryId": "c459a456-27b7-5c41-abfe-e8048d0f94bb",
     "exerciseId": "e91ddca9-a3ab-5bbf-ae00-93e00a0a7234",
     "name": "Ćwiczenie na odwodziciel",
     "sets": 3,
     "repMin": 10,
     "targets": [
      12,
      12,
      12
     ],
     "restSeconds": 90,
     "weighted": false,
     "progression": false,
     "restAfterSeconds": 90,
     "line": 486
    },
    {
     "entryId": "c0091024-57d9-5dde-9791-d6bb7eaaa11b",
     "exerciseId": "e6c1e170-bd19-59d1-9134-eef6a11b6aa0",
     "name": "Core, stopy i guma",
     "sets": 1,
     "repMin": 6,
     "targets": [
      0
     ],
     "restSeconds": 0,
     "mode": "NOTE",
     "weighted": false,
     "note": "Core/brzuch oraz ćwiczenia ze stopą i gumą. Oryginalny plan nie podaje konkretnych ćwiczeń ani objętości; ten punkt możesz samodzielnie rozwinąć w edytorze.",
     "progression": false,
     "restAfterSeconds": 0,
     "line": 502
    }
   ],
   "steps": [
    [
     0,
     1,
     "BOTH",
     "WORK",
     300,
     "AUTO"
    ],
    [
     1,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     1,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     2,
     "BOTH",
     "REST",
     180,
     "AUTO"
    ],
    [
     1,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     1,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     2,
     1,
     "BOTH",
     "WORK",
     10,
     "CONFIRM"
    ],
    [
     2,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     2,
     2,
     "BOTH",
     "WORK",
     10,
     "CONFIRM"
    ],
    [
     2,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     2,
     3,
     "BOTH",
     "WORK",
     10,
     "CONFIRM"
    ],
    [
     2,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     3,
     1,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     1,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     3,
     2,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     2,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     3,
     3,
     "LEFT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "RIGHT",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     3,
     3,
     "BOTH",
     "REST",
     120,
     "AUTO"
    ],
    [
     4,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     4,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     4,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     1,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     2,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     2,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     5,
     3,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ],
    [
     5,
     3,
     "BOTH",
     "REST",
     90,
     "AUTO"
    ],
    [
     6,
     1,
     "BOTH",
     "WORK",
     0,
     "CONFIRM"
    ]
   ],
   "duration": 2715
  }
 ],
 "tests": [
  [
   "JournalScreenshotTest",
   31,
   "referenceScreens",
   "android"
  ],
  [
   "RepositoryTest",
   15,
   "seedIsOnceAndRevisionProtectsAgainstDoubleSave",
   "android"
  ],
  [
   "RepositoryTest",
   43,
   "preparedWeightsSurviveReopeningAndKeepLastTypedValue",
   "android"
  ],
  [
   "RestPreferencesTest",
   15,
   "exerciseRestsPersistIndependentlyAndDoNotChangeOtherPlans",
   "android"
  ],
  [
   "StarterRestUpgradeTest",
   20,
   "existingPlansUpgradeOnceWithoutChangingSessionsWeightsOrCustomExercises",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   143,
   "tapAdjustsRestAndHoldChangesUpcomingWeight",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   167,
   "compactPortraitWithLargeText",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   168,
   "regularPortrait",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   169,
   "landscape",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   171,
   "warmupPreviewShowsPriorSetsAndOnlyTheExerciseNoteInDetails",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   194,
   "supersetShowsBothGoalsAndEachTimedSideWaitsForStart",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   215,
   "skipsOnlyAfterHoldingAndReturnsToSkippedSeries",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   255,
   "goesBackOneStageThroughRestAndThenWork",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   285,
   "cancelledAndDisabledHoldsDoNotSkip",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   308,
   "changingStageDuringHoldDoesNotSkipNextExercise",
   "android"
  ],
  [
   "WorkoutLayoutTest",
   329,
   "recordsAndCorrectsResultsWithoutScrolling",
   "android"
  ],
  [
   "WorkoutPreparationUiTest",
   22,
   "individualRestSettingsUpdateEstimateAndStartedPlanIndependently",
   "android"
  ],
  [
   "WorkoutSpeakerDeviceTest",
   24,
   "announcementQueuedBeforeInitializationIsSpokenToCompletion",
   "android"
  ],
  [
   "WorkoutSpeakerDeviceTest",
   41,
   "stopWhileInitializingDiscardsPendingAnnouncement",
   "android"
  ],
  [
   "WorkoutUiTest",
   56,
   "timedSetRingsAtExpiryAndEveryTenSecondsUntilConfirmed",
   "android"
  ],
  [
   "WorkoutUiTest",
   89,
   "recordsWorkoutAndRecalculatesProgressionAfterCorrection",
   "android"
  ],
  [
   "WorkoutUiTest",
   129,
   "changesRestPermanentlyDuringWorkoutAndKeepsQuickAdjustmentsLocal",
   "android"
  ],
  [
   "WorkoutUiTest",
   167,
   "finishesWorkoutFromPlansAndPreservesRecordedResults",
   "android"
  ],
  [
   "WorkoutUiTest",
   211,
   "automaticTimerWorksInBackgroundWithoutInventingRepResult",
   "android"
  ],
  [
   "WorkoutUiTest",
   222,
   "createsAndEditsPlanWithFractionalProgression",
   "android"
  ],
  [
   "WorkoutUiTest",
   253,
   "timerContinuesWithLockedScreenAndNotificationsDenied",
   "android"
  ],
  [
   "WorkoutUiTest",
   273,
   "remembersWeightsAfterLeavingSetupWithoutStartingTraining",
   "android"
  ],
  [
   "ExerciseHistoryTest",
   22,
   "latest completed session is selected independently of list order",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   30,
   "each set and side uses its own recorded weight and repetitions",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   47,
   "history highlights the corresponding set even when every repetition count matches",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   69,
   "missing result in latest session never borrows an older result",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   77,
   "last performed exercise skips sessions without any recorded series",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   85,
   "skipped result is retained instead of being replaced by an older recorded result",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   93,
   "variants and exercise modes have independent histories",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   101,
   "same exercise in another plan shares history but repeated entries prefer their own entry",
   "jvm"
  ],
  [
   "ExerciseHistoryTest",
   111,
   "timed and unweighted exercises keep actual result types",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   14,
   "reminderOnlySoundsWhileAnExpiredWorkSetWaitsForConfirmation",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   27,
   "timedExerciseSignalsOnceAtExpiry",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   37,
   "editingUpcomingSetRestsPreservesCurrentBetweenExerciseCountdown",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   49,
   "enablingPreviouslyZeroSetRestsAddsOnlyFutureBreaks",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   62,
   "warmup starts immediately and records the adjusted time across a pause",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   78,
   "timed steps wait for an explicit start per side and after recovery",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   104,
   "three sets at target increase by 1_25kg only once",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   112,
   "higher rep counts satisfy target but smaller final set does not",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   117,
   "fractional increment is exact",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   126,
   "one missing result blocks progression without becoming zero",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   133,
   "unilateral goals require both sides",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   140,
   "rest comes after both sides",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   144,
   "superset runs triceps biceps rest in each round",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   151,
   "confirmed timer waits without silently saving reps",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   159,
   "automatic reps timeout advances with missing result",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   167,
   "automatic time stage records elapsed interval then rest starts",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   174,
   "waiting confirmation excludes delay from performed time",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   180,
   "warmup automatically saves its duration and advances even in a restored session",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   196,
   "early save cancels timer and persists actual result",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   203,
   "rest advances automatically and can require confirmation",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   213,
   "pause freezes countdown and resume uses remaining time",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   222,
   "extending an expired rest resumes timer",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   230,
   "quick rest adjustments use five seconds and only change current rest",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   245,
   "shortening expires automatic rest but confirmed rest waits",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   258,
   "permanent rest length keeps elapsed time results ids and earlier rests",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   276,
   "rest resizing respects pause and resumes expired confirmed rests",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   293,
   "setting rest during work changes only current exercise",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   311,
   "set rests and exercise rests have independent durations",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   321,
   "editing set rests leaves exercise gap and other exercises unchanged",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   333,
   "editing exercise gap keeps set rests and following exercise unchanged",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   347,
   "zero disables only selected rest type and keeps recorded results",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   367,
   "supersets keep no gap between partners and independent gap after final round",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   376,
   "legacy exercises keep old rest duration when new field is missing",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   383,
   "skip preserves previous results and bypasses later rounds",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   393,
   "skipped partner does not remove remaining partner rounds",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   403,
   "return from rest restarts series and replaces its result",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   424,
   "back follows both sides and can return all the way to first series",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   441,
   "undo skip returns to the skipped series and restores remaining rounds",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   453,
   "return within superset preserves an earlier skipped partner",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   470,
   "return clears waiting and time increase and survives serialization",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   483,
   "old sessions without navigation history can go back and finished sessions stay finished",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   491,
   "one step back restores rest with full timer and preserves completed work",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   512,
   "repeating a rest does not duplicate navigation history",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   531,
   "one step back follows both sides and rests in reverse order",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   544,
   "one step back undoes skipping without visiting bypassed rests or rounds",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   557,
   "one step back to superset rest keeps an earlier skipped partner",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   575,
   "step navigation survives serialization and migrates legacy sessions",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   591,
   "legacy skip keeps rests before the skipped series but excludes bypassed rounds",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   608,
   "step navigation clears pause or waiting and finished workouts stay finished",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   626,
   "finishing an incomplete training does not block another completed exercise",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   634,
   "different weights across sets block progression",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   641,
   "correction of latest session updates suggestion but older correction does not",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   649,
   "manual duration increase is once per session and reversible",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   658,
   "same boot preserves deadline while reboot pauses without recording",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   667,
   "plan snapshot is independent of later edits",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   676,
   "tiles stop at the target and show at most twelve values",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   681,
   "source imports four plans with paired supersets and correct rests",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   695,
   "editing plan duration overrides historic time suggestion",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   703,
   "an unset exercise load starts at zero and leaves bodyweight exercises unloaded",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   713,
   "prepared weight is used without starting any workout",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   720,
   "manual preparation overrides historic weight and progression",
   "jvm"
  ],
  [
   "WorkoutEngineTest",
   729,
   "later workout restores progression after manually prepared weight",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   10,
   "estimate includes work and rests but no rest after final set",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   18,
   "warmup and both sides use their actual timers",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   27,
   "superset rests follow the last exercise in each round",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   36,
   "individual set and exercise rests contribute separately to estimate",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   44,
   "zero set rest keeps independent rest before next exercise",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   51,
   "rep timers and checklist points have separate duration rules",
   "jvm"
  ],
  [
   "WorkoutPreparationTest",
   62,
   "empty plan has no duration",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   11,
   "signals first stage manual rest automatic work and return once",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   25,
   "signals both sides omission and skipping without a timer",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   34,
   "confirmed expiry and following stage each signal once",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   43,
   "pause resume corrections and extending rest do not repeat cues",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   58,
   "narrator announces exercise set and side only on work entry",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   71,
   "narrator does not repeat after edits pause resume or confirmation expiry",
   "jvm"
  ],
  [
   "WorkoutSignalsTest",
   88,
   "last automatic interval and completion signal once",
   "jvm"
  ]
 ],
 "cats": [
  "Plany",
  "Edytor",
  "Przygotowanie",
  "Trening",
  "Przerwy i czas",
  "Historia i progresja",
  "Android i sygnały",
  "Zapis i odzyskiwanie"
 ],
 "paths": {
  "README.md": "README.md",
  "build.gradle.kts": "app/build.gradle.kts",
  "JournalScreenshotTest.kt": "app/src/androidTest/java/com/example/gymtracker/JournalScreenshotTest.kt",
  "RepositoryTest.kt": "app/src/androidTest/java/com/example/gymtracker/RepositoryTest.kt",
  "RestPreferencesTest.kt": "app/src/androidTest/java/com/example/gymtracker/RestPreferencesTest.kt",
  "StarterRestUpgradeTest.kt": "app/src/androidTest/java/com/example/gymtracker/StarterRestUpgradeTest.kt",
  "WorkoutLayoutTest.kt": "app/src/androidTest/java/com/example/gymtracker/WorkoutLayoutTest.kt",
  "WorkoutPreparationUiTest.kt": "app/src/androidTest/java/com/example/gymtracker/WorkoutPreparationUiTest.kt",
  "WorkoutSpeakerDeviceTest.kt": "app/src/androidTest/java/com/example/gymtracker/WorkoutSpeakerDeviceTest.kt",
  "WorkoutUiTest.kt": "app/src/androidTest/java/com/example/gymtracker/WorkoutUiTest.kt",
  "AndroidManifest.xml": "app/src/main/AndroidManifest.xml",
  "starter-plans.json": "app/src/main/assets/starter-plans.json",
  "GymApplication.kt": "app/src/main/java/com/example/gymtracker/GymApplication.kt",
  "MainActivity.kt": "app/src/main/java/com/example/gymtracker/MainActivity.kt",
  "WorkoutService.kt": "app/src/main/java/com/example/gymtracker/WorkoutService.kt",
  "WorkoutSpeaker.kt": "app/src/main/java/com/example/gymtracker/WorkoutSpeaker.kt",
  "Preferences.kt": "app/src/main/java/com/example/gymtracker/data/Preferences.kt",
  "WorkoutRepository.kt": "app/src/main/java/com/example/gymtracker/data/WorkoutRepository.kt",
  "ExerciseHistory.kt": "app/src/main/java/com/example/gymtracker/domain/ExerciseHistory.kt",
  "Models.kt": "app/src/main/java/com/example/gymtracker/domain/Models.kt",
  "WorkoutEngine.kt": "app/src/main/java/com/example/gymtracker/domain/WorkoutEngine.kt",
  "WorkoutPreparation.kt": "app/src/main/java/com/example/gymtracker/domain/WorkoutPreparation.kt",
  "WorkoutSignals.kt": "app/src/main/java/com/example/gymtracker/domain/WorkoutSignals.kt",
  "EditorScreen.kt": "app/src/main/java/com/example/gymtracker/ui/EditorScreen.kt",
  "ExerciseHistorySummary.kt": "app/src/main/java/com/example/gymtracker/ui/ExerciseHistorySummary.kt",
  "HistoryScreens.kt": "app/src/main/java/com/example/gymtracker/ui/HistoryScreens.kt",
  "LoadEditor.kt": "app/src/main/java/com/example/gymtracker/ui/LoadEditor.kt",
  "NarratorControls.kt": "app/src/main/java/com/example/gymtracker/ui/NarratorControls.kt",
  "PlanScreens.kt": "app/src/main/java/com/example/gymtracker/ui/PlanScreens.kt",
  "PreparationControls.kt": "app/src/main/java/com/example/gymtracker/ui/PreparationControls.kt",
  "Theme.kt": "app/src/main/java/com/example/gymtracker/ui/Theme.kt",
  "WorkoutJournal.kt": "app/src/main/java/com/example/gymtracker/ui/WorkoutJournal.kt",
  "WorkoutScreen.kt": "app/src/main/java/com/example/gymtracker/ui/WorkoutScreen.kt",
  "ExerciseHistoryTest.kt": "app/src/test/java/com/example/gymtracker/ExerciseHistoryTest.kt",
  "WorkoutEngineTest.kt": "app/src/test/java/com/example/gymtracker/WorkoutEngineTest.kt",
  "WorkoutPreparationTest.kt": "app/src/test/java/com/example/gymtracker/WorkoutPreparationTest.kt",
  "WorkoutSignalsTest.kt": "app/src/test/java/com/example/gymtracker/WorkoutSignalsTest.kt",
  "plan-treningowy.md": "docs/plan-treningowy.md"
 },
 "hash": "e88e52673b0af1713087891f982750e18e35e1d08aa6a59e3c5f6406bb44771a",
 "source": {
  "F41": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 39,
   "lines": [
    "    var finish by rememberSaveable(active?.id) { mutableStateOf(false) }",
    "    val day = Calendar.getInstance().apply { timeInMillis = today }.get(Calendar.DAY_OF_WEEK)",
    "    val recommended = data.plans.getOrNull(when (day) { Calendar.TUESDAY -> 1; Calendar.FRIDAY -> 2; Calendar.SATURDAY -> 3; else -> 0 }) ?: data.plans.firstOrNull()",
    "    val featured = active?.plan ?: recommended",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {",
    "        PageHeader(\"Plany\") { TextButton(onNew) { Icon(Icons.Rounded.Add, null, Modifier.size(18.dp)); Text(\" Nowy\") } }",
    "        val ordered = listOfNotNull(featured) + data.plans.filterNot { it.id == featured?.id }",
    "        ordered.forEach { plan -> key(plan.id) {"
   ]
  },
  "R20": {
   "name": "WorkoutRepository.kt",
   "fn": "plans",
   "from": 18,
   "lines": [
    "",
    "@Dao interface WorkoutDao {",
    "    @Query(\"SELECT * FROM plans ORDER BY updatedAt, id\") fun plans(): Flow<List<PlanRow>>",
    "    @Query(\"SELECT * FROM plans WHERE id = :id\") suspend fun plan(id: String): PlanRow?",
    "    @Query(\"SELECT * FROM sessions ORDER BY startedAt DESC\") fun sessions(): Flow<List<SessionRow>>",
    "    @Query(\"DELETE FROM sessions WHERE id = :id\") suspend fun deleteSession(id: String)",
    "    @Query(\"SELECT * FROM sessions WHERE id = :id\") suspend fun session(id: String): SessionRow?",
    "    @Query(\"SELECT * FROM sessions WHERE finishedAt IS NULL ORDER BY startedAt DESC LIMIT 1\") suspend fun active(): SessionRow?"
   ]
  },
  "F45": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 43,
   "lines": [
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {",
    "        PageHeader(\"Plany\") { TextButton(onNew) { Icon(Icons.Rounded.Add, null, Modifier.size(18.dp)); Text(\" Nowy\") } }",
    "        val ordered = listOfNotNull(featured) + data.plans.filterNot { it.id == featured?.id }",
    "        ordered.forEach { plan -> key(plan.id) {",
    "            val isFeatured = plan.id == featured?.id",
    "            val running = plan.id == active?.plan?.id",
    "            var expanded by rememberSaveable(isFeatured) { mutableStateOf(isFeatured) }",
    "            val toggle = if (expanded) \"Zwiń\" else \"Rozwiń\""
   ]
  },
  "F95": {
   "name": "PlanScreens.kt",
   "fn": "PlanExerciseTable",
   "from": 93,
   "lines": [
    "}",
    "",
    "@Composable private fun PlanExerciseTable(plan: WorkoutPlan, prepared: WorkoutPlan, data: AppData) {",
    "    HorizontalDivider(color = CardColor)",
    "    Row(Modifier.padding(horizontal = 16.dp, vertical = 5.dp)) {",
    "        ColumnLabel(\"ĆWICZENIE\", Modifier.weight(1f))",
    "        ColumnLabel(\"SERIE\", Modifier.width(50.dp), TextAlign.End)",
    "        ColumnLabel(\"KG\", Modifier.width(66.dp), TextAlign.End)"
   ]
  },
  "F119": {
   "name": "PlanScreens.kt",
   "fn": "PlanScreen",
   "from": 117,
   "lines": [
    "",
    "@OptIn(ExperimentalLayoutApi::class)",
    "@Composable fun PlanScreen(plan: WorkoutPlan, history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, busy: Boolean, active: Boolean, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit, onSetup: () -> Unit, onEdit: () -> Unit, onCopy: () -> Unit, onDelete: () -> Unit, onLoadChange: (Exercise) -> Unit) {",
    "    var delete by remember { mutableStateOf(false) }",
    "    val prepared = remember(plan, history, preparedWeights) { WorkoutPreparation.prepare(plan, history, preparedWeights) }",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {",
    "        Spacer(Modifier.height(6.dp))",
    "        PageHeader(plan.name, plan.subtitle, onBack) { IconButton(onEdit) { Icon(Icons.Rounded.Edit, \"Edytuj plan\") } }"
   ]
  },
  "F138": {
   "name": "PlanScreens.kt",
   "fn": "PlanScreen",
   "from": 136,
   "lines": [
    "                    Text(\"%02d\".format(index + 1), color = Muted, fontSize = 14.sp, modifier = Modifier.padding(top = 3.dp))",
    "                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(6.dp)) {",
    "                        Text(exercise.name, style = MaterialTheme.typography.titleMedium)",
    "                        Text(exerciseSummary(exercise), color = Accent, fontFamily = FontFamily.Monospace)",
    "                        Text(\"Między seriami: ${exercise.restSeconds} s · Po ćwiczeniu: ${exercise.restAfter()} s\", color = Muted, fontSize = 13.sp, fontFamily = FontFamily.Monospace)",
    "                        plan.linkedExercises(exercise).takeIf { it.isNotEmpty() }?.let { group ->",
    "                            Text(\"Seria łączona: \" + group.joinToString(\" + \") { it.name }, color = Warning)",
    "                        }"
   ]
  },
  "Y69": {
   "name": "ExerciseHistorySummary.kt",
   "fn": "PreviousWorkoutSummary",
   "from": 67,
   "lines": [
    "}",
    "",
    "@Composable fun PreviousWorkoutSummary(exercise: Exercise, history: List<WorkoutSession>, modifier: Modifier = Modifier) {",
    "    val previous = remember(exercise.entryId, exercise.exerciseId, exercise.mode, history) { ExerciseHistory.latest(exercise, history) }",
    "    PreviousWorkoutSummary(previous, modifier)",
    "}",
    "",
    "internal fun previousWorkoutDateText(previous: PreviousExercise?): String ="
   ]
  },
  "F75": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 73,
   "lines": [
    "                    if (data.plans.any { it.id == plan.id }) TextButton({ onPlan(plan) },",
    "                        Modifier.testTag(\"plan-details-${plan.id}\")) { Text(\"Szczegóły\") }",
    "                    if (active == null || running) Button({ if (running) onResume() else onStart(prepared) },",
    "                        enabled = !busy && prepared.exercises.isNotEmpty(),",
    "                        shape = RoundedCornerShape(14.dp), contentPadding = PaddingValues(horizontal = 12.dp)) {",
    "                        Icon(Icons.Rounded.PlayArrow, null, Modifier.size(18.dp))",
    "                        Text(if (running) \"Wróć do treningu\" else \"Start\")",
    "                    }"
   ]
  },
  "F127": {
   "name": "PlanScreens.kt",
   "fn": "PlanScreen",
   "from": 125,
   "lines": [
    "        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) { Tag(\"${plan.exercises.size} pozycji\"); Tag(\"${plan.exercises.sumOf { it.sets }} serii\", Info) }",
    "        if (plan.note.isNotBlank()) Text(plan.note, color = Muted)",
    "        PrimaryButton(if (active) \"Wróć do treningu\" else \"Rozpocznij trening\",",
    "            enabled = !busy && (active || prepared.exercises.isNotEmpty())) { onStart(prepared) }",
    "        if (!active && prepared.exercises.isNotEmpty()) {",
    "            TextButton(onClick = onSetup, enabled = !busy) { Text(\"Dostosuj trening\") }",
    "        }",
    "        plan.exercises.forEachIndexed { index, exercise ->"
   ]
  },
  "A67": {
   "name": "MainActivity.kt",
   "fn": "openWorkout",
   "from": 65,
   "lines": [
    "            }",
    "        }",
    "        fun openWorkout(prepared: WorkoutPlan) {",
    "            planId = prepared.id",
    "            if (data.active != null) page = \"workout\" else startWorkout(prepared)",
    "        }",
    "        fun back() { page = when (page) { \"setup\", \"editor\" -> if (planId == null) \"plans\" else \"plan\"; \"detail\" -> \"history\"; else -> \"plans\" } }",
    "        BackHandler(page !in listOf(\"plans\", \"workout\")) { back() }"
   ]
  },
  "D16": {
   "name": "WorkoutPreparation.kt",
   "fn": "prepare",
   "from": 14,
   "lines": [
    "    const val CHECKLIST_ESTIMATE_SECONDS = 60",
    "",
    "    fun prepare(plan: WorkoutPlan, history: List<WorkoutSession>, weights: Map<String, PreparedWeight>): WorkoutPlan =",
    "        plan.copy(exercises = plan.exercises.map { exercise ->",
    "            val suggestion = Progression.suggest(exercise, history, weights[exercise.exerciseId])",
    "            exercise.copy(weightGrams = suggestion.weightGrams, seconds = suggestion.seconds)",
    "        })",
    ""
   ]
  },
  "F42": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 40,
   "lines": [
    "    val day = Calendar.getInstance().apply { timeInMillis = today }.get(Calendar.DAY_OF_WEEK)",
    "    val recommended = data.plans.getOrNull(when (day) { Calendar.TUESDAY -> 1; Calendar.FRIDAY -> 2; Calendar.SATURDAY -> 3; else -> 0 }) ?: data.plans.firstOrNull()",
    "    val featured = active?.plan ?: recommended",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {",
    "        PageHeader(\"Plany\") { TextButton(onNew) { Icon(Icons.Rounded.Add, null, Modifier.size(18.dp)); Text(\" Nowy\") } }",
    "        val ordered = listOfNotNull(featured) + data.plans.filterNot { it.id == featured?.id }",
    "        ordered.forEach { plan -> key(plan.id) {",
    "            val isFeatured = plan.id == featured?.id"
   ]
  },
  "I225": {
   "name": "HistoryScreens.kt",
   "fn": "EmptyWorkout",
   "from": 223,
   "lines": [
    "}",
    "",
    "@Composable fun EmptyWorkout(onPlans: () -> Unit) {",
    "    Column(Modifier.fillMaxSize(), verticalArrangement = Arrangement.Center) {",
    "        Icon(Icons.Rounded.Timer, null, tint = Accent, modifier = Modifier.size(52.dp))",
    "        Spacer(Modifier.height(22.dp)); Text(\"Brak aktywnego treningu\", style = MaterialTheme.typography.headlineMedium)",
    "        Spacer(Modifier.height(16.dp))",
    "        PrimaryButton(\"Wybierz plan\", onClick = onPlans)"
   ]
  },
  "R225": {
   "name": "WorkoutRepository.kt",
   "fn": "start",
   "from": 223,
   "lines": [
    "    }",
    "",
    "    override suspend fun start(plan: WorkoutPlan): WorkoutSession = mutex.withLock {",
    "        ready.await()",
    "        database.withTransaction {",
    "            check(dao.active() == null) { \"Najpierw zakończ lub wznów aktywny trening.\" }",
    "            val session = WorkoutEngine.start(plan, System.currentTimeMillis(), SystemClock.elapsedRealtime(), boot)",
    "            put(session)"
   ]
  },
  "F82": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 80,
   "lines": [
    "                    }",
    "                }",
    "                if (running) TextButton({ finish = true }, Modifier.testTag(\"finish-active-workout\"), enabled = !busy) { Text(\"Zakończ trening\") }",
    "                PlanExerciseTable(plan, prepared, data)",
    "            }",
    "        } }",
    "        HorizontalDivider(color = CardColor)",
    "        if (data.plans.isEmpty()) Text(\"Brak planów\", Modifier.padding(16.dp), color = Muted)"
   ]
  },
  "A105": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 103,
   "lines": [
    "                    } else when (page) {",
    "                        \"plans\" -> PlansScreen(data, busy, onPlan = { planId = it.id; page = \"plan\" }, onStart = ::openWorkout, onResume = { page = \"workout\" },",
    "                            onFinish = { id -> run { app.repository.change(id, null) { WorkoutEngine.finish(it, System.currentTimeMillis()) } } },",
    "                            onNew = { planId = null; editingPlan = WorkoutPlan(); page = \"editor\" })",
    "                        \"plan\" -> if (plan != null) PlanScreen(plan, data.history, data.preparedWeights, busy = busy, active = data.active != null, onBack = { page = \"plans\" },",
    "                            onStart = ::openWorkout, onSetup = { page = \"setup\" },",
    "                            onEdit = { editingPlan = plan; page = \"editor\" },",
    "                            onLoadChange = { exercise -> run { app.repository.setExerciseLoads(plan.id, exercise) } },"
   ]
  },
  "E273": {
   "name": "WorkoutEngine.kt",
   "fn": "finish",
   "from": 271,
   "lines": [
    "    }",
    "",
    "    fun finish(s: WorkoutSession, wall: Long): WorkoutSession {",
    "        if (!s.active) return s",
    "        val missing = s.steps.filter { it.kind == StepKind.WORK && it.id !in s.results }.associate {",
    "            it.id to SetResult(it.id, ResultStatus.MISSING, weightGrams = s.exercise(it)?.weightGrams, savedAt = wall)",
    "        }",
    "        return s.copy(results = s.results + missing, finishedAt = wall, deadlineMs = null, paused = false, awaitingStart = false, revision = s.revision + 1)"
   ]
  },
  "A111": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 109,
   "lines": [
    "                            onEdit = { editingPlan = plan; page = \"editor\" },",
    "                            onLoadChange = { exercise -> run { app.repository.setExerciseLoads(plan.id, exercise) } },",
    "                            onCopy = { run { val copied = plan.copy(id = newId(), name = plan.name + \" · kopia\", exercises = plan.exercises.map { it.copy(entryId = newId()) }); app.repository.savePlan(copied); planId = copied.id } },",
    "                            onDelete = { run { app.repository.deletePlan(plan.id); page = \"plans\" } }) else Text(\"Nie znaleziono planu\")",
    "                        \"setup\" -> if (plan != null) SetupScreen(plan, data.history, data.preparedWeights, busy,",
    "                            onLoadChange = { exercise -> run { app.repository.setExerciseLoads(plan.id, exercise) } },",
    "                            onRestChange = { entryId, seconds, afterSeconds -> run { app.repository.setExerciseRests(plan.id, entryId, seconds, afterSeconds) } },",
    "                            onWeightChange = { exerciseId, grams -> app.repository.rememberWeight(exerciseId, grams) }, onBack = ::back, onStart = ::startWorkout)"
   ]
  },
  "H10": {
   "name": "ExerciseHistory.kt",
   "fn": "latest",
   "from": 8,
   "lines": [
    "",
    "object ExerciseHistory {",
    "    fun latest(exercise: Exercise, history: List<WorkoutSession>, requireRecordedResult: Boolean = false): PreviousExercise? = history.asSequence()",
    "        .filter { !it.active }",
    "        .sortedByDescending { it.startedAt }",
    "        .mapNotNull { session ->",
    "            val matching = session.plan.exercises.filter {",
    "                it.exerciseId == exercise.exerciseId && it.mode == exercise.mode && hasWork(session, it, requireRecordedResult)"
   ]
  },
  "F157": {
   "name": "PlanScreens.kt",
   "fn": "PlanScreen",
   "from": 155,
   "lines": [
    "        Spacer(Modifier.height(16.dp))",
    "    }",
    "    if (delete) AlertDialog(onDismissRequest = { delete = false }, title = { Text(\"Usunąć plan?\") }, text = { Text(\"Zapisane treningi i wyniki pozostaną w historii.\") }, confirmButton = { TextButton({ delete = false; onDelete() }) { Text(\"Usuń plan\") } }, dismissButton = { TextButton({ delete = false }) { Text(\"Anuluj\") } })",
    "}",
    "",
    "@Composable fun SetupScreen(plan: WorkoutPlan, history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, busy: Boolean,",
    "    onRestChange: (String, Int, Int) -> Unit, onWeightChange: (String, Int) -> Unit, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit,",
    "    onLoadChange: (Exercise) -> Unit = {}) {"
   ]
  },
  "R161": {
   "name": "WorkoutRepository.kt",
   "fn": "deletePlan",
   "from": 159,
   "lines": [
    "        dao.putPlan(PlanRow(updated.id, json.encodeToString(updated), updated.updatedAt))",
    "    }",
    "    override suspend fun deletePlan(id: String) { ready.await(); dao.deletePlan(id) }",
    "",
    "    suspend fun setExerciseLoads(planId: String, edited: Exercise) {",
    "        ready.await()",
    "        weightWrites.withLock {",
    "            database.withTransaction {"
   ]
  },
  "C31": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 29,
   "lines": [
    "    var editing by remember { mutableStateOf<Exercise?>(null) }",
    "    var discard by remember { mutableStateOf(false) }",
    "    fun back() { if (draft != plan) discard = true else onBack() }",
    "    BackHandler { back() }",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).imePadding(), verticalArrangement = Arrangement.spacedBy(18.dp)) {",
    "        Spacer(Modifier.height(6.dp)); PageHeader(\"Edytuj plan\", onBack = ::back)",
    "        OutlinedTextField(draft.name, { draft = draft.copy(name = it) }, Modifier.fillMaxWidth(), label = { Text(\"Nazwa planu\") }, singleLine = true, isError = draft.name.isBlank())",
    "        OutlinedTextField(draft.subtitle, { draft = draft.copy(subtitle = it) }, Modifier.fillMaxWidth(), label = { Text(\"Opis lub dzień tygodnia\") }, singleLine = true)"
   ]
  },
  "C52": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 50,
   "lines": [
    "        }",
    "        OutlinedButton({ editing = Exercise() }, Modifier.fillMaxWidth().heightIn(min = 52.dp)) { Icon(Icons.Rounded.Add, null); Text(\" Dodaj ćwiczenie\") }",
    "        PrimaryButton(if (busy) \"Zapisuję…\" else \"Zapisz plan\", enabled = !busy && draft.name.isNotBlank() && draft.exercises.isNotEmpty(), icon = Icons.Rounded.Check) { onSave(draft) }",
    "        Spacer(Modifier.height(20.dp))",
    "    }",
    "    editing?.let { e ->",
    "        val index = draft.exercises.indexOfFirst { it.entryId == e.entryId }.let { if (it < 0) draft.exercises.size else it }",
    "        val previous = draft.exercises.getOrNull(index - 1)"
   ]
  },
  "C73": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 71,
   "lines": [
    "        }",
    "    }",
    "    if (discard) AlertDialog(onDismissRequest = { discard = false }, title = { Text(\"Odrzucić zmiany?\") }, text = { Text(\"Plan nie został jeszcze zapisany.\") }, confirmButton = { TextButton(onBack) { Text(\"Odrzuć\") } }, dismissButton = { TextButton({ discard = false }) { Text(\"Edytuję dalej\") } })",
    "}",
    "",
    "@OptIn(ExperimentalLayoutApi::class)",
    "@Composable private fun ExerciseEditor(initial: Exercise, previous: Exercise?, onDismiss: () -> Unit, onSave: (Exercise, Boolean) -> Unit) {",
    "    var e by rememberSaveable(initial.entryId, stateSaver = ExerciseSaver) { mutableStateOf(initial) }"
   ]
  },
  "R153": {
   "name": "WorkoutRepository.kt",
   "fn": "savePlan",
   "from": 151,
   "lines": [
    "    }",
    "",
    "    override suspend fun savePlan(plan: WorkoutPlan) {",
    "        require(plan.name.isNotBlank())",
    "        require(plan.exercises.all { it.name.isNotBlank() && it.sets in 1..20 && it.seconds in 1..86400 &&",
    "            it.restSeconds in 0..3600 && it.restAfter() in 0..3600 && it.targets.all { value -> value in 0..999 } && it.incrementGrams in 1..100000 })",
    "        ready.await()",
    "        val updated = plan.copy(updatedAt = System.currentTimeMillis())"
   ]
  },
  "C41": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 39,
   "lines": [
    "        draft.exercises.forEachIndexed { index, e ->",
    "            Panel(Modifier.fillMaxWidth()) {",
    "                Row(verticalAlignment = Alignment.CenterVertically) { Text(\"${index + 1}. ${e.name}\", Modifier.weight(1f), style = MaterialTheme.typography.titleMedium); IconButton({ editing = e }) { Icon(Icons.Rounded.Edit, \"Edytuj ${e.name}\") } }",
    "                Text(exerciseSummary(e), color = Accent, fontFamily = FontFamily.Monospace)",
    "                if (e.group != null) Tag(\"Seria łączona\", Warning)",
    "                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index - 1, moved); draft = draft.copy(exercises = list) }, enabled = index > 0) { Icon(Icons.Rounded.ArrowUpward, \"Przenieś wyżej\") }",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index + 1, moved); draft = draft.copy(exercises = list) }, enabled = index < draft.exercises.lastIndex) { Icon(Icons.Rounded.ArrowDownward, \"Przenieś niżej\") }"
   ]
  },
  "C45": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 43,
   "lines": [
    "                if (e.group != null) Tag(\"Seria łączona\", Warning)",
    "                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index - 1, moved); draft = draft.copy(exercises = list) }, enabled = index > 0) { Icon(Icons.Rounded.ArrowUpward, \"Przenieś wyżej\") }",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index + 1, moved); draft = draft.copy(exercises = list) }, enabled = index < draft.exercises.lastIndex) { Icon(Icons.Rounded.ArrowDownward, \"Przenieś niżej\") }",
    "                    Spacer(Modifier.weight(1f)); TextButton({ draft = draft.copy(exercises = draft.exercises.filterNot { it.entryId == e.entryId }) }) { Text(\"Usuń\", color = MaterialTheme.colorScheme.error) }",
    "                }",
    "            }",
    "        }"
   ]
  },
  "C47": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 45,
   "lines": [
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index - 1, moved); draft = draft.copy(exercises = list) }, enabled = index > 0) { Icon(Icons.Rounded.ArrowUpward, \"Przenieś wyżej\") }",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index + 1, moved); draft = draft.copy(exercises = list) }, enabled = index < draft.exercises.lastIndex) { Icon(Icons.Rounded.ArrowDownward, \"Przenieś niżej\") }",
    "                    Spacer(Modifier.weight(1f)); TextButton({ draft = draft.copy(exercises = draft.exercises.filterNot { it.entryId == e.entryId }) }) { Text(\"Usuń\", color = MaterialTheme.colorScheme.error) }",
    "                }",
    "            }",
    "        }",
    "        OutlinedButton({ editing = Exercise() }, Modifier.fillMaxWidth().heightIn(min = 52.dp)) { Icon(Icons.Rounded.Add, null); Text(\" Dodaj ćwiczenie\") }",
    "        PrimaryButton(if (busy) \"Zapisuję…\" else \"Zapisz plan\", enabled = !busy && draft.name.isNotBlank() && draft.exercises.isNotEmpty(), icon = Icons.Rounded.Check) { onSave(draft) }"
   ]
  },
  "C103": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 101,
   "lines": [
    "                OutlinedTextField(e.name, { e = e.copy(name = it) }, Modifier.fillMaxWidth(), label = { Text(\"Nazwa ćwiczenia\") }, isError = e.name.isBlank())",
    "                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {",
    "                    ExerciseMode.entries.forEach { mode -> FilterChip(e.mode == mode, { e = e.copy(mode = mode, weighted = if (mode == ExerciseMode.NOTE) false else e.weighted) }, label = { Text(when (mode) { ExerciseMode.REPS -> \"Powtórzenia\"; ExerciseMode.TIME -> \"Na czas\"; ExerciseMode.NOTE -> \"Odhaczane\" }) }) }",
    "                }",
    "                NumericField(\"Liczba serii (1–20)\", sets, { sets = it })",
    "                if (e.mode == ExerciseMode.REPS) {",
    "                    OutlinedTextField(targets, { targets = it }, Modifier.fillMaxWidth(), textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), label = { Text(\"Cel każdej serii\") }, supportingText = { Text(\"Np. 8, 8, 8 lub jedna liczba dla wszystkich serii.\") }, isError = !targetsValid, singleLine = true)",
    "                    NumericField(\"Limit czasu serii (s), 0 = bez limitu\", limit, { limit = it })"
   ]
  },
  "M9": {
   "name": "Models.kt",
   "fn": "ExerciseMode",
   "from": 7,
   "lines": [
    "fun newId(): String = UUID.randomUUID().toString()",
    "",
    "@Serializable enum class ExerciseMode { REPS, TIME, NOTE }",
    "@Serializable enum class Transition { CONFIRM, AUTO }",
    "@Serializable enum class StepKind { WORK, REST }",
    "@Serializable enum class Side { BOTH, LEFT, RIGHT }",
    "@Serializable enum class ResultStatus { RECORDED, MISSING, SKIPPED }",
    ""
   ]
  },
  "E80": {
   "name": "WorkoutEngine.kt",
   "fn": "complete",
   "from": 78,
   "lines": [
    "    }",
    "",
    "    fun complete(s: WorkoutSession, wall: Long, mono: Long, reps: Int? = null, seconds: Int? = null, omit: Boolean = false): WorkoutSession {",
    "        if (!s.active || s.paused || (s.awaitingStart && !omit)) return s",
    "        val step = s.current ?: return s",
    "        if (step.kind == StepKind.REST) return enter(s, s.index + 1, wall, mono)",
    "        val exercise = s.exercise() ?: return s",
    "        require(reps == null || reps in 0..999)"
   ]
  },
  "C92": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 90,
   "lines": [
    "    val parsedTargets = targets.split(',').map { it.trim().toIntOrNull() }",
    "    val targetsValid = e.mode != ExerciseMode.REPS || parsedTargets.all { it != null && it in 1..999 } && (parsedTargets.size == 1 || parsedTargets.size == count)",
    "    val valid = e.name.isNotBlank() && count != null && count in 1..20 && targetsValid &&",
    "        seconds.toIntOrNull()?.let { it in 1..86400 } == true && rest.toIntOrNull()?.let { it in 0..3600 } == true &&",
    "        restAfter.toIntOrNull()?.let { it in 0..3600 } == true &&",
    "        limit.toIntOrNull()?.let { it in 0..86400 } == true && parseKilograms(increment)?.let { it in 1..100000 } == true &&",
    "        timeIncrement.toIntOrNull()?.let { it in 1..3600 } == true && (!e.weighted || weight.isBlank() || parseKilograms(weight) != null)",
    "    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {"
   ]
  },
  "C107": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 105,
   "lines": [
    "                NumericField(\"Liczba serii (1–20)\", sets, { sets = it })",
    "                if (e.mode == ExerciseMode.REPS) {",
    "                    OutlinedTextField(targets, { targets = it }, Modifier.fillMaxWidth(), textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), label = { Text(\"Cel każdej serii\") }, supportingText = { Text(\"Np. 8, 8, 8 lub jedna liczba dla wszystkich serii.\") }, isError = !targetsValid, singleLine = true)",
    "                    NumericField(\"Limit czasu serii (s), 0 = bez limitu\", limit, { limit = it })",
    "                }",
    "                if (e.mode == ExerciseMode.TIME) {",
    "                    NumericField(\"Czas każdej serii (sekundy)\", seconds, { seconds = it })",
    "                    NumericField(\"Krok zwiększenia czasu (sekundy)\", timeIncrement, { timeIncrement = it })"
   ]
  },
  "C143": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 141,
   "lines": [
    "                PrimaryButton(\"Gotowe\", enabled = valid, icon = Icons.Rounded.Check) {",
    "                    val n = count!!",
    "                    val goals = if (e.mode == ExerciseMode.REPS) if (parsedTargets.size == 1) List(n) { parsedTargets[0]!! } else parsedTargets.filterNotNull() else List(n) { 0 }",
    "                    onSave(e.copy(sets = n, targets = goals, seconds = seconds.toInt(), restSeconds = rest.toInt(), restAfterSeconds = restAfter.toInt(), repLimitSeconds = limit.toInt(),",
    "                        secondsEditedAt = if (seconds.toInt() != initial.seconds) System.currentTimeMillis() else initial.secondsEditedAt,",
    "                        weightGrams = if (e.weighted) parseKilograms(weight) ?: 0 else null, incrementGrams = parseKilograms(increment)!!, incrementSeconds = timeIncrement.toInt()), linked)",
    "                }",
    "                Spacer(Modifier.height(24.dp))"
   ]
  },
  "U152": {
   "name": "Theme.kt",
   "fn": "repetitionGoals",
   "from": 150,
   "lines": [
    "}",
    "",
    "internal fun repetitionGoals(e: Exercise, separator: String): String {",
    "    val goals = List(e.sets) { e.target(it) }",
    "    return if (goals.all { it == e.target(0) }) e.target(0).toString() else goals.joinToString(separator)",
    "}",
    "",
    "internal fun scheme(e: Exercise): String = when (e.mode) {"
   ]
  },
  "C108": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 106,
   "lines": [
    "                if (e.mode == ExerciseMode.REPS) {",
    "                    OutlinedTextField(targets, { targets = it }, Modifier.fillMaxWidth(), textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), label = { Text(\"Cel każdej serii\") }, supportingText = { Text(\"Np. 8, 8, 8 lub jedna liczba dla wszystkich serii.\") }, isError = !targetsValid, singleLine = true)",
    "                    NumericField(\"Limit czasu serii (s), 0 = bez limitu\", limit, { limit = it })",
    "                }",
    "                if (e.mode == ExerciseMode.TIME) {",
    "                    NumericField(\"Czas każdej serii (sekundy)\", seconds, { seconds = it })",
    "                    NumericField(\"Krok zwiększenia czasu (sekundy)\", timeIncrement, { timeIncrement = it })",
    "                }"
   ]
  },
  "E71": {
   "name": "WorkoutEngine.kt",
   "fn": "tick",
   "from": 69,
   "lines": [
    "    }",
    "",
    "    fun tick(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {",
    "        if (!s.active || s.paused || s.waiting || s.deadlineMs == null || mono < s.deadlineMs) return s",
    "        val step = s.current ?: return s",
    "        return if (step.transition == Transition.CONFIRM) s.copy(waiting = true, remainingMs = 0, deadlineMs = null,",
    "            elapsedBeforeMs = step.seconds * 1000L, revision = s.revision + 1)",
    "        else if (step.kind == StepKind.REST) enter(s, s.index + 1, wall, mono)"
   ]
  },
  "M50": {
   "name": "Models.kt",
   "fn": "duration",
   "from": 48,
   "lines": [
    "    fun restAfter(): Int = restAfterSeconds ?: restSeconds",
    "    fun target(set: Int): Int = targets.getOrElse(set) { targets.lastOrNull() ?: 8 }",
    "    fun duration(): Int = when (mode) {",
    "        ExerciseMode.TIME -> seconds",
    "        ExerciseMode.REPS -> repLimitSeconds",
    "        ExerciseMode.NOTE -> 0",
    "    }",
    "}"
   ]
  },
  "C110": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 108,
   "lines": [
    "                    NumericField(\"Limit czasu serii (s), 0 = bez limitu\", limit, { limit = it })",
    "                }",
    "                if (e.mode == ExerciseMode.TIME) {",
    "                    NumericField(\"Czas każdej serii (sekundy)\", seconds, { seconds = it })",
    "                    NumericField(\"Krok zwiększenia czasu (sekundy)\", timeIncrement, { timeIncrement = it })",
    "                }",
    "                if (e.mode != ExerciseMode.NOTE) {",
    "                    LoadEditorButton(e.copy(weightGrams = parseKilograms(weight)), true) { changed ->"
   ]
  },
  "C131": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 129,
   "lines": [
    "                HorizontalDivider(color = Edge)",
    "                Text(\"Przejścia między etapami\", style = MaterialTheme.typography.titleLarge)",
    "                if (e.mode == ExerciseMode.TIME && !e.isWarmup) SettingRow(\"Potwierdź koniec ćwiczenia\", value = e.workTransition == Transition.CONFIRM) {",
    "                    e = e.copy(workTransition = if (it) Transition.CONFIRM else Transition.AUTO)",
    "                }",
    "                NumericField(\"Przerwa między seriami (s), 0 = bez przerwy\", rest, { rest = it })",
    "                NumericField(\"Przerwa przed następnym ćwiczeniem (s)\", restAfter, { restAfter = it })",
    "                Text(\"Każdą przerwę ustawisz osobno: 0–3600 s. W serii łączonej liczą się czasy ostatniego ćwiczenia grupy.\", color = Muted, style = MaterialTheme.typography.bodyMedium)"
   ]
  },
  "C119": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 117,
   "lines": [
    "                        weight = kilograms(changed.weightGrams)",
    "                    }",
    "                    SettingRow(\"Osobno lewa i prawa\", \"Ten sam cel i ciężar, dwa osobne wyniki\", e.unilateral) { e = e.copy(unilateral = it) }",
    "                    SettingRow(\"Dodatkowy ciężar\", value = e.weighted) { e = e.copy(weighted = it) }",
    "                    if (e.weighted) {",
    "                        OutlinedTextField(weight, { weight = it }, Modifier.fillMaxWidth(), label = { Text(\"Ciężar początkowy (opcjonalnie)\") }, suffix = { Text(\"kg\") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true)",
    "                        if (e.mode == ExerciseMode.REPS) {",
    "                            SettingRow(\"Progresja ciężaru\", \"Podwyżka po osiągnięciu wszystkich celów\", e.progression) { e = e.copy(progression = it) }"
   ]
  },
  "E14": {
   "name": "WorkoutEngine.kt",
   "fn": "compile",
   "from": 12,
   "lines": [
    "            val rounds = block.maxOf { it.sets }",
    "            repeat(rounds) { round ->",
    "                val members = block.filter { round < it.sets }",
    "                members.forEach { exercise ->",
    "                    val sides = if (exercise.unilateral) listOf(Side.LEFT, Side.RIGHT) else listOf(Side.BOTH)",
    "                    sides.forEach { side ->",
    "                        add(Step(entryId = exercise.entryId, set = round, side = side, seconds = exercise.duration(), transition = exercise.effectiveWorkTransition))",
    "                    }"
   ]
  },
  "M93": {
   "name": "Models.kt",
   "fn": "Step",
   "from": 91,
   "lines": [
    "",
    "@Serializable",
    "data class Step(",
    "    val id: String = newId(), val entryId: String, val set: Int, val side: Side = Side.BOTH,",
    "    val kind: StepKind = StepKind.WORK, val seconds: Int = 0,",
    "    val transition: Transition = Transition.CONFIRM, val groupEntries: List<String> = emptyList(),",
    ")",
    ""
   ]
  },
  "C60": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 58,
   "lines": [
    "        ExerciseEditor(e, previous, onDismiss = { editing = null }) { updated, linkPrevious ->",
    "            val list = draft.exercises.toMutableList()",
    "            val grouped = if (linkPrevious && previous != null) {",
    "                val group = previous.group ?: newId()",
    "                list[index - 1] = previous.copy(group = group)",
    "                updated.copy(group = group)",
    "            } else updated.copy(group = if (e.group != null && previous?.group != e.group && list.getOrNull(index + 1)?.group == e.group) e.group else null)",
    "            if (index == list.size) list.add(grouped) else list[index] = grouped"
   ]
  },
  "M81": {
   "name": "Models.kt",
   "fn": "linkedExercises",
   "from": 79,
   "lines": [
    "    val missingWeights: Int get() = exercises.count { it.weighted && it.weightGrams == null }",
    "",
    "    fun linkedExercises(entry: Exercise): List<Exercise> {",
    "        val group = entry.group ?: return emptyList()",
    "        val index = exercises.indexOfFirst { it.entryId == entry.entryId }",
    "        if (index < 0) return emptyList()",
    "        var start = index",
    "        while (start > 0 && exercises[start - 1].group == group) start--"
   ]
  },
  "E10": {
   "name": "WorkoutEngine.kt",
   "fn": "compile",
   "from": 8,
   "lines": [
    "        var i = 0",
    "        while (i < plan.exercises.size) {",
    "            val first = plan.exercises[i]",
    "            val block = if (first.group == null) listOf(first) else plan.exercises.drop(i).takeWhile { it.group == first.group }",
    "            val rounds = block.maxOf { it.sets }",
    "            repeat(rounds) { round ->",
    "                val members = block.filter { round < it.sets }",
    "                members.forEach { exercise ->"
   ]
  },
  "C120": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 118,
   "lines": [
    "                    }",
    "                    SettingRow(\"Osobno lewa i prawa\", \"Ten sam cel i ciężar, dwa osobne wyniki\", e.unilateral) { e = e.copy(unilateral = it) }",
    "                    SettingRow(\"Dodatkowy ciężar\", value = e.weighted) { e = e.copy(weighted = it) }",
    "                    if (e.weighted) {",
    "                        OutlinedTextField(weight, { weight = it }, Modifier.fillMaxWidth(), label = { Text(\"Ciężar początkowy (opcjonalnie)\") }, suffix = { Text(\"kg\") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true)",
    "                        if (e.mode == ExerciseMode.REPS) {",
    "                            SettingRow(\"Progresja ciężaru\", \"Podwyżka po osiągnięciu wszystkich celów\", e.progression) { e = e.copy(progression = it) }",
    "                            if (e.progression) OutlinedTextField(increment, { increment = it }, Modifier.fillMaxWidth(), label = { Text(\"Krok progresji\") }, suffix = { Text(\"kg\") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true)"
   ]
  },
  "C125": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 123,
   "lines": [
    "                        if (e.mode == ExerciseMode.REPS) {",
    "                            SettingRow(\"Progresja ciężaru\", \"Podwyżka po osiągnięciu wszystkich celów\", e.progression) { e = e.copy(progression = it) }",
    "                            if (e.progression) OutlinedTextField(increment, { increment = it }, Modifier.fillMaxWidth(), label = { Text(\"Krok progresji\") }, suffix = { Text(\"kg\") }, textStyle = LocalTextStyle.current.copy(fontFamily = FontFamily.Monospace), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), singleLine = true)",
    "                        }",
    "                    }",
    "                }",
    "                HorizontalDivider(color = Edge)",
    "                Text(\"Przejścia między etapami\", style = MaterialTheme.typography.titleLarge)"
   ]
  },
  "M33": {
   "name": "Models.kt",
   "fn": "Exercise",
   "from": 31,
   "lines": [
    "    val repLimitSeconds: Int = 0,",
    "    val workTransition: Transition = Transition.CONFIRM,",
    "    val restTransition: Transition = Transition.AUTO,",
    "    val progression: Boolean = true,",
    "    val incrementGrams: Int = 1250,",
    "    val incrementSeconds: Int = 5,",
    "    val group: String? = null,",
    "    val note: String = \"\","
   ]
  },
  "C134": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 132,
   "lines": [
    "                    e = e.copy(workTransition = if (it) Transition.CONFIRM else Transition.AUTO)",
    "                }",
    "                NumericField(\"Przerwa między seriami (s), 0 = bez przerwy\", rest, { rest = it })",
    "                NumericField(\"Przerwa przed następnym ćwiczeniem (s)\", restAfter, { restAfter = it })",
    "                Text(\"Każdą przerwę ustawisz osobno: 0–3600 s. W serii łączonej liczą się czasy ostatniego ćwiczenia grupy.\", color = Muted, style = MaterialTheme.typography.bodyMedium)",
    "                SettingRow(\"Potwierdź koniec odpoczynku\", \"Wyłączone: ćwiczenie startuje automatycznie\", e.restTransition == Transition.CONFIRM) { e = e.copy(restTransition = if (it) Transition.CONFIRM else Transition.AUTO) }",
    "                if (previous != null) SettingRow(\"Połącz z poprzednim\", \"${previous.name} → to ćwiczenie → odpoczynek\", linked) { linked = it }",
    "                OutlinedTextField(e.note, { e = e.copy(note = it) }, Modifier.fillMaxWidth(), label = { Text(\"Wskazówki\") }, minLines = 2)"
   ]
  },
  "C137": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 135,
   "lines": [
    "                NumericField(\"Przerwa przed następnym ćwiczeniem (s)\", restAfter, { restAfter = it })",
    "                Text(\"Każdą przerwę ustawisz osobno: 0–3600 s. W serii łączonej liczą się czasy ostatniego ćwiczenia grupy.\", color = Muted, style = MaterialTheme.typography.bodyMedium)",
    "                SettingRow(\"Potwierdź koniec odpoczynku\", \"Wyłączone: ćwiczenie startuje automatycznie\", e.restTransition == Transition.CONFIRM) { e = e.copy(restTransition = if (it) Transition.CONFIRM else Transition.AUTO) }",
    "                if (previous != null) SettingRow(\"Połącz z poprzednim\", \"${previous.name} → to ćwiczenie → odpoczynek\", linked) { linked = it }",
    "                OutlinedTextField(e.note, { e = e.copy(note = it) }, Modifier.fillMaxWidth(), label = { Text(\"Wskazówki\") }, minLines = 2)",
    "                if (!valid) Text(\"Uzupełnij poprawne wartości. Cele muszą pasować do liczby serii; ciężar i czasy nie mogą być ujemne.\", color = Warning, style = MaterialTheme.typography.bodyMedium)",
    "                PrimaryButton(\"Gotowe\", enabled = valid, icon = Icons.Rounded.Check) {",
    "                    val n = count!!"
   ]
  },
  "C139": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 137,
   "lines": [
    "                SettingRow(\"Potwierdź koniec odpoczynku\", \"Wyłączone: ćwiczenie startuje automatycznie\", e.restTransition == Transition.CONFIRM) { e = e.copy(restTransition = if (it) Transition.CONFIRM else Transition.AUTO) }",
    "                if (previous != null) SettingRow(\"Połącz z poprzednim\", \"${previous.name} → to ćwiczenie → odpoczynek\", linked) { linked = it }",
    "                OutlinedTextField(e.note, { e = e.copy(note = it) }, Modifier.fillMaxWidth(), label = { Text(\"Wskazówki\") }, minLines = 2)",
    "                if (!valid) Text(\"Uzupełnij poprawne wartości. Cele muszą pasować do liczby serii; ciężar i czasy nie mogą być ujemne.\", color = Warning, style = MaterialTheme.typography.bodyMedium)",
    "                PrimaryButton(\"Gotowe\", enabled = valid, icon = Icons.Rounded.Check) {",
    "                    val n = count!!",
    "                    val goals = if (e.mode == ExerciseMode.REPS) if (parsedTargets.size == 1) List(n) { parsedTargets[0]!! } else parsedTargets.filterNotNull() else List(n) { 0 }",
    "                    onSave(e.copy(sets = n, targets = goals, seconds = seconds.toInt(), restSeconds = rest.toInt(), restAfterSeconds = restAfter.toInt(), repLimitSeconds = limit.toInt(),"
   ]
  },
  "E47": {
   "name": "WorkoutEngine.kt",
   "fn": "enter",
   "from": 45,
   "lines": [
    "                else step.seconds == 0 || step.groupEntries.all { it in session.skippedEntries }",
    "            if (!skip) break",
    "            index++",
    "        }",
    "        val step = session.steps.getOrNull(index)",
    "        val entry = session.exercise(step)",
    "        val awaitingStart = step?.kind == StepKind.WORK && entry?.mode == ExerciseMode.TIME && !entry.isWarmup",
    "        val durationMs = step?.seconds?.takeIf { it > 0 }?.times(1000L)"
   ]
  },
  "F160": {
   "name": "PlanScreens.kt",
   "fn": "SetupScreen",
   "from": 158,
   "lines": [
    "}",
    "",
    "@Composable fun SetupScreen(plan: WorkoutPlan, history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, busy: Boolean,",
    "    onRestChange: (String, Int, Int) -> Unit, onWeightChange: (String, Int) -> Unit, onBack: () -> Unit, onStart: (WorkoutPlan) -> Unit,",
    "    onLoadChange: (Exercise) -> Unit = {}) {",
    "    var draft by rememberSaveable(plan.id, stateSaver = PlanSaver) {",
    "        mutableStateOf(WorkoutPreparation.prepare(plan, history, preparedWeights))",
    "    }"
   ]
  },
  "F230": {
   "name": "PlanScreens.kt",
   "fn": "SetupScreen",
   "from": 228,
   "lines": [
    "        WorkoutDurationSummary(duration)",
    "        if (missing > 0) Text(\"Popraw nieprawidłową wartość ciężaru.\", color = Warning)",
    "        PrimaryButton(if (busy) \"Zapisuję…\" else \"Zaczynam trening\", enabled = !busy && missing == 0 && draft.exercises.isNotEmpty(), icon = Icons.Rounded.PlayArrow) { onStart(prepared) }",
    "        Spacer(Modifier.height(20.dp))",
    "    }",
    "}"
   ]
  },
  "A113": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 111,
   "lines": [
    "                            onCopy = { run { val copied = plan.copy(id = newId(), name = plan.name + \" · kopia\", exercises = plan.exercises.map { it.copy(entryId = newId()) }); app.repository.savePlan(copied); planId = copied.id } },",
    "                            onDelete = { run { app.repository.deletePlan(plan.id); page = \"plans\" } }) else Text(\"Nie znaleziono planu\")",
    "                        \"setup\" -> if (plan != null) SetupScreen(plan, data.history, data.preparedWeights, busy,",
    "                            onLoadChange = { exercise -> run { app.repository.setExerciseLoads(plan.id, exercise) } },",
    "                            onRestChange = { entryId, seconds, afterSeconds -> run { app.repository.setExerciseRests(plan.id, entryId, seconds, afterSeconds) } },",
    "                            onWeightChange = { exerciseId, grams -> app.repository.rememberWeight(exerciseId, grams) }, onBack = ::back, onStart = ::startWorkout)",
    "                        \"editor\" -> editingPlan?.let { EditorScreen(it, onBack = ::back, onSave = { updated -> run { app.repository.savePlan(updated); planId = updated.id; page = \"plan\" } }, busy = busy) }",
    "                        \"workout\" -> data.active?.let { session -> WorkoutScreen(session, data.history, busy,"
   ]
  },
  "F190": {
   "name": "PlanScreens.kt",
   "fn": "SetupScreen",
   "from": 188,
   "lines": [
    "                    loadRevision++",
    "                }",
    "                if (e.weighted) {",
    "                    var weight by rememberSaveable(e.entryId, e.exerciseId, loadRevision) { mutableStateOf(kilograms(e.weightGrams)) }",
    "                    var edited by rememberSaveable(e.entryId, e.exerciseId) { mutableStateOf(false) }",
    "                    val enteredGrams = parseKilograms(weight)",
    "                    val saved = enteredGrams != null && preparedWeights[e.exerciseId]?.weightGrams == enteredGrams",
    "                    OutlinedTextField(weight, { value ->"
   ]
  },
  "R136": {
   "name": "WorkoutRepository.kt",
   "fn": "rememberWeight",
   "from": 134,
   "lines": [
    "",
    "    /** Application-scoped writes survive leaving the screen; FIFO prevents an older keystroke winning. */",
    "    override fun rememberWeight(exerciseId: String, weightGrams: Int): Job {",
    "        require(exerciseId.isNotBlank() && weightGrams in 0..2_000_000)",
    "        // Capture edit time before queuing so a later workout takes precedence over this preparation.",
    "        val prepared = PreparedWeight(weightGrams, System.currentTimeMillis())",
    "        return scope.launch(start = CoroutineStart.UNDISPATCHED) {",
    "            try {"
   ]
  },
  "M137": {
   "name": "Models.kt",
   "fn": "parseKilograms",
   "from": 135,
   "lines": [
    "",
    "fun kilograms(grams: Int?): String = grams?.let { BigDecimal(it).movePointLeft(3).stripTrailingZeros().toPlainString().replace('.', ',') } ?: \"\"",
    "fun parseKilograms(text: String): Int? = runCatching {",
    "    BigDecimal(text.trim().replace(',', '.')).movePointRight(3).intValueExact().takeIf { it in 0..2_000_000 }",
    "}.getOrNull()",
    "fun clockText(seconds: Long): String = \"%02d:%02d\".format(seconds.coerceAtLeast(0) / 60, seconds.coerceAtLeast(0) % 60)"
   ]
  },
  "L32": {
   "name": "LoadEditor.kt",
   "fn": "LoadDialog",
   "from": 30,
   "lines": [
    "@OptIn(ExperimentalLayoutApi::class)",
    "@Composable",
    "private fun LoadDialog(e: Exercise, dismiss: () -> Unit, save: (Exercise) -> Unit) {",
    "    var kg by rememberSaveable { mutableStateOf(e.weighted) }",
    "    var band by rememberSaveable { mutableStateOf(e.extraLoads.bandGrams != null) }",
    "    var custom by rememberSaveable { mutableStateOf(e.extraLoads.custom != null) }",
    "    var weight by rememberSaveable { mutableStateOf(kilograms(e.weightGrams ?: 0)) }",
    "    var resistance by rememberSaveable { mutableStateOf(kilograms(e.extraLoads.bandGrams ?: 0)) }"
   ]
  },
  "L55": {
   "name": "LoadEditor.kt",
   "fn": "LoadDialog",
   "from": 53,
   "lines": [
    "            FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {",
    "                val chipColors = FilterChipDefaults.filterChipColors(selectedContainerColor = Edge, selectedLabelColor = TextColor)",
    "                FilterChip(kg, { kg = !kg }, label = { Text(\"Ciężar\") }, colors = chipColors)",
    "                FilterChip(band, { band = !band }, label = { Text(\"Guma\") }, colors = chipColors)",
    "                FilterChip(custom, { custom = !custom }, label = { Text(\"Własna\") }, colors = chipColors)",
    "            }",
    "            if (kg) LoadField(\"Dodatkowy ciężar\", \"kg\", weight, e.incrementGrams) { weight = it }",
    "            if (band) LoadField(\"Opór gumy\", \"kg\", resistance, 1000) { resistance = it }"
   ]
  },
  "R163": {
   "name": "WorkoutRepository.kt",
   "fn": "setExerciseLoads",
   "from": 161,
   "lines": [
    "    override suspend fun deletePlan(id: String) { ready.await(); dao.deletePlan(id) }",
    "",
    "    suspend fun setExerciseLoads(planId: String, edited: Exercise) {",
    "        ready.await()",
    "        weightWrites.withLock {",
    "            database.withTransaction {",
    "                val row = checkNotNull(dao.plan(planId))",
    "                val plan = json.decodeFromString<WorkoutPlan>(row.content)"
   ]
  },
  "M58": {
   "name": "Models.kt",
   "fn": "ExtraLoads",
   "from": 56,
   "lines": [
    "",
    "@Serializable",
    "data class ExtraLoads(",
    "    val bandGrams: Int? = null,",
    "    val custom: CustomLoad? = null,",
    ") {",
    "    init { require(bandGrams == null || bandGrams in 0..2_000_000) }",
    "    fun labels(): List<String> = listOfNotNull("
   ]
  },
  "E315": {
   "name": "WorkoutEngine.kt",
   "fn": "achieved",
   "from": 313,
   "lines": [
    "",
    "object Progression {",
    "    fun achieved(session: WorkoutSession, entry: Exercise): Boolean {",
    "        val steps = session.steps.filter { it.kind == StepKind.WORK && it.entryId == entry.entryId }",
    "        if (steps.isEmpty() || !entry.progression || !entry.weighted || entry.mode != ExerciseMode.REPS) return false",
    "        val results = steps.map { session.results[it.id] }",
    "        if (results.any { it?.status != ResultStatus.RECORDED || it.weightGrams == null }) return false",
    "        if (results.map { it?.weightGrams }.distinct().size != 1) return false"
   ]
  },
  "F177": {
   "name": "PlanScreens.kt",
   "fn": "SetupScreen",
   "from": 175,
   "lines": [
    "                Text(e.name, style = MaterialTheme.typography.titleMedium)",
    "                Text(exerciseSummary(e), color = Muted, fontFamily = FontFamily.Monospace)",
    "                if (e.alternativeName != null) OutlinedButton(onClick = {",
    "                    val variant = e.copy(name = e.alternativeName, exerciseId = e.alternativeId ?: newId(), weighted = e.alternativeWeighted,",
    "                        alternativeName = e.name, alternativeId = e.exerciseId, alternativeWeighted = e.weighted,",
    "                        extraLoads = e.alternativeLoads, alternativeLoads = e.extraLoads, weightGrams = null)",
    "                    val recommended = Progression.suggest(variant, history, preparedWeights[variant.exerciseId])",
    "                    draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) variant.copy(weightGrams = recommended.weightGrams) else it })"
   ]
  },
  "T21": {
   "name": "PreparationControls.kt",
   "fn": "ExerciseRestSettings",
   "from": 19,
   "lines": [
    "import com.example.gymtracker.domain.*",
    "",
    "@Composable fun ExerciseRestSettings(exercise: Exercise, enabled: Boolean, onChange: (Int, Int) -> Unit) {",
    "    var editing by rememberSaveable(exercise.entryId) { mutableStateOf<Boolean?>(null) }",
    "    listOf(false, true).forEach { after ->",
    "        val seconds = if (after) exercise.restAfter() else exercise.restSeconds",
    "        Surface(onClick = { editing = after }, enabled = enabled, color = Ink, shape = RoundedCornerShape(12.dp),",
    "            modifier = Modifier.fillMaxWidth().testTag(\"${if (after) \"exercise\" else \"set\"}-rest-${exercise.entryId}\")) {"
   ]
  },
  "F218": {
   "name": "PlanScreens.kt",
   "fn": "SetupScreen",
   "from": 216,
   "lines": [
    "                if (e.unilateral) Text(\"Ten sam ciężar i cel dla obu stron.\", color = Muted, fontSize = 12.sp)",
    "                ExerciseRestSettings(e, enabled = !busy) { seconds, afterSeconds ->",
    "                    draft = draft.copy(exercises = draft.exercises.map {",
    "                        if (it.entryId == e.entryId) it.copy(restSeconds = seconds, restAfterSeconds = afterSeconds) else it",
    "                    })",
    "                    onRestChange(e.entryId, seconds, afterSeconds)",
    "                }",
    "                draft.linkedExercises(e).takeIf { it.isNotEmpty() }?.let { group ->"
   ]
  },
  "R185": {
   "name": "WorkoutRepository.kt",
   "fn": "setExerciseRests",
   "from": 183,
   "lines": [
    "    }",
    "",
    "    suspend fun setExerciseRests(planId: String, entryId: String, seconds: Int, afterSeconds: Int) {",
    "        require(seconds in 0..3600 && afterSeconds in 0..3600)",
    "        ready.await()",
    "        mutex.withLock {",
    "            database.withTransaction { updateExerciseRests(planId, entryId) {",
    "                it.copy(restSeconds = seconds, restAfterSeconds = afterSeconds)"
   ]
  },
  "D22": {
   "name": "WorkoutPreparation.kt",
   "fn": "estimate",
   "from": 20,
   "lines": [
    "        })",
    "",
    "    fun estimate(plan: WorkoutPlan): WorkoutDuration {",
    "        var work = 0L",
    "        var rest = 0L",
    "        var repSets = 0",
    "        var checklistSteps = 0",
    "        val exercises = plan.exercises.associateBy { it.entryId }"
   ]
  },
  "T85": {
   "name": "PreparationControls.kt",
   "fn": "WorkoutDurationSummary",
   "from": 83,
   "lines": [
    "}",
    "",
    "@Composable fun WorkoutDurationSummary(duration: WorkoutDuration) {",
    "    var details by rememberSaveable { mutableStateOf(false) }",
    "    Row(Modifier.fillMaxWidth().testTag(\"workout-duration\"), verticalAlignment = Alignment.CenterVertically) {",
    "        Column(Modifier.weight(1f)) {",
    "            Text(\"Szacowany czas treningu\", color = Muted, style = MaterialTheme.typography.bodyMedium)",
    "            Text(\"Około ${workoutDurationText(duration.totalSeconds)}\", style = MaterialTheme.typography.titleLarge, fontFamily = FontFamily.Monospace, color = Accent)"
   ]
  },
  "F69": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 67,
   "lines": [
    "                    if (running) plan else WorkoutPreparation.prepare(plan, data.history, data.preparedWeights)",
    "                }",
    "                val minutes = remember(prepared) { (WorkoutPreparation.estimate(prepared).totalSeconds + 59) / 60 }",
    "                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp),",
    "                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {",
    "                    Figures(\"~$minutes min\", Modifier.weight(1f), size = 12, color = Muted)",
    "                    if (data.plans.any { it.id == plan.id }) TextButton({ onPlan(plan) },",
    "                        Modifier.testTag(\"plan-details-${plan.id}\")) { Text(\"Szczegóły\") }"
   ]
  },
  "Y32": {
   "name": "ExerciseHistorySummary.kt",
   "fn": "previousSeriesText",
   "from": 30,
   "lines": [
    "}",
    "",
    "internal fun previousSeriesText(previous: PreviousExercise, current: Step): AnnotatedString = buildAnnotatedString {",
    "    val results = previous.steps.map { previous.session.results[it.id] }",
    "    val simpleReps = previous.exercise.mode == ExerciseMode.REPS && previous.steps.all { it.side == Side.BOTH } &&",
    "        results.all { it?.status == ResultStatus.RECORDED && it.reps != null } &&",
    "        (!previous.exercise.weighted || results.distinctBy { it?.weightGrams }.size == 1)",
    "    append(\"Ostatnio ${dateText(previous.session.startedAt, \"d MMM\")}: \")"
   ]
  },
  "J35": {
   "name": "WorkoutJournal.kt",
   "fn": "SetLedger",
   "from": 33,
   "lines": [
    "    editing: Step?, editor: @Composable (Step) -> Unit, onEdit: (Step) -> Unit) {",
    "    val e = session.exercise(focus) ?: return",
    "    val members = remember(session.plan, e) { session.plan.linkedExercises(e).ifEmpty { listOf(e) } }",
    "    val steps = remember(session.steps, members) {",
    "        session.steps.filter { s -> s.kind == StepKind.WORK && members.any { it.entryId == s.entryId } }",
    "    }",
    "    val prior = remember(members, history) { members.associate { it.entryId to ExerciseHistory.latest(it, history) } }",
    "    val focusIndex = steps.indexOfFirst { it.id == focus.id }.coerceAtLeast(0)"
   ]
  },
  "J50": {
   "name": "WorkoutJournal.kt",
   "fn": "SetLedger",
   "from": 48,
   "lines": [
    "        val anchor = if (editing != null) steps.indexOf(editing).coerceAtLeast(0) else focusIndex",
    "        val start = (anchor - room / 2).coerceIn(0, steps.size - room)",
    "        val narrow = maxWidth < 320.dp || LocalDensity.current.fontScale > 1.15f",
    "        val kgWidth = if (narrow) 52.dp else 74.dp",
    "        val amountWidth = if (narrow) 47.dp else 60.dp",
    "        val stateWidth = if (narrow) 26.dp else 34.dp",
    "        val setWidth = if (narrow) 39.dp else 44.dp",
    "        Column {"
   ]
  },
  "W92": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 90,
   "lines": [
    "    }",
    "    val pause = { onChange { WorkoutEngine.pause(it, SystemClock.elapsedRealtime()) } }",
    "    val position = session.results.size",
    "    val secondaryActions: @Composable () -> Unit = {",
    "        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {",
    "            TextButton({ onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(), omit = true) } },",
    "                Modifier.weight(1f).height(48.dp).testTag(\"omit-result\"), enabled = !session.paused && !busy, contentPadding = PaddingValues(0.dp)) {",
    "                Text(\"Bez wyniku\", color = Muted, fontSize = 13.sp)"
   ]
  },
  "W127": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 125,
   "lines": [
    "                        Figures(time, size = 14)",
    "                    }",
    "                }",
    "                IconButton(onHistory, Modifier.size(40.dp)) { Icon(Icons.Rounded.EditNote, \"Wyniki treningu\") }",
    "                IconButton({ finish = true }, Modifier.size(40.dp)) { Icon(Icons.Rounded.Close, \"Zakończ trening\", tint = Muted) }",
    "            }",
    "            if (!blueTimer) Canvas(Modifier.fillMaxWidth().height(3.dp)) {",
    "                val count = allWork.size.coerceAtLeast(1)"
   ]
  },
  "W57": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 55,
   "lines": [
    "        ExerciseHistory.latest(exercise, history)",
    "    }",
    "    val last = previousExercise?.result(step.set, step.side)?.takeIf { it.status == ResultStatus.RECORDED }",
    "    var reps by rememberSaveable(step.id) { mutableIntStateOf(last?.reps ?: exercise.target(step.set)) }",
    "    var finish by remember { mutableStateOf(false) }",
    "    var manual by remember { mutableStateOf(false) }",
    "    var weight by remember { mutableStateOf(false) }",
    "    var editStep by remember(step.id) { mutableStateOf<Step?>(null) }"
   ]
  },
  "W288": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 286,
   "lines": [
    "                                onUnlock = if (weightUnlocked) null else { { weightUnlocked = true } })",
    "                        }",
    "                        JournalStepper(\"POWT\", reps.toString(), \"manual-reps\", Modifier.weight(1f), \"Mniej powtórzeń\", \"Więcej powtórzeń\",",
    "                            reps > 0, reps < 999, { reps-- }, { reps++ }, { manual = true })",
    "                    }",
    "                    RepTiles(reps, exercise.target(step.set), compact) { reps = it }",
    "                } else if (!blueTimer) {",
    "                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {"
   ]
  },
  "J207": {
   "name": "WorkoutJournal.kt",
   "fn": "RepTiles",
   "from": 205,
   "lines": [
    "}",
    "",
    "@Composable internal fun RepTiles(reps: Int, target: Int, compact: Boolean, onSelect: (Int) -> Unit) {",
    "    val options = remember(target) { Progression.repOptions(target) }",
    "    if (options.isEmpty()) return",
    "    val columns = if (options.size <= 6) options.size else (options.size + 1) / 2",
    "    val gap = if (compact) 4.dp else 6.dp",
    "    val shape = RoundedCornerShape(12.dp)"
   ]
  },
  "E345": {
   "name": "WorkoutEngine.kt",
   "fn": "repOptions",
   "from": 343,
   "lines": [
    "    }",
    "",
    "    fun repOptions(target: Int): List<Int> = ((target - 11).coerceAtLeast(1)..target).toList()",
    "}"
   ]
  },
  "W275": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 273,
   "lines": [
    "                    Figures(exercise.extraLoads.labels().joinToString(\" · \"), size = 13, color = Accent)",
    "                }",
    "                if (!rest && exercise.mode == ExerciseMode.REPS) {",
    "                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {",
    "                        if (exercise.weighted) {",
    "                            val grams = exercise.weightGrams ?: 0",
    "                            fun adjust(delta: Int) = onChange { s ->",
    "                                val current = s.exercise(step)?.weightGrams ?: 0"
   ]
  },
  "J179": {
   "name": "WorkoutJournal.kt",
   "fn": "JournalStepper",
   "from": 177,
   "lines": [
    "}",
    "",
    "@Composable internal fun JournalStepper(label: String, value: String, tag: String, modifier: Modifier,",
    "    less: String, more: String, canLower: Boolean, canRaise: Boolean, onLower: () -> Unit, onRaise: () -> Unit, onEdit: () -> Unit, onUnlock: (() -> Unit)? = null) {",
    "    Box(modifier) {",
    "    Column(Modifier.fillMaxWidth().alpha(if (onUnlock == null) 1f else .55f).background(Ink, RoundedCornerShape(14.dp)).padding(horizontal = 5.dp, vertical = 3.dp)) {",
    "        ColumnLabel(label, Modifier.padding(start = 4.dp))",
    "        BoxWithConstraints(Modifier.fillMaxWidth()) {"
   ]
  },
  "E303": {
   "name": "WorkoutEngine.kt",
   "fn": "setWeight",
   "from": 301,
   "lines": [
    "    }",
    "",
    "    fun setWeight(s: WorkoutSession, entryId: String, grams: Int): WorkoutSession {",
    "        require(grams >= 0)",
    "        return s.copy(plan = s.plan.copy(exercises = s.plan.exercises.map { if (it.entryId == entryId) it.copy(weightGrams = grams) else it }), revision = s.revision + 1)",
    "    }",
    "",
    "    fun toggleTimeIncrease(s: WorkoutSession, entryId: String): WorkoutSession = s.copy("
   ]
  },
  "W75": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 73,
   "lines": [
    "    val nextExercise = next?.let(session::exercise)",
    "    var editUpcoming by rememberSaveable(session.id) { mutableStateOf<String?>(null) }",
    "    val openUpcoming: (() -> Unit)? = if (next != null && nextExercise != null && nextExercise.mode != ExerciseMode.NOTE && !busy)",
    "        ({ editUpcoming = next.id }) else null",
    "    val focus = if (blueTimer) next ?: step else step",
    "    val shown = session.exercise(focus) ?: exercise",
    "    val previousNext = remember(nextExercise, history) { nextExercise?.let { ExerciseHistory.latest(it, history, requireRecordedResult = it.entryId != exercise.entryId) } }",
    "    var showUpcomingHistory by rememberSaveable(step.id) { mutableStateOf(false) }"
   ]
  },
  "W259": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 257,
   "lines": [
    "                if (!blueTimer && exercise.mode != ExerciseMode.REPS && nextExercise != null) {",
    "                    if (nextExercise.entryId != exercise.entryId) preview()",
    "                    else Box(Modifier.padding(start = 14.dp, top = 4.dp)) { LoadChip(nextExercise, openUpcoming) }",
    "                }",
    "                SetLedger(session, focus, history, reps, blueTimer, compact, previousWork, if (summaryOpen) Modifier.fillMaxWidth() else Modifier.weight(1f),",
    "                    editing = editStep, editor = { old -> correction(old) { editStep = null } }) {",
    "                    editStep = if (editStep == it) null else it",
    "                }"
   ]
  },
  "W390": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 388,
   "lines": [
    "            }, confirmButton = {",
    "                TextButton({",
    "                    if (grams != null) onChange { WorkoutEngine.setUpcomingWeight(it, targetId, grams) }",
    "                    editUpcoming = null",
    "                }, enabled = !busy && grams != null) { Text(\"Zastosuj\") }",
    "            }, dismissButton = { TextButton({ editUpcoming = null }) { Text(\"Anuluj\") } })",
    "        }",
    "    }"
   ]
  },
  "E292": {
   "name": "WorkoutEngine.kt",
   "fn": "setUpcomingWeight",
   "from": 290,
   "lines": [
    "    }",
    "",
    "    fun setUpcomingWeight(s: WorkoutSession, targetStepId: String, grams: Int): WorkoutSession {",
    "        require(grams in 0..2_000_000)",
    "        val target = s.steps.drop(s.index).firstOrNull { it.id == targetStepId } ?: return s",
    "        val exercise = s.exercise(target) ?: return s",
    "        if (!s.active || target.kind != StepKind.WORK || exercise.mode == ExerciseMode.NOTE ||",
    "            target.entryId in s.skippedEntries) return s"
   ]
  },
  "W79": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 77,
   "lines": [
    "    val focus = if (blueTimer) next ?: step else step",
    "    val shown = session.exercise(focus) ?: exercise",
    "    val previousNext = remember(nextExercise, history) { nextExercise?.let { ExerciseHistory.latest(it, history, requireRecordedResult = it.entryId != exercise.entryId) } }",
    "    var showUpcomingHistory by rememberSaveable(step.id) { mutableStateOf(false) }",
    "    var editAfter by remember(step.id, editRest) { mutableStateOf(false) }",
    "    val remaining = session.remaining(now)",
    "    val timedWork = !rest && step.seconds > 0",
    "    val time = if (timedWork) {"
   ]
  },
  "W184": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 182,
   "lines": [
    "        }",
    "        val preview: @Composable () -> Unit = {",
    "            if (nextExercise != null) {",
    "                Column(Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 3.dp)) {",
    "                    Text(nextExercise.name, Modifier.testTag(\"upcoming-exercise\"), fontWeight = FontWeight.Bold, fontSize = 15.sp,",
    "                        lineHeight = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)",
    "                    LoadChip(nextExercise, openUpcoming)",
    "                    if (!landscape && previousNext != null && previousNext.steps.size <= 3)"
   ]
  },
  "W252": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 250,
   "lines": [
    "                            Modifier.padding(top = if (compact) 0.dp else 4.dp), size = 12, color = Muted)",
    "                    }",
    "                    if (shown.note.isNotBlank()) IconButton({ description = shown }, Modifier.size(40.dp)) {",
    "                        Icon(Icons.Outlined.Info, if (blueTimer && next != null) \"Szczegóły następnego ćwiczenia\" else \"Szczegóły ćwiczenia\", Modifier.size(20.dp), tint = Muted)",
    "                    }",
    "                }",
    "                if (blueTimer && next != null) Box(Modifier.padding(start = 14.dp, top = 3.dp, bottom = 4.dp)) { LoadChip(shown, openUpcoming) }",
    "                if (!blueTimer && exercise.mode != ExerciseMode.REPS && nextExercise != null) {"
   ]
  },
  "W369": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 367,
   "lines": [
    "            secondaryActions()",
    "        } }, confirmButton = { TextButton({ warmupOptions = false }) { Text(\"Zamknij\") } })",
    "    if (showUpcomingHistory && nextExercise != null) AlertDialog(",
    "        onDismissRequest = { showUpcomingHistory = false },",
    "        title = { Text(nextExercise.name) },",
    "        text = { PreviousWorkoutSummary(previousNext, Modifier.verticalScroll(rememberScrollState())) },",
    "        confirmButton = { TextButton({ showUpcomingHistory = false }) { Text(\"Zamknij\") } },",
    "    )"
   ]
  },
  "W310": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 308,
   "lines": [
    "                }",
    "                Button(onClick = {",
    "                    if (session.awaitingStart) onChange { WorkoutEngine.startTimer(it, SystemClock.elapsedRealtime()) }",
    "                    else onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(),",
    "                        reps = reps.takeIf { !rest && exercise.mode == ExerciseMode.REPS }) }",
    "                }, modifier = Modifier.fillMaxWidth().height(if (compact) 48.dp else 56.dp).testTag(\"complete-step\"),",
    "                    enabled = !session.paused && !busy, shape = RoundedCornerShape(16.dp), contentPadding = PaddingValues(horizontal = 8.dp)) {",
    "                    Text(when {"
   ]
  },
  "R235": {
   "name": "WorkoutRepository.kt",
   "fn": "change",
   "from": 233,
   "lines": [
    "    }",
    "",
    "    override suspend fun change(id: String, expectedRevision: Long?, transform: (WorkoutSession) -> WorkoutSession) {",
    "        ready.await()",
    "        mutex.withLock {",
    "            database.withTransaction {",
    "                val current = dao.session(id)?.let { json.decodeFromString<WorkoutSession>(it.content) } ?: return@withTransaction",
    "                if (expectedRevision != null && current.revision != expectedRevision) return@withTransaction"
   ]
  },
  "W94": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 92,
   "lines": [
    "    val position = session.results.size",
    "    val secondaryActions: @Composable () -> Unit = {",
    "        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {",
    "            TextButton({ onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(), omit = true) } },",
    "                Modifier.weight(1f).height(48.dp).testTag(\"omit-result\"), enabled = !session.paused && !busy, contentPadding = PaddingValues(0.dp)) {",
    "                Text(\"Bez wyniku\", color = Muted, fontSize = 13.sp)",
    "            }",
    "            key(session.id, step.id, session.stageStartedMs) {"
   ]
  },
  "W422": {
   "name": "WorkoutScreen.kt",
   "fn": "HoldToSkipButton",
   "from": 420,
   "lines": [
    "",
    "@Composable private fun HoldToSkipButton(enabled: Boolean, modifier: Modifier = Modifier, onSkip: () -> Unit) {",
    "    val shape = RoundedCornerShape(12.dp)",
    "    Surface(modifier = modifier.testTag(\"skip-exercise\").clip(shape).combinedClickable(",
    "        enabled = enabled, role = Role.Button, onClick = {},",
    "        onLongClickLabel = \"Pomiń ćwiczenie\", onLongClick = onSkip),",
    "        shape = shape, color = Color.Transparent, border = BorderStroke(1.dp, CardColor)) {",
    "        Box(contentAlignment = Alignment.Center) { Text(\"Pomiń · przytrzymaj\", color = Muted, fontSize = 13.sp, maxLines = 1) }"
   ]
  },
  "E262": {
   "name": "WorkoutEngine.kt",
   "fn": "skipExercise",
   "from": 260,
   "lines": [
    "    }",
    "",
    "    fun skipExercise(s: WorkoutSession, wall: Long, mono: Long, reason: String? = null): WorkoutSession {",
    "        val entry = s.current?.entryId ?: return s",
    "        if (!s.active) return s",
    "        val skipped = s.steps.drop(s.index).filter { it.kind == StepKind.WORK && it.entryId == entry }.associate { step ->",
    "            step.id to SetResult(step.id, ResultStatus.SKIPPED, reason = reason, savedAt = wall)",
    "        }"
   ]
  },
  "W110": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 108,
   "lines": [
    "        val compact = maxHeight < 700.dp || LocalDensity.current.fontScale > 1.15f",
    "        val topBar: @Composable () -> Unit = {",
    "            Row(Modifier.fillMaxWidth().height(if (compact) 48.dp else 52.dp).background(Mantle), verticalAlignment = Alignment.CenterVertically) {",
    "                IconButton({ onChange { WorkoutEngine.previousStep(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) } },",
    "                    enabled = !busy && WorkoutEngine.canGoBackStep(session), modifier = Modifier.size(48.dp).testTag(\"previous-step\")) {",
    "                    Icon(Icons.AutoMirrored.Rounded.Undo, \"Cofnij o jeden etap\")",
    "                }",
    "                Row(Modifier.weight(1f), verticalAlignment = Alignment.CenterVertically) {"
   ]
  },
  "E237": {
   "name": "WorkoutEngine.kt",
   "fn": "previousStep",
   "from": 235,
   "lines": [
    "    fun canGoBackStep(s: WorkoutSession): Boolean = s.active && stepHistory(s).isNotEmpty()",
    "",
    "    fun previousStep(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {",
    "        if (!s.active) return s",
    "        val index = stepHistory(s).lastOrNull() ?: return s",
    "        return rewind(s, index, wall, mono)",
    "    }",
    ""
   ]
  },
  "E249": {
   "name": "WorkoutEngine.kt",
   "fn": "rewind",
   "from": 247,
   "lines": [
    "    }",
    "",
    "    private fun rewind(s: WorkoutSession, index: Int, wall: Long, mono: Long): WorkoutSession {",
    "        val entry = s.steps[index].takeIf { it.kind == StepKind.WORK }?.entryId",
    "        val reset = s.steps.drop(index).filter { step ->",
    "            // Keep skip decisions made before the series we are returning to (e.g. a superset partner).",
    "            step.kind == StepKind.WORK && (step.entryId == entry || s.results[step.id]?.status != ResultStatus.SKIPPED)",
    "        }.map { it.id }.toSet()"
   ]
  },
  "W230": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 228,
   "lines": [
    "                    }",
    "                    HorizontalDivider(color = CardColor)",
    "                    if (expanded) CompletedExerciseSets(session, done, correction)",
    "                }",
    "                Row(Modifier.fillMaxWidth().padding(start = 16.dp, top = if (compact) 4.dp else 14.dp, end = 8.dp, bottom = if (compact || blueTimer) 0.dp else 10.dp), verticalAlignment = Alignment.CenterVertically) {",
    "                    if (session.plan.linkedExercises(shown).isNotEmpty()) Icon(Icons.Rounded.Link, \"Seria łączona\", Modifier.size(16.dp), tint = Warning)",
    "                    Column(Modifier.weight(1f)) {",
    "                        Text(shown.name, Modifier.testTag(if (blueTimer && next != null) \"upcoming-exercise\" else \"exercise-name\"), fontSize = 20.sp, lineHeight = 23.sp,"
   ]
  },
  "J125": {
   "name": "WorkoutJournal.kt",
   "fn": "CompletedExerciseSets",
   "from": 123,
   "lines": [
    "}",
    "",
    "@Composable internal fun CompletedExerciseSets(session: WorkoutSession, exercise: Exercise,",
    "    editor: @Composable (Step, () -> Unit) -> Unit) {",
    "    var selectedId by rememberSaveable(session.id, exercise.entryId) { mutableStateOf<String?>(null) }",
    "    val saved = remember(session.steps, session.results, exercise.entryId) {",
    "        session.steps.filter { it.kind == StepKind.WORK && it.entryId == exercise.entryId && it.id in session.results }",
    "    }"
   ]
  },
  "J148": {
   "name": "WorkoutJournal.kt",
   "fn": "InlineResultEditor",
   "from": 146,
   "lines": [
    "}",
    "",
    "@Composable internal fun InlineResultEditor(e: Exercise, result: SetResult?, busy: Boolean, onCancel: () -> Unit,",
    "    onSave: (Int?, Int?, Int?) -> Unit) {",
    "    var amount by rememberSaveable { mutableStateOf((if (e.mode == ExerciseMode.TIME) result?.seconds else result?.reps)?.toString().orEmpty()) }",
    "    var kg by rememberSaveable { mutableStateOf(kilograms(result?.weightGrams ?: e.weightGrams)) }",
    "    var unlocked by remember { mutableStateOf(false) }",
    "    val grams = parseKilograms(kg)"
   ]
  },
  "E281": {
   "name": "WorkoutEngine.kt",
   "fn": "editResult",
   "from": 279,
   "lines": [
    "    }",
    "",
    "    fun editResult(s: WorkoutSession, stepId: String, reps: Int?, seconds: Int?, grams: Int?, wall: Long): WorkoutSession {",
    "        val step = s.steps.firstOrNull { it.id == stepId && it.kind == StepKind.WORK } ?: return s",
    "        val exercise = s.exercise(step) ?: return s",
    "        require(reps == null || reps in 0..999)",
    "        require(seconds == null || seconds in 0..86400)",
    "        require(!exercise.weighted || grams != null && grams >= 0)"
   ]
  },
  "A120": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 118,
   "lines": [
    "                        \"workout\" -> data.active?.let { session -> WorkoutScreen(session, data.history, busy,",
    "                            onChange = { transform -> run { app.repository.change(session.id, session.revision, transform) } },",
    "                            onHistory = { sessionId = session.id; page = \"detail\" },",
    "                            onRestDuration = { owner, after, seconds -> run {",
    "                                session.current?.let { app.repository.setRestDuration(session.id, it.id, seconds, owner, after) }",
    "                            } }) } ?: EmptyWorkout { page = \"plans\" }",
    "                        \"history\" -> HistoryScreen(data.history, data.preparedWeights, onSession = { sessionId = it.id; page = \"detail\" })",
    "                        \"detail\" -> data.sessions.find { it.id == sessionId }?.let { session -> SessionDetailScreen(session, data.history,"
   ]
  },
  "A126": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 124,
   "lines": [
    "                        \"history\" -> HistoryScreen(data.history, data.preparedWeights, onSession = { sessionId = it.id; page = \"detail\" })",
    "                        \"detail\" -> data.sessions.find { it.id == sessionId }?.let { session -> SessionDetailScreen(session, data.history,",
    "                            onBack = { page = if (session.active) \"workout\" else \"history\" },",
    "                            onChange = { transform -> run { app.repository.change(session.id, null, transform) } }) } ?: Text(\"Nie znaleziono treningu\")",
    "                        \"settings\" -> SettingsScreen(settings, data.weeklyNote, onChange = { run { app.preferences.update(it) } })",
    "                    }",
    "                }",
    "            }"
   ]
  },
  "I168": {
   "name": "HistoryScreens.kt",
   "fn": "SessionDetailScreen",
   "from": 166,
   "lines": [
    "                steps.forEach { step ->",
    "                    val r = session.results[step.id]",
    "                    val editable = !session.active || r != null",
    "                    HorizontalDivider(color = CardColor)",
    "                    Row(Modifier.fillMaxWidth().clickable(enabled = editable) { editing = step }.heightIn(min = 44.dp)",
    "                        .padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {",
    "                        Figures(setLabel(step), Modifier.weight(1f), color = Muted)",
    "                        Figures(kilograms(r?.weightGrams).ifEmpty { \"—\" }, Modifier.width(76.dp), align = TextAlign.End)"
   ]
  },
  "A71": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 69,
   "lines": [
    "            if (data.active != null) page = \"workout\" else startWorkout(prepared)",
    "        }",
    "        fun back() { page = when (page) { \"setup\", \"editor\" -> if (planId == null) \"plans\" else \"plan\"; \"detail\" -> \"history\"; else -> \"plans\" } }",
    "        BackHandler(page !in listOf(\"plans\", \"workout\")) { back() }",
    "        DisposableEffect(data.active?.id, settings.keepScreenOn) {",
    "            if (data.active != null && settings.keepScreenOn) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)",
    "            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)",
    "            onDispose { window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) }"
   ]
  },
  "W415": {
   "name": "WorkoutScreen.kt",
   "fn": "FinishWorkoutDialog",
   "from": 413,
   "lines": [
    "",
    "@Composable fun FinishWorkoutDialog(busy: Boolean, onDismiss: () -> Unit, onFinish: () -> Unit) {",
    "    AlertDialog(onDismissRequest = onDismiss, title = { Text(\"Zakończyć trening?\") },",
    "        text = { Text(\"Wszystkie zapisane serie zostaną w historii. Brakujące wyniki możesz uzupełnić później.\") },",
    "        confirmButton = { TextButton(onFinish, enabled = !busy) { Text(\"Zakończ i zapisz\") } },",
    "        dismissButton = { TextButton(onDismiss) { Text(\"Ćwiczę dalej\") } })",
    "}",
    ""
   ]
  },
  "A83": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 81,
   "lines": [
    "        LaunchedEffect(data.active?.id) {",
    "            data.active?.let { sessionId = it.id; WorkoutService.start(this@MainActivity) }",
    "            if (data.loaded && page == \"workout\" && data.active == null && sessionId != null) page = \"detail\"",
    "        }",
    "        val blueTimer = page == \"workout\" && data.active?.let { it.current?.kind == StepKind.REST || it.exercise()?.isWarmup == true } == true",
    "        SideEffect {",
    "            WindowCompat.getInsetsController(window, window.decorView).isAppearanceLightStatusBars = blueTimer",
    "        }"
   ]
  },
  "E48": {
   "name": "WorkoutEngine.kt",
   "fn": "enter",
   "from": 46,
   "lines": [
    "            if (!skip) break",
    "            index++",
    "        }",
    "        val step = session.steps.getOrNull(index)",
    "        val entry = session.exercise(step)",
    "        val awaitingStart = step?.kind == StepKind.WORK && entry?.mode == ExerciseMode.TIME && !entry.isWarmup",
    "        val durationMs = step?.seconds?.takeIf { it > 0 }?.times(1000L)",
    "        return session.copy(index = index, paused = false, waiting = false, awaitingStart = awaitingStart,"
   ]
  },
  "W107": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 105,
   "lines": [
    "    }",
    "    BoxWithConstraints(Modifier.fillMaxSize().background(Ink).testTag(\"workout-screen\")) {",
    "        val landscape = maxWidth > maxHeight",
    "        val compact = maxHeight < 700.dp || LocalDensity.current.fontScale > 1.15f",
    "        val topBar: @Composable () -> Unit = {",
    "            Row(Modifier.fillMaxWidth().height(if (compact) 48.dp else 52.dp).background(Mantle), verticalAlignment = Alignment.CenterVertically) {",
    "                IconButton({ onChange { WorkoutEngine.previousStep(it, System.currentTimeMillis(), SystemClock.elapsedRealtime()) } },",
    "                    enabled = !busy && WorkoutEngine.canGoBackStep(session), modifier = Modifier.size(48.dp).testTag(\"previous-step\")) {"
   ]
  },
  "W330": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 328,
   "lines": [
    "        }",
    "        if (landscape) Row(Modifier.fillMaxSize()) {",
    "            Column(Modifier.weight(1f)) {",
    "                topBar()",
    "                ledger(Modifier.weight(1f))",
    "            }",
    "            Column(Modifier.weight(1f).fillMaxHeight(), verticalArrangement = Arrangement.Bottom) {",
    "                if (blueTimer) timerBand()"
   ]
  },
  "J42": {
   "name": "WorkoutJournal.kt",
   "fn": "SetLedger",
   "from": 40,
   "lines": [
    "    val focusIndex = steps.indexOfFirst { it.id == focus.id }.coerceAtLeast(0)",
    "    BoxWithConstraints(modifier.fillMaxWidth()) {",
    "        val rowHeight = if (compact) 36.dp else 44.dp",
    "        val extra = if (compact || resting) 0.dp else 8.dp",
    "        val boundedHeight = constraints.hasBoundedHeight",
    "        val available = maxHeight",
    "        val editorHeight = if (editing != null) 116.dp else 0.dp",
    "        val room = if (!boundedHeight) steps.size else ((maxHeight - 28.dp - extra - editorHeight) / rowHeight).toInt().coerceIn(if (editing != null) 1 else 0, steps.size)"
   ]
  },
  "M46": {
   "name": "Models.kt",
   "fn": "Exercise",
   "from": 44,
   "lines": [
    ") {",
    "    val startingWeight: Int? get() = if (weighted) weightGrams ?: 0 else null",
    "    val isWarmup: Boolean get() = mode == ExerciseMode.TIME && name.trim().equals(\"Rozgrzewka\", ignoreCase = true)",
    "    val effectiveWorkTransition: Transition get() = if (isWarmup) Transition.AUTO else workTransition",
    "    fun restAfter(): Int = restAfterSeconds ?: restSeconds",
    "    fun target(set: Int): Int = targets.getOrElse(set) { targets.lastOrNull() ?: 8 }",
    "    fun duration(): Int = when (mode) {",
    "        ExerciseMode.TIME -> seconds"
   ]
  },
  "E124": {
   "name": "WorkoutEngine.kt",
   "fn": "adjustWarmup",
   "from": 122,
   "lines": [
    "",
    "    /** Adjust only the current warm-up, retaining elapsed time and the manual start or pause state. */",
    "    fun adjustWarmup(s: WorkoutSession, deltaSeconds: Int, wall: Long, mono: Long): WorkoutSession {",
    "        val step = s.current ?: return s",
    "        if (!s.active || step.kind != StepKind.WORK || s.exercise(step)?.isWarmup != true) return s",
    "        val elapsed = s.elapsed(mono)",
    "        val minimum = ((elapsed + 999) / 1000).coerceIn(1L, 86400L).toInt()",
    "        val seconds = (step.seconds + deltaSeconds).coerceIn(minimum, 86400)"
   ]
  },
  "W358": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 356,
   "lines": [
    "    description?.let { e ->",
    "        AlertDialog(onDismissRequest = { description = null }, title = { Text(e.name) },",
    "            text = { Text(e.note, Modifier.verticalScroll(rememberScrollState())) },",
    "            confirmButton = { TextButton({ description = null }) { Text(\"Zamknij\") } })",
    "    }",
    "    if (warmupOptions) AlertDialog(onDismissRequest = { warmupOptions = false }, title = { Text(\"Rozgrzewka\") },",
    "        text = { Column { if (exercise.note.isNotBlank()) Text(exercise.note)",
    "            if (exercise.weighted) Box(Modifier.combinedClickable(onClick = { if (weightUnlocked) weight = true },"
   ]
  },
  "E64": {
   "name": "WorkoutEngine.kt",
   "fn": "startTimer",
   "from": 62,
   "lines": [
    "    }",
    "",
    "    fun startTimer(s: WorkoutSession, mono: Long): WorkoutSession {",
    "        if (!s.active || !s.awaitingStart) return s",
    "        val duration = s.current?.seconds ?: return s",
    "        return s.copy(awaitingStart = false, paused = false, remainingMs = null, deadlineMs = mono + duration * 1000L,",
    "            stageStartedMs = mono, elapsedBeforeMs = 0, revision = s.revision + 1)",
    "    }"
   ]
  },
  "S124": {
   "name": "WorkoutService.kt",
   "fn": "notification",
   "from": 122,
   "lines": [
    "            .setContentTitle(title).setContentText(text).setContentIntent(open).setOngoing(true).setOnlyAlertOnce(true)",
    "            .setCategory(NotificationCompat.CATEGORY_WORKOUT).setVisibility(NotificationCompat.VISIBILITY_PUBLIC)",
    "        if (s?.awaitingStart == true) builder.addAction(0, \"Start\", action(s, START_TIMER, 3))",
    "        else if (s != null && !s.waiting) builder.addAction(0, if (s.paused) \"Wznów\" else \"Pauza\", action(s, PAUSE, 1))",
    "        if (s != null && step?.kind == StepKind.REST && !s.paused) builder.addAction(0, \"Zakończ przerwę\", action(s, NEXT, 2))",
    "        return builder.build()",
    "    }",
    "    private fun action(s: WorkoutSession, action: String, request: Int): PendingIntent = PendingIntent.getService(this, request,"
   ]
  },
  "W90": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 88,
   "lines": [
    "    val previousWork = remember(session.steps, session.index, session.results) {",
    "        session.steps.take(session.index).lastOrNull { it.kind == StepKind.WORK && it.id in session.results }",
    "    }",
    "    val pause = { onChange { WorkoutEngine.pause(it, SystemClock.elapsedRealtime()) } }",
    "    val position = session.results.size",
    "    val secondaryActions: @Composable () -> Unit = {",
    "        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {",
    "            TextButton({ onChange { WorkoutEngine.complete(it, System.currentTimeMillis(), SystemClock.elapsedRealtime(), omit = true) } },"
   ]
  },
  "W237": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 235,
   "lines": [
    "                        Text(shown.name, Modifier.testTag(if (blueTimer && next != null) \"upcoming-exercise\" else \"exercise-name\"), fontSize = 20.sp, lineHeight = 23.sp,",
    "                            fontWeight = FontWeight.Bold, maxLines = if (compact) 1 else 2, overflow = TextOverflow.Ellipsis)",
    "                        if (timedWork && exercise.mode == ExerciseMode.REPS) {",
    "                            Row(Modifier.heightIn(min = 48.dp).testTag(\"countdown\")",
    "                                .clickable(enabled = !busy && !session.waiting,",
    "                                    onClickLabel = if (session.paused) \"Wznów\" else \"Pauza\", onClick = pause),",
    "                                verticalAlignment = Alignment.CenterVertically,",
    "                                horizontalArrangement = Arrangement.spacedBy(6.dp)) {"
   ]
  },
  "E94": {
   "name": "WorkoutEngine.kt",
   "fn": "pause",
   "from": 92,
   "lines": [
    "    }",
    "",
    "    fun pause(s: WorkoutSession, mono: Long): WorkoutSession {",
    "        if (!s.active || s.waiting || s.awaitingStart) return s",
    "        return if (!s.paused) s.copy(paused = true, remainingMs = s.remaining(mono), deadlineMs = null,",
    "            elapsedBeforeMs = s.elapsed(mono), revision = s.revision + 1)",
    "        else s.copy(paused = false, deadlineMs = s.remainingMs?.let { mono + it }, remainingMs = null,",
    "            stageStartedMs = mono, revision = s.revision + 1)"
   ]
  },
  "W151": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 149,
   "lines": [
    "                    }",
    "                }",
    "                Row(Modifier.fillMaxWidth().padding(bottom = 6.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {",
    "                    if (warmup) WorkClock(time, Modifier.weight(1f), Crust)",
    "                    else Figures(time, Modifier.weight(1f).testTag(\"countdown\"), if (landscape) 32 else if (compact) 40 else 50, Crust, true)",
    "                    val stageTag = if (warmup) \"warmup\" else \"rest\"",
    "                    listOf(false, true).forEach { add ->",
    "                        Box(Modifier.size(48.dp).background(Crust.copy(alpha = .14f), RoundedCornerShape(12.dp))"
   ]
  },
  "E138": {
   "name": "WorkoutEngine.kt",
   "fn": "extendRest",
   "from": 136,
   "lines": [
    "    }",
    "",
    "    fun extendRest(s: WorkoutSession, mono: Long): WorkoutSession {",
    "        if (!s.active || s.current?.kind != StepKind.REST) return s",
    "        val updated = resizeCurrentRest(s, TIMER_STEP_SECONDS)",
    "        return restRemaining(updated, (s.remaining(mono) ?: 0) + TIMER_STEP_SECONDS * 1000L, mono)",
    "    }",
    ""
   ]
  },
  "E144": {
   "name": "WorkoutEngine.kt",
   "fn": "shortenRest",
   "from": 142,
   "lines": [
    "    }",
    "",
    "    fun shortenRest(s: WorkoutSession, wall: Long, mono: Long): WorkoutSession {",
    "        if (!s.active || s.current?.kind != StepKind.REST) return s",
    "        val left = ((s.remaining(mono) ?: 0) - TIMER_STEP_SECONDS * 1000L).coerceAtLeast(0)",
    "        return tick(restRemaining(resizeCurrentRest(s, -TIMER_STEP_SECONDS), left, mono), wall, mono)",
    "    }",
    ""
   ]
  },
  "W345": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 343,
   "lines": [
    "        }",
    "    }",
    "    if (editRest) {",
    "        val activeAfter = session.isExerciseRest(step)",
    "        val owner = if (!editAfter && activeAfter) nextExercise?.let { e ->",
    "            session.plan.linkedExercises(e).lastOrNull { it.sets > (next?.set ?: 0) } ?: e",
    "        } ?: exercise else exercise",
    "        val seconds = if (owner.entryId == exercise.entryId && editAfter == activeAfter) step.seconds"
   ]
  },
  "T46": {
   "name": "PreparationControls.kt",
   "fn": "WorkoutRestDialog",
   "from": 44,
   "lines": [
    "}",
    "",
    "@Composable fun WorkoutRestDialog(seconds: Int, busy: Boolean, onDismiss: () -> Unit, onSave: (Int) -> Unit,",
    "    exerciseName: String = \"\", betweenExercises: Boolean = false, tagPrefix: String = \"workout-rest\", duringWorkout: Boolean = true, onTypeChange: ((Boolean) -> Unit)? = null) {",
    "    var value by rememberSaveable(betweenExercises, exerciseName) { mutableStateOf(seconds.toString()) }",
    "    val parsed = value.toIntOrNull()?.takeIf { it in 0..3600 }",
    "    AlertDialog(onDismissRequest = onDismiss, title = { Text(if (betweenExercises) \"Przerwa między ćwiczeniami\" else \"Przerwa między seriami\") }, text = {",
    "        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {"
   ]
  },
  "R196": {
   "name": "WorkoutRepository.kt",
   "fn": "setRestDuration",
   "from": 194,
   "lines": [
    "",
    "    /** Commit the timer and this plan entry together; a timer transition cannot target another exercise. */",
    "    suspend fun setRestDuration(sessionId: String, stepId: String, seconds: Int, entryId: String? = null, betweenExercises: Boolean? = null) {",
    "        require(seconds in 0..3600)",
    "        ready.await()",
    "        mutex.withLock {",
    "            database.withTransaction {",
    "                val current = dao.session(sessionId)?.let { json.decodeFromString<WorkoutSession>(it.content) } ?: return@withTransaction"
   ]
  },
  "E151": {
   "name": "WorkoutEngine.kt",
   "fn": "setRestDuration",
   "from": 149,
   "lines": [
    "",
    "    /** Change only this exercise and this rest type, keeping step IDs and recorded results. */",
    "    fun setRestDuration(s: WorkoutSession, seconds: Int, wall: Long, mono: Long,",
    "        entryId: String? = s.current?.entryId, betweenExercises: Boolean = s.current?.let(s::isExerciseRest) == true): WorkoutSession {",
    "        require(seconds in 0..3600)",
    "        if (!s.active) return s",
    "        val current = s.current ?: return s",
    "        val owner = s.plan.exercises.firstOrNull { it.entryId == entryId } ?: return s"
   ]
  },
  "W318": {
   "name": "WorkoutScreen.kt",
   "fn": "adjust",
   "from": 316,
   "lines": [
    "                        session.awaitingStart -> if (warmup) \"Zacznij rozgrzewkę\" else \"Start\"",
    "                        warmup -> \"Zakończ rozgrzewkę\"",
    "                        rest -> if (session.waiting) \"Zacznij ćwiczenie\" else \"Zacznij serię ${(next?.set ?: 0) + 1} teraz\"",
    "                        exercise.mode == ExerciseMode.REPS -> \"Zapisz serię ${step.set + 1} · $reps powt.\"",
    "                        exercise.mode == ExerciseMode.TIME -> \"Zapisz czas\"",
    "                        else -> \"Wykonane\"",
    "                    }, fontSize = 16.sp, fontWeight = FontWeight.Bold, maxLines = 1)",
    "                    Icon(if (rest || session.awaitingStart) Icons.Rounded.PlayArrow else Icons.Rounded.Check, null, Modifier.padding(start = 6.dp).size(20.dp))"
   ]
  },
  "E82": {
   "name": "WorkoutEngine.kt",
   "fn": "complete",
   "from": 80,
   "lines": [
    "    fun complete(s: WorkoutSession, wall: Long, mono: Long, reps: Int? = null, seconds: Int? = null, omit: Boolean = false): WorkoutSession {",
    "        if (!s.active || s.paused || (s.awaitingStart && !omit)) return s",
    "        val step = s.current ?: return s",
    "        if (step.kind == StepKind.REST) return enter(s, s.index + 1, wall, mono)",
    "        val exercise = s.exercise() ?: return s",
    "        require(reps == null || reps in 0..999)",
    "        require(seconds == null || seconds in 0..86400)",
    "        val actualSeconds = if (exercise.mode == ExerciseMode.TIME && !omit) seconds ?: (s.elapsed(mono) / 1000).toInt().coerceAtMost(step.seconds) else null"
   ]
  },
  "S106": {
   "name": "WorkoutService.kt",
   "fn": "onStartCommand",
   "from": 104,
   "lines": [
    "                when (intent.action) {",
    "                    START_TIMER -> WorkoutEngine.startTimer(session, SystemClock.elapsedRealtime())",
    "                    PAUSE -> WorkoutEngine.pause(session, SystemClock.elapsedRealtime())",
    "                    NEXT -> if (session.current?.kind == StepKind.REST) WorkoutEngine.complete(session, System.currentTimeMillis(), SystemClock.elapsedRealtime()) else session",
    "                    else -> session",
    "                }",
    "            }",
    "        }"
   ]
  },
  "I33": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 31,
   "lines": [
    "import com.example.gymtracker.domain.*",
    "",
    "@Composable fun HistoryScreen(history: List<WorkoutSession>, preparedWeights: Map<String, PreparedWeight>, onSession: (WorkoutSession) -> Unit) {",
    "    var tab by rememberSaveable { mutableIntStateOf(0) }",
    "    var fullPreview by rememberSaveable(history.firstOrNull()?.id) { mutableStateOf(false) }",
    "    var selected by rememberSaveable { mutableStateOf<String?>(null) }",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {",
    "        PageHeader(\"Historia\")"
   ]
  },
  "I54": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 52,
   "lines": [
    "            val missing = total - recorded",
    "            HorizontalDivider(color = CardColor)",
    "            Row(Modifier.fillMaxWidth().background(if (index == 0) Mantle else Ink).clickable { onSession(session) }",
    "                .heightIn(min = if (index == 0) 44.dp else 40.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {",
    "                Figures(dateText(session.startedAt, \"dd.MM\"), Modifier.width(56.dp), 13, Muted)",
    "                Column(Modifier.weight(1f).padding(vertical = 4.dp)) {",
    "                    Text(session.plan.name, fontWeight = FontWeight.Bold, fontSize = 16.sp)",
    "                    Figures(if (missing > 0) \"$missing bez wyniku\" else setCountText(total), size = 12, color = if (missing > 0) Warning else Muted)"
   ]
  },
  "I72": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 70,
   "lines": [
    "                    Figures(\"${gains}× progres\", size = 12, color = Success, bold = true)",
    "                }",
    "                val preview = if (fullPreview) session.plan.exercises else session.plan.exercises.filter { !it.isWarmup && it.mode != ExerciseMode.NOTE }.take(5)",
    "                preview.forEach { e ->",
    "                    HorizontalDivider(color = CardColor)",
    "                    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {",
    "                        Column(Modifier.weight(1f)) {",
    "                            Text(e.name, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)"
   ]
  },
  "I89": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 87,
   "lines": [
    "            }",
    "        } else {",
    "            val exercises = history.flatMap { it.plan.exercises }.distinctBy { it.exerciseId }.filter { it.mode != ExerciseMode.NOTE && !it.isWarmup }",
    "            exercises.forEach { e ->",
    "                val sessions = history.filter { s -> s.plan.exercises.any { it.exerciseId == e.exerciseId && it.mode == e.mode } }",
    "                val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])",
    "                Panel(Modifier.fillMaxWidth().clickable { selected = if (selected == e.exerciseId) null else e.exerciseId }) {",
    "                    Row(verticalAlignment = Alignment.CenterVertically) {"
   ]
  },
  "I103": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 101,
   "lines": [
    "                    }",
    "                    if (selected == e.exerciseId) sessions.forEach { s ->",
    "                        val entry = s.plan.exercises.first { it.exerciseId == e.exerciseId && it.mode == e.mode }",
    "                        Figures(dateText(s.startedAt) + \"  ↗\", Modifier.clickable { onSession(s) }.padding(vertical = 4.dp), color = Info)",
    "                        Text(seriesSummary(s, entry), fontFamily = FontFamily.Monospace, color = Muted)",
    "                    }",
    "                }",
    "            }"
   ]
  },
  "I124": {
   "name": "HistoryScreens.kt",
   "fn": "trend",
   "from": 122,
   "lines": [
    "}",
    "",
    "private fun trend(e: Exercise, history: List<WorkoutSession>): List<Float> = history.sortedBy { it.startedAt }.mapNotNull { s ->",
    "    val ids = s.plan.exercises.filter { it.exerciseId == e.exerciseId && it.mode == e.mode }.map { it.entryId }.toSet()",
    "    s.steps.filter { it.entryId in ids }.mapNotNull { s.results[it.id] }.filter { it.status == ResultStatus.RECORDED }",
    "        .mapNotNull { if (e.weighted) it.weightGrams?.div(1000f) else if (e.mode == ExerciseMode.TIME) it.seconds?.toFloat() else it.reps?.toFloat() }.maxOrNull()",
    "}",
    ""
   ]
  },
  "I166": {
   "name": "HistoryScreens.kt",
   "fn": "SessionDetailScreen",
   "from": 164,
   "lines": [
    "                    Spacer(Modifier.width(34.dp))",
    "                }",
    "                steps.forEach { step ->",
    "                    val r = session.results[step.id]",
    "                    val editable = !session.active || r != null",
    "                    HorizontalDivider(color = CardColor)",
    "                    Row(Modifier.fillMaxWidth().clickable(enabled = editable) { editing = step }.heightIn(min = 44.dp)",
    "                        .padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {"
   ]
  },
  "W439": {
   "name": "WorkoutScreen.kt",
   "fn": "ResultDialog",
   "from": 437,
   "lines": [
    "}",
    "",
    "@Composable fun ResultDialog(exercise: Exercise, initial: SetResult?, onDismiss: () -> Unit, onSave: (Int?, Int?, Int?) -> Unit) {",
    "    var amount by rememberSaveable { mutableStateOf((if (exercise.mode == ExerciseMode.TIME) initial?.seconds else initial?.reps)?.toString() ?: \"\") }",
    "    var weight by rememberSaveable { mutableStateOf(kilograms(initial?.weightGrams ?: exercise.weightGrams)) }",
    "    val value = amount.toIntOrNull()",
    "    val validAmount = amount.isBlank() || value?.let { it in 0..(if (exercise.mode == ExerciseMode.TIME) 86400 else 999) } == true",
    "    val grams = parseKilograms(weight)"
   ]
  },
  "E324": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 322,
   "lines": [
    "    }",
    "",
    "    fun suggest(entry: Exercise, history: List<WorkoutSession>, preparedWeight: PreparedWeight? = null): Suggestion {",
    "        val previousSession = history.filter { !it.active }.sortedByDescending { it.startedAt }.firstOrNull { session ->",
    "            session.plan.exercises.any { it.exerciseId == entry.exerciseId && it.mode == entry.mode } && session.steps.any { step ->",
    "                step.kind == StepKind.WORK && session.exercise(step)?.exerciseId == entry.exerciseId &&",
    "                    session.results[step.id]?.status != ResultStatus.SKIPPED",
    "            }"
   ]
  },
  "I182": {
   "name": "HistoryScreens.kt",
   "fn": "SessionDetailScreen",
   "from": 180,
   "lines": [
    "                if (!session.active && Progression.achieved(session, e)) Figures(\"Cel osiągnięty · +${kilograms(e.incrementGrams)} kg\",",
    "                    Modifier.padding(horizontal = 16.dp, vertical = 6.dp), 13, Success, true)",
    "                if (e.mode == ExerciseMode.TIME && steps.any { session.results[it.id]?.status == ResultStatus.RECORDED }) {",
    "                    val increased = e.entryId in session.timeIncreases",
    "                    TextButton({ onChange { WorkoutEngine.toggleTimeIncrease(it, e.entryId) } }, modifier = Modifier.padding(horizontal = 8.dp)) {",
    "                        Text(if (increased) \"✓ +${e.incrementSeconds} s na następny · cofnij\" else \"+${e.incrementSeconds} s na następny trening\")",
    "                    }",
    "                }"
   ]
  },
  "E308": {
   "name": "WorkoutEngine.kt",
   "fn": "toggleTimeIncrease",
   "from": 306,
   "lines": [
    "    }",
    "",
    "    fun toggleTimeIncrease(s: WorkoutSession, entryId: String): WorkoutSession = s.copy(",
    "        timeIncreases = if (entryId in s.timeIncreases) s.timeIncreases - entryId else s.timeIncreases + entryId,",
    "        revision = s.revision + 1,",
    "    )",
    "}",
    ""
   ]
  },
  "E335": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 333,
   "lines": [
    "        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.startingWeight",
    "        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt",
    "        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS",
    "        val editedTime = entry.secondsEditedAt > previousSession.startedAt",
    "        val timeIncrease = old.entryId in previousSession.timeIncreases && entry.mode == ExerciseMode.TIME && !editedTime",
    "        return Suggestion(",
    "            weightGrams = if (!entry.weighted) null else if (manuallyPrepared) preparedWeight!!.weightGrams else lastWeight?.let { it + if (increase) entry.incrementGrams else 0 },",
    "            seconds = if (entry.mode == ExerciseMode.TIME && !editedTime) old.seconds + if (timeIncrease) old.incrementSeconds else 0 else entry.seconds,"
   ]
  },
  "M16": {
   "name": "Models.kt",
   "fn": "Exercise",
   "from": 14,
   "lines": [
    "",
    "@Serializable",
    "data class Exercise(",
    "    val entryId: String = newId(),",
    "    val exerciseId: String = newId(),",
    "    val name: String = \"Nowe ćwiczenie\",",
    "    val mode: ExerciseMode = ExerciseMode.REPS,",
    "    val sets: Int = 3,"
   ]
  },
  "I205": {
   "name": "HistoryScreens.kt",
   "fn": "SettingsScreen",
   "from": 203,
   "lines": [
    "        PageHeader(\"Ustawienia\")",
    "        Panel(Modifier.fillMaxWidth()) {",
    "            SettingRow(\"Dźwięk\", \"Dzwonek między seriami, przy przerwach i po odliczaniu\", preferences.sound) { onChange(preferences.copy(sound = it)) }",
    "            SettingRow(\"Lektor\", \"Polska nazwa ćwiczenia, seria i strona\", preferences.voice) { onChange(preferences.copy(voice = it)) }",
    "            if (preferences.voice) NarratorControls()",
    "            SettingRow(\"Wibracja\", \"Dwa krótkie sygnały między etapami\", preferences.vibration) { onChange(preferences.copy(vibration = it)) }",
    "            SettingRow(\"Włączony ekran\", \"Podczas aktywnego treningu\", preferences.keepScreenOn) { onChange(preferences.copy(keepScreenOn = it)) }",
    "        }"
   ]
  },
  "S133": {
   "name": "WorkoutService.kt",
   "fn": "signal",
   "from": 131,
   "lines": [
    "        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)",
    "",
    "    private fun signal(settings: AppPreferences, rest: Boolean, vibrate: Boolean = true) {",
    "        releaseBell()",
    "        if (settings.sound) runCatching {",
    "            val attributes = AudioAttributes.Builder()",
    "                .setUsage(AudioAttributes.USAGE_MEDIA)",
    "                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)"
   ]
  },
  "B19": {
   "name": "WorkoutSignals.kt",
   "fn": "shouldSignal",
   "from": 17,
   "lines": [
    "        s.current?.kind == StepKind.WORK && s.exercise()?.mode == ExerciseMode.REPS",
    "",
    "    fun shouldSignal(previous: WorkoutSession?, current: WorkoutSession?): Boolean {",
    "        if (current == null) return previous?.active == true",
    "        if (previous?.id != current.id) return current.active && !current.paused && (!current.waiting || needsReminder(current))",
    "        if (previous.active && !current.active) return true",
    "        if (!current.active) return false",
    "        return previous.index != current.index || (!previous.waiting && current.waiting)"
   ]
  },
  "S58": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 56,
   "lines": [
    "            }",
    "        }",
    "        scope.launch {",
    "            combine(app.repository.state, app.preferences.state) { data, prefs ->",
    "                data.active?.takeIf { prefs.sound && WorkoutSignals.needsReminder(it) }?.let { it.id to it.current!!.id }",
    "            }.distinctUntilChanged().collectLatest { key ->",
    "                if (key != null) while (isActive) {",
    "                    delay(WorkoutSignals.REMINDER_MS)"
   ]
  },
  "B16": {
   "name": "WorkoutSignals.kt",
   "fn": "needsReminder",
   "from": 14,
   "lines": [
    "    const val REMINDER_MS = 10_000L",
    "",
    "    fun needsReminder(s: WorkoutSession?): Boolean = s != null && s.active && s.waiting && !s.paused &&",
    "        s.current?.kind == StepKind.WORK && s.exercise()?.mode == ExerciseMode.REPS",
    "",
    "    fun shouldSignal(previous: WorkoutSession?, current: WorkoutSession?): Boolean {",
    "        if (current == null) return previous?.active == true",
    "        if (previous?.id != current.id) return current.active && !current.paused && (!current.waiting || needsReminder(current))"
   ]
  },
  "B5": {
   "name": "WorkoutSignals.kt",
   "fn": "announcement",
   "from": 3,
   "lines": [
    "/** One cue for each stage entry, confirmed timer expiry, or workout completion. */",
    "object WorkoutSignals {",
    "    fun announcement(previous: WorkoutSession?, current: WorkoutSession?): String? {",
    "        if (current == null || !current.active || current.paused || current.waiting) return null",
    "        val step = current.current?.takeIf { it.kind == StepKind.WORK } ?: return null",
    "        if (previous?.id == current.id && previous.index == current.index) return null",
    "        val exercise = current.exercise() ?: return null",
    "        val side = when (step.side) { Side.LEFT -> \" Lewa strona.\"; Side.RIGHT -> \" Prawa strona.\"; Side.BOTH -> \"\" }"
   ]
  },
  "S154": {
   "name": "WorkoutService.kt",
   "fn": "announce",
   "from": 152,
   "lines": [
    "        }",
    "    }",
    "    private fun announce(text: String, session: WorkoutSession, afterBell: Boolean) {",
    "        narration?.cancel()",
    "        val voice = speaker ?: WorkoutSpeaker(this).also { speaker = it }",
    "        narration = scope.launch {",
    "            if (afterBell) delay(1250)",
    "            val active = app.repository.state.value.active"
   ]
  },
  "V123": {
   "name": "WorkoutSpeaker.kt",
   "fn": "speak",
   "from": 121,
   "lines": [
    "    }",
    "",
    "    fun speak(text: String) {",
    "        if (closed || text.isBlank()) return",
    "        pending = text",
    "        if (!initialized) {",
    "            if (mutableState.value != SpeechState.INITIALIZING) retry()",
    "            return"
   ]
  },
  "N26": {
   "name": "NarratorControls.kt",
   "fn": "NarratorControls",
   "from": 24,
   "lines": [
    "    val speaker = remember(context) { WorkoutSpeaker(context, notifyErrors = false) }",
    "    val state by speaker.state.collectAsState()",
    "    DisposableEffect(speaker, owner) {",
    "        val observer = LifecycleEventObserver { _, event -> if (event == Lifecycle.Event.ON_RESUME) speaker.retry() }",
    "        owner.lifecycle.addObserver(observer)",
    "        onDispose { owner.lifecycle.removeObserver(observer); speaker.close() }",
    "    }",
    "    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(8.dp)) {"
   ]
  },
  "N34": {
   "name": "NarratorControls.kt",
   "fn": "NarratorControls",
   "from": 32,
   "lines": [
    "        Text(state.message, color = if (state in listOf(SpeechState.MISSING_VOICE, SpeechState.ENGINE_ERROR, SpeechState.PLAYBACK_ERROR)) Warning else Muted,",
    "            style = MaterialTheme.typography.bodyMedium)",
    "        OutlinedButton(onClick = {",
    "            speaker.retry()",
    "            speaker.speak(\"Teraz: przysiad. Seria pierwsza z trzech. Lewa strona.\")",
    "        }, enabled = state != SpeechState.INITIALIZING && state != SpeechState.SPEAKING) {",
    "            Icon(Icons.AutoMirrored.Rounded.VolumeUp, null, Modifier.size(18.dp))",
    "            Text(\"Sprawdź lektora\", Modifier.padding(start = 8.dp))"
   ]
  },
  "N42": {
   "name": "NarratorControls.kt",
   "fn": "NarratorControls",
   "from": 40,
   "lines": [
    "        }",
    "        Text(\"Głośność lektora regulujesz głośnością multimediów.\", color = Muted, style = MaterialTheme.typography.bodySmall)",
    "        TextButton(onClick = {",
    "            val intents = listOf(",
    "                Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA).apply { speaker.enginePackage?.let { setPackage(it) } },",
    "                Intent(\"com.android.settings.TTS_SETTINGS\"),",
    "                Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS),",
    "            )"
   ]
  },
  "V90": {
   "name": "WorkoutSpeaker.kt",
   "fn": "configureVoice",
   "from": 88,
   "lines": [
    "    }",
    "",
    "    private fun configureVoice(): Boolean = runCatching {",
    "        val tts = engine ?: return@runCatching false",
    "        // setLanguage also initializes language data in engines that load voices lazily.",
    "        val language = tts.setLanguage(Locale.forLanguageTag(\"pl-PL\"))",
    "        val voices = (tts.voices.orEmpty() + listOfNotNull(tts.voice)).distinctBy { it.name }",
    "            .filter { it.locale.language == \"pl\" && !it.isNetworkConnectionRequired &&"
   ]
  },
  "I208": {
   "name": "HistoryScreens.kt",
   "fn": "SettingsScreen",
   "from": 206,
   "lines": [
    "            SettingRow(\"Lektor\", \"Polska nazwa ćwiczenia, seria i strona\", preferences.voice) { onChange(preferences.copy(voice = it)) }",
    "            if (preferences.voice) NarratorControls()",
    "            SettingRow(\"Wibracja\", \"Dwa krótkie sygnały między etapami\", preferences.vibration) { onChange(preferences.copy(vibration = it)) }",
    "            SettingRow(\"Włączony ekran\", \"Podczas aktywnego treningu\", preferences.keepScreenOn) { onChange(preferences.copy(keepScreenOn = it)) }",
    "        }",
    "        Panel(Modifier.fillMaxWidth()) {",
    "            Eyebrow(\"Przerwy\", Info)",
    "            Text(\"Ustawisz je osobno przy każdym ćwiczeniu przed treningiem lub w edytorze planu: między seriami i przed następnym ćwiczeniem.\", color = Muted)"
   ]
  },
  "S149": {
   "name": "WorkoutService.kt",
   "fn": "signal",
   "from": 147,
   "lines": [
    "        }.onFailure { releaseBell() }",
    "        if (vibrate && settings.vibration) {",
    "            @Suppress(\"DEPRECATION\") val vibrator = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator",
    "            if (Build.VERSION.SDK_INT >= 26) vibrator.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 180, 100, 180), -1))",
    "            else { @Suppress(\"DEPRECATION\") vibrator.vibrate(300) }",
    "        }",
    "    }",
    "    private fun announce(text: String, session: WorkoutSession, afterBell: Boolean) {"
   ]
  },
  "A73": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 71,
   "lines": [
    "        fun back() { page = when (page) { \"setup\", \"editor\" -> if (planId == null) \"plans\" else \"plan\"; \"detail\" -> \"history\"; else -> \"plans\" } }",
    "        BackHandler(page !in listOf(\"plans\", \"workout\")) { back() }",
    "        DisposableEffect(data.active?.id, settings.keepScreenOn) {",
    "            if (data.active != null && settings.keepScreenOn) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)",
    "            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)",
    "            onDispose { window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) }",
    "        }",
    "        LaunchedEffect(Unit) {"
   ]
  },
  "I209": {
   "name": "HistoryScreens.kt",
   "fn": "SettingsScreen",
   "from": 207,
   "lines": [
    "            if (preferences.voice) NarratorControls()",
    "            SettingRow(\"Wibracja\", \"Dwa krótkie sygnały między etapami\", preferences.vibration) { onChange(preferences.copy(vibration = it)) }",
    "            SettingRow(\"Włączony ekran\", \"Podczas aktywnego treningu\", preferences.keepScreenOn) { onChange(preferences.copy(keepScreenOn = it)) }",
    "        }",
    "        Panel(Modifier.fillMaxWidth()) {",
    "            Eyebrow(\"Przerwy\", Info)",
    "            Text(\"Ustawisz je osobno przy każdym ćwiczeniu przed treningiem lub w edytorze planu: między seriami i przed następnym ćwiczeniem.\", color = Muted)",
    "        }"
   ]
  },
  "S99": {
   "name": "WorkoutService.kt",
   "fn": "onStartCommand",
   "from": 97,
   "lines": [
    "    }",
    "",
    "    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {",
    "        val id = intent?.getStringExtra(\"session\")",
    "        val revision = intent?.getLongExtra(\"revision\", -1)",
    "        if (id != null && revision != null && revision >= 0) scope.launch {",
    "            app.repository.change(id, revision) { session ->",
    "                when (intent.action) {"
   ]
  },
  "S115": {
   "name": "WorkoutService.kt",
   "fn": "notification",
   "from": 113,
   "lines": [
    "    }",
    "",
    "    private fun notification(s: WorkoutSession?): Notification {",
    "        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)",
    "        val step = s?.current",
    "        val title = when { s == null -> \"Przygotowanie treningu\"; s.paused -> \"Trening wstrzymany\"; step?.kind == StepKind.REST -> \"Odpoczynek\"; else -> s.exercise()?.name ?: \"Trening\" }",
    "        val time = s?.remaining(SystemClock.elapsedRealtime())?.let { clockText((it + 999) / 1000) }",
    "        val text = if (s?.waiting == true) \"Czas minął · potwierdź w aplikacji\" else listOfNotNull(time, s?.plan?.name).joinToString(\" · \")"
   ]
  },
  "A62": {
   "name": "MainActivity.kt",
   "fn": "startWorkout",
   "from": 60,
   "lines": [
    "                val session = app.repository.start(prepared)",
    "                sessionId = session.id",
    "                if (Build.VERSION.SDK_INT >= 33) permission.launch(Manifest.permission.POST_NOTIFICATIONS)",
    "                WorkoutService.start(this@MainActivity)",
    "                page = \"workout\"",
    "            }",
    "        }",
    "        fun openWorkout(prepared: WorkoutPlan) {"
   ]
  },
  "S72": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 70,
   "lines": [
    "            }",
    "        }",
    "        scope.launch {",
    "            val data = app.repository.state.first { it.loaded || it.error != null }",
    "            if (data.error != null) { stopSelf(); return@launch }",
    "            while (isActive) {",
    "                val before = app.repository.state.value.active",
    "                if (before == null) { delay(200); continue }"
   ]
  },
  "S84": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 82,
   "lines": [
    "                }",
    "                val session = if (expired) app.repository.active() else app.repository.state.value.active",
    "                val needsLock = session?.let { (!it.paused && !it.waiting && it.deadlineMs != null) || (app.preferences.state.value.sound && WorkoutSignals.needsReminder(it)) } == true",
    "                if (needsLock && wakeLock?.isHeld != true) {",
    "                    wakeLock = getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, \"GymTracker:interval\").apply { acquire(86_410_000L) }",
    "                } else if (!needsLock) releaseWakeLock()",
    "                if (session == null) { delay(200); continue }",
    "                val key = \"${session.id}:${session.revision}:${session.remaining(now)?.div(1000)}\""
   ]
  },
  "X4": {
   "name": "AndroidManifest.xml",
   "fn": "AndroidManifest.xml",
   "from": 2,
   "lines": [
    "<manifest xmlns:android=\"http://schemas.android.com/apk/res/android\">",
    "    <uses-permission android:name=\"android.permission.FOREGROUND_SERVICE\" />",
    "    <uses-permission android:name=\"android.permission.FOREGROUND_SERVICE_SPECIAL_USE\" />",
    "    <uses-permission android:name=\"android.permission.POST_NOTIFICATIONS\" />",
    "    <uses-permission android:name=\"android.permission.WAKE_LOCK\" />",
    "    <uses-permission android:name=\"android.permission.VIBRATE\" />",
    "    <queries>",
    "        <intent><action android:name=\"android.intent.action.TTS_SERVICE\" /></intent>"
   ]
  },
  "I215": {
   "name": "HistoryScreens.kt",
   "fn": "SettingsScreen",
   "from": 213,
   "lines": [
    "            Text(\"Ustawisz je osobno przy każdym ćwiczeniu przed treningiem lub w edytorze planu: między seriami i przed następnym ćwiczeniem.\", color = Muted)",
    "        }",
    "        Panel(Modifier.fillMaxWidth()) { Eyebrow(\"Plan tygodnia\", Info); Text(weeklyNote, color = Muted) }",
    "        Panel(Modifier.fillMaxWidth()) {",
    "            Eyebrow(\"Zapis na telefonie\", Accent)",
    "            Text(\"Plany, historia i aktywny trening zapisują się lokalnie. Dźwięk respektuje ustawienia telefonu. Po restarcie telefonu trening wraca w pauzie.\", color = Muted)",
    "            Text(\"INTERWAŁ · demo 0.1.1\", color = Muted, fontSize = 12.sp)",
    "        }"
   ]
  },
  "R124": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 122,
   "lines": [
    "                combine(dao.plans(), dao.sessions(), dao.preparedWeights()) { plans, sessions, weights ->",
    "                    AppData(plans.map { json.decodeFromString<WorkoutPlan>(it.content) },",
    "                        sessions.map { json.decodeFromString<WorkoutSession>(it.content) }, loaded = true, weeklyNote = seed.weeklyNote,",
    "                        preparedWeights = weights.associate { it.key.removePrefix(\"prepared-weight:\") to json.decodeFromString<PreparedWeight>(it.value) })",
    "                }.collect { mutable.value = it }",
    "            } catch (e: Exception) {",
    "                if (e is CancellationException) throw e",
    "                mutable.value = AppData(error = \"Nie udało się otworzyć danych: ${e.localizedMessage}\")"
   ]
  },
  "Z3": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 1,
   "lines": [
    "{",
    "  \"schemaVersion\": 1,",
    "  \"weeklyNote\": \"Środa: masaż / wolne. Czwartek i niedziela: bieganie według samopoczucia — jeden trening szybszy, drugi spokojniejszy i dłuższy. Jeśli masaż wypada innego dnia, przesuń trening. W trudnym tygodniu można pominąć jedno bieganie.\",",
    "  \"plans\": [",
    "    {",
    "      \"id\": \"fe90c360-a2ea-5b9f-9765-e3555b3c6681\",",
    "      \"name\": \"GÓRA A\",",
    "      \"subtitle\": \"Poniedziałek · siła i objętość\","
   ]
  },
  "R73": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 71,
   "lines": [
    "        scope.launch {",
    "            try {",
    "                val seed = json.decodeFromString<SeedPlans>(context.assets.open(\"starter-plans.json\").bufferedReader().use { it.readText() })",
    "                database.withTransaction {",
    "                    if (dao.metadata(\"starter-v1\") == null) {",
    "                        seed.plans.forEachIndexed { index, plan -> dao.putPlan(PlanRow(plan.id, json.encodeToString(plan), index.toLong())) }",
    "                        dao.putMetadata(MetadataRow(\"starter-v1\", \"imported\"))",
    "                    }"
   ]
  },
  "Z4": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 2,
   "lines": [
    "  \"schemaVersion\": 1,",
    "  \"weeklyNote\": \"Środa: masaż / wolne. Czwartek i niedziela: bieganie według samopoczucia — jeden trening szybszy, drugi spokojniejszy i dłuższy. Jeśli masaż wypada innego dnia, przesuń trening. W trudnym tygodniu można pominąć jedno bieganie.\",",
    "  \"plans\": [",
    "    {",
    "      \"id\": \"fe90c360-a2ea-5b9f-9765-e3555b3c6681\",",
    "      \"name\": \"GÓRA A\",",
    "      \"subtitle\": \"Poniedziałek · siła i objętość\",",
    "      \"note\": \"\","
   ]
  },
  "R81": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 79,
   "lines": [
    "                    // Apply the agreed rest schedule once to existing starter plans as well.",
    "                    // Match stable IDs; preserve user exercises, plan order and session snapshots.",
    "                    if (dao.metadata(\"starter-rests-v2\") == null) {",
    "                        seed.plans.forEach { template ->",
    "                            val row = dao.plan(template.id) ?: return@forEach",
    "                            val saved = json.decodeFromString<WorkoutPlan>(row.content)",
    "                            val defaults = template.exercises.associateBy { it.entryId }",
    "                            val updated = saved.copy(exercises = saved.exercises.map { exercise ->"
   ]
  },
  "R95": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 93,
   "lines": [
    "                        dao.putMetadata(MetadataRow(\"starter-rests-v2\", \"imported\"))",
    "                    }",
    "                    if (dao.metadata(\"starter-exercise-loads\") == null) {",
    "                        for (template in seed.plans) {",
    "                            val row = dao.plan(template.id) ?: continue",
    "                            val saved = json.decodeFromString<WorkoutPlan>(row.content)",
    "                            val defaults = template.exercises.associateBy { it.entryId }",
    "                            val updated = saved.copy(exercises = saved.exercises.map { e ->"
   ]
  },
  "R15": {
   "name": "WorkoutRepository.kt",
   "fn": "PlanRow",
   "from": 13,
   "lines": [
    "import kotlinx.serialization.json.Json",
    "",
    "@Entity(tableName = \"plans\") data class PlanRow(@PrimaryKey val id: String, val content: String, val updatedAt: Long)",
    "@Entity(tableName = \"sessions\") data class SessionRow(@PrimaryKey val id: String, val content: String, val startedAt: Long, val finishedAt: Long?)",
    "@Entity(tableName = \"metadata\") data class MetadataRow(@PrimaryKey val key: String, val value: String)",
    "",
    "@Dao interface WorkoutDao {",
    "    @Query(\"SELECT * FROM plans ORDER BY updatedAt, id\") fun plans(): Flow<List<PlanRow>>"
   ]
  },
  "R122": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 120,
   "lines": [
    "                }",
    "                ready.complete(Unit)",
    "                combine(dao.plans(), dao.sessions(), dao.preparedWeights()) { plans, sessions, weights ->",
    "                    AppData(plans.map { json.decodeFromString<WorkoutPlan>(it.content) },",
    "                        sessions.map { json.decodeFromString<WorkoutSession>(it.content) }, loaded = true, weeklyNote = seed.weeklyNote,",
    "                        preparedWeights = weights.associate { it.key.removePrefix(\"prepared-weight:\") to json.decodeFromString<PreparedWeight>(it.value) })",
    "                }.collect { mutable.value = it }",
    "            } catch (e: Exception) {"
   ]
  },
  "P13": {
   "name": "Preferences.kt",
   "fn": "Preferences",
   "from": 11,
   "lines": [
    "private val Context.settingsStore by preferencesDataStore(\"preferences\")",
    "data class AppPreferences(val sound: Boolean = true, val vibration: Boolean = true, val keepScreenOn: Boolean = true, val voice: Boolean = true)",
    "class Preferences(context: Context, scope: CoroutineScope, private val store: DataStore<androidx.datastore.preferences.core.Preferences> = context.settingsStore) {",
    "    private val sound = booleanPreferencesKey(\"sound\")",
    "    private val vibration = booleanPreferencesKey(\"vibration\")",
    "    private val voice = booleanPreferencesKey(\"voice\")",
    "    private val screen = booleanPreferencesKey(\"screen\")",
    "    val state = store.data.catch { if (it is IOException) emit(emptyPreferences()) else throw it }.map {"
   ]
  },
  "E32": {
   "name": "WorkoutEngine.kt",
   "fn": "start",
   "from": 30,
   "lines": [
    "    }",
    "",
    "    fun start(plan: WorkoutPlan, wall: Long, mono: Long, boot: String): WorkoutSession {",
    "        require(plan.exercises.isNotEmpty())",
    "        require(plan.exercises.all { it.sets > 0 })",
    "        val ready = plan.copy(exercises = plan.exercises.map { it.copy(weightGrams = it.startingWeight) })",
    "        val session = WorkoutSession(plan = ready, startedAt = wall, steps = compile(ready), bootId = boot)",
    "        return enter(session, 0, wall, mono)"
   ]
  },
  "A119": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 117,
   "lines": [
    "                        \"editor\" -> editingPlan?.let { EditorScreen(it, onBack = ::back, onSave = { updated -> run { app.repository.savePlan(updated); planId = updated.id; page = \"plan\" } }, busy = busy) }",
    "                        \"workout\" -> data.active?.let { session -> WorkoutScreen(session, data.history, busy,",
    "                            onChange = { transform -> run { app.repository.change(session.id, session.revision, transform) } },",
    "                            onHistory = { sessionId = session.id; page = \"detail\" },",
    "                            onRestDuration = { owner, after, seconds -> run {",
    "                                session.current?.let { app.repository.setRestDuration(session.id, it.id, seconds, owner, after) }",
    "                            } }) } ?: EmptyWorkout { page = \"plans\" }",
    "                        \"history\" -> HistoryScreen(data.history, data.preparedWeights, onSession = { sessionId = it.id; page = \"detail\" })"
   ]
  },
  "A127": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 125,
   "lines": [
    "                        \"detail\" -> data.sessions.find { it.id == sessionId }?.let { session -> SessionDetailScreen(session, data.history,",
    "                            onBack = { page = if (session.active) \"workout\" else \"history\" },",
    "                            onChange = { transform -> run { app.repository.change(session.id, null, transform) } }) } ?: Text(\"Nie znaleziono treningu\")",
    "                        \"settings\" -> SettingsScreen(settings, data.weeklyNote, onChange = { run { app.preferences.update(it) } })",
    "                    }",
    "                }",
    "            }",
    "        }"
   ]
  },
  "S103": {
   "name": "WorkoutService.kt",
   "fn": "onStartCommand",
   "from": 101,
   "lines": [
    "        val revision = intent?.getLongExtra(\"revision\", -1)",
    "        if (id != null && revision != null && revision >= 0) scope.launch {",
    "            app.repository.change(id, revision) { session ->",
    "                when (intent.action) {",
    "                    START_TIMER -> WorkoutEngine.startTimer(session, SystemClock.elapsedRealtime())",
    "                    PAUSE -> WorkoutEngine.pause(session, SystemClock.elapsedRealtime())",
    "                    NEXT -> if (session.current?.kind == StepKind.REST) WorkoutEngine.complete(session, System.currentTimeMillis(), SystemClock.elapsedRealtime()) else session",
    "                    else -> session"
   ]
  },
  "R115": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 113,
   "lines": [
    "                        dao.putMetadata(MetadataRow(\"starter-exercise-loads\", \"imported\"))",
    "                    }",
    "                    dao.active()?.let { row ->",
    "                        val old = json.decodeFromString<WorkoutSession>(row.content)",
    "                        val recovered = WorkoutEngine.recover(old, SystemClock.elapsedRealtime(), boot)",
    "                        if (recovered != old) put(recovered)",
    "                    }",
    "                }"
   ]
  },
  "E102": {
   "name": "WorkoutEngine.kt",
   "fn": "recover",
   "from": 100,
   "lines": [
    "    }",
    "",
    "    fun recover(s: WorkoutSession, mono: Long, boot: String): WorkoutSession {",
    "        if (!s.active) return s",
    "        val steps = s.steps.map { step ->",
    "            if (step.kind == StepKind.WORK && step.transition == Transition.CONFIRM && s.exercise(step)?.isWarmup == true) {",
    "                step.copy(transition = Transition.AUTO)",
    "            } else step"
   ]
  },
  "E218": {
   "name": "WorkoutEngine.kt",
   "fn": "stepHistory",
   "from": 216,
   "lines": [
    "",
    "    // Migrate older sessions from their work visits, including only rests actually reached.",
    "    private fun stepHistory(s: WorkoutSession): List<Int> = s.previousStepIndices ?: buildList {",
    "        val work = workHistory(s)",
    "        work.forEachIndexed { visit, index ->",
    "            add(index)",
    "            if (s.results[s.steps[index].id]?.status != ResultStatus.SKIPPED) {",
    "                val next = work.getOrNull(visit + 1) ?: s.index"
   ]
  },
  "R68": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 66,
   "lines": [
    "    private val mutable = MutableStateFlow(AppData())",
    "    override val state = mutable.asStateFlow()",
    "    private val boot: String get() = Settings.Global.getInt(context.contentResolver, Settings.Global.BOOT_COUNT, 0).toString()",
    "",
    "    init {",
    "        scope.launch {",
    "            try {",
    "                val seed = json.decodeFromString<SeedPlans>(context.assets.open(\"starter-plans.json\").bufferedReader().use { it.readText() })"
   ]
  },
  "E118": {
   "name": "WorkoutEngine.kt",
   "fn": "recover",
   "from": 116,
   "lines": [
    "                remainingMs = if (waitingWarmup) null else s.remainingMs, revision = s.revision + 1)",
    "        }",
    "        return s.copy(steps = steps, paused = !s.awaitingStart || readyWarmup, awaitingStart = s.awaitingStart && !readyWarmup, waiting = false, deadlineMs = null,",
    "            remainingMs = s.current?.seconds?.takeIf { it > 0 }?.times(1000L),",
    "            stageStartedMs = mono, elapsedBeforeMs = 0, bootId = boot, revision = s.revision + 1)",
    "    }",
    "",
    "    /** Adjust only the current warm-up, retaining elapsed time and the manual start or pause state. */"
   ]
  },
  "R127": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 125,
   "lines": [
    "                        preparedWeights = weights.associate { it.key.removePrefix(\"prepared-weight:\") to json.decodeFromString<PreparedWeight>(it.value) })",
    "                }.collect { mutable.value = it }",
    "            } catch (e: Exception) {",
    "                if (e is CancellationException) throw e",
    "                mutable.value = AppData(error = \"Nie udało się otworzyć danych: ${e.localizedMessage}\")",
    "                if (!ready.isCompleted) ready.completeExceptionally(e)",
    "            }",
    "        }"
   ]
  },
  "R144": {
   "name": "WorkoutRepository.kt",
   "fn": "rememberWeight",
   "from": 142,
   "lines": [
    "                ready.await()",
    "                weightWrites.withLock {",
    "                    dao.putMetadata(MetadataRow(\"prepared-weight:$exerciseId\", json.encodeToString(prepared)))",
    "                }",
    "            } catch (e: Exception) {",
    "                if (e is CancellationException) throw e",
    "                writeErrors.emit(\"Nie udało się zapisać ciężaru. Wpisz go ponownie.\")",
    "            }"
   ]
  },
  "A56": {
   "name": "MainActivity.kt",
   "fn": "run",
   "from": 54,
   "lines": [
    "            if (busy) return",
    "            busy = true",
    "            scope.launch { try { block() } catch (e: Exception) { snackbar.showSnackbar(e.localizedMessage ?: \"Nie udało się zapisać. Spróbuj ponownie.\") } finally { busy = false } }",
    "        }",
    "        fun startWorkout(prepared: WorkoutPlan) {",
    "            run {",
    "                val session = app.repository.start(prepared)",
    "                sessionId = session.id"
   ]
  },
  "P17": {
   "name": "Preferences.kt",
   "fn": "Preferences",
   "from": 15,
   "lines": [
    "    private val vibration = booleanPreferencesKey(\"vibration\")",
    "    private val voice = booleanPreferencesKey(\"voice\")",
    "    private val screen = booleanPreferencesKey(\"screen\")",
    "    val state = store.data.catch { if (it is IOException) emit(emptyPreferences()) else throw it }.map {",
    "        AppPreferences(it[sound] ?: true, it[vibration] ?: true, it[screen] ?: true, it[voice] ?: true)",
    "    }.stateIn(scope, SharingStarted.Eagerly, AppPreferences())",
    "    suspend fun update(p: AppPreferences) {",
    "        store.edit {"
   ]
  },
  "E89": {
   "name": "WorkoutEngine.kt",
   "fn": "complete",
   "from": 87,
   "lines": [
    "        val actualSeconds = if (exercise.mode == ExerciseMode.TIME && !omit) seconds ?: (s.elapsed(mono) / 1000).toInt().coerceAtMost(step.seconds) else null",
    "        val recorded = !omit && (exercise.mode == ExerciseMode.NOTE || reps != null || actualSeconds != null)",
    "        val result = SetResult(step.id, if (recorded) ResultStatus.RECORDED else ResultStatus.MISSING,",
    "            reps = if (omit) null else reps, seconds = actualSeconds, weightGrams = exercise.weightGrams, savedAt = wall)",
    "        return enter(s.copy(results = s.results + (step.id to result)), s.index + 1, wall, mono)",
    "    }",
    "",
    "    fun pause(s: WorkoutSession, mono: Long): WorkoutSession {"
   ]
  },
  "R158": {
   "name": "WorkoutRepository.kt",
   "fn": "savePlan",
   "from": 156,
   "lines": [
    "            it.restSeconds in 0..3600 && it.restAfter() in 0..3600 && it.targets.all { value -> value in 0..999 } && it.incrementGrams in 1..100000 })",
    "        ready.await()",
    "        val updated = plan.copy(updatedAt = System.currentTimeMillis())",
    "        dao.putPlan(PlanRow(updated.id, json.encodeToString(updated), updated.updatedAt))",
    "    }",
    "    override suspend fun deletePlan(id: String) { ready.await(); dao.deletePlan(id) }",
    "",
    "    suspend fun setExerciseLoads(planId: String, edited: Exercise) {"
   ]
  },
  "R222": {
   "name": "WorkoutRepository.kt",
   "fn": "updateExerciseRests",
   "from": 220,
   "lines": [
    "        val updated = plan.copy(exercises = plan.exercises.map { if (it.entryId == entryId) transform(it) else it },",
    "            updatedAt = System.currentTimeMillis())",
    "        dao.putPlan(PlanRow(updated.id, json.encodeToString(updated), updated.updatedAt))",
    "    }",
    "",
    "    override suspend fun start(plan: WorkoutPlan): WorkoutSession = mutex.withLock {",
    "        ready.await()",
    "        database.withTransaction {"
   ]
  },
  "E329": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 327,
   "lines": [
    "                step.kind == StepKind.WORK && session.exercise(step)?.exerciseId == entry.exerciseId &&",
    "                    session.results[step.id]?.status != ResultStatus.SKIPPED",
    "            }",
    "        } ?: return Suggestion(if (entry.weighted) preparedWeight?.weightGrams ?: entry.startingWeight else null, entry.seconds)",
    "        val old = previousSession.plan.exercises.first { it.exerciseId == entry.exerciseId }",
    "        val results = previousSession.steps.filter { it.entryId == old.entryId && it.kind == StepKind.WORK }.mapNotNull { previousSession.results[it.id] }",
    "        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.startingWeight",
    "        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt"
   ]
  },
  "J39": {
   "name": "WorkoutJournal.kt",
   "fn": "SetLedger",
   "from": 37,
   "lines": [
    "        session.steps.filter { s -> s.kind == StepKind.WORK && members.any { it.entryId == s.entryId } }",
    "    }",
    "    val prior = remember(members, history) { members.associate { it.entryId to ExerciseHistory.latest(it, history) } }",
    "    val focusIndex = steps.indexOfFirst { it.id == focus.id }.coerceAtLeast(0)",
    "    BoxWithConstraints(modifier.fillMaxWidth()) {",
    "        val rowHeight = if (compact) 36.dp else 44.dp",
    "        val extra = if (compact || resting) 0.dp else 8.dp",
    "        val boundedHeight = constraints.hasBoundedHeight"
   ]
  },
  "C94": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 92,
   "lines": [
    "    val valid = e.name.isNotBlank() && count != null && count in 1..20 && targetsValid &&",
    "        seconds.toIntOrNull()?.let { it in 1..86400 } == true && rest.toIntOrNull()?.let { it in 0..3600 } == true &&",
    "        restAfter.toIntOrNull()?.let { it in 0..3600 } == true &&",
    "        limit.toIntOrNull()?.let { it in 0..86400 } == true && parseKilograms(increment)?.let { it in 1..100000 } == true &&",
    "        timeIncrement.toIntOrNull()?.let { it in 1..3600 } == true && (!e.weighted || weight.isBlank() || parseKilograms(weight) != null)",
    "    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {",
    "        Surface(Modifier.fillMaxSize(), color = Ink) {",
    "            Column(Modifier.fillMaxSize().safeDrawingPadding().imePadding().padding(horizontal = 22.dp).verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(16.dp)) {"
   ]
  },
  "C144": {
   "name": "EditorScreen.kt",
   "fn": "ExerciseEditor",
   "from": 142,
   "lines": [
    "                    val n = count!!",
    "                    val goals = if (e.mode == ExerciseMode.REPS) if (parsedTargets.size == 1) List(n) { parsedTargets[0]!! } else parsedTargets.filterNotNull() else List(n) { 0 }",
    "                    onSave(e.copy(sets = n, targets = goals, seconds = seconds.toInt(), restSeconds = rest.toInt(), restAfterSeconds = restAfter.toInt(), repLimitSeconds = limit.toInt(),",
    "                        secondsEditedAt = if (seconds.toInt() != initial.seconds) System.currentTimeMillis() else initial.secondsEditedAt,",
    "                        weightGrams = if (e.weighted) parseKilograms(weight) ?: 0 else null, incrementGrams = parseKilograms(increment)!!, incrementSeconds = timeIncrement.toInt()), linked)",
    "                }",
    "                Spacer(Modifier.height(24.dp))",
    "            }"
   ]
  },
  "W52": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 50,
   "lines": [
    "    val exercise = session.exercise() ?: return",
    "    val rest = step.kind == StepKind.REST",
    "    val warmup = !rest && exercise.isWarmup",
    "    val blueTimer = rest || warmup",
    "    val previousExercise = remember(exercise.entryId, exercise.exerciseId, exercise.mode, history) {",
    "        ExerciseHistory.latest(exercise, history)",
    "    }",
    "    val last = previousExercise?.result(step.set, step.side)?.takeIf { it.status == ResultStatus.RECORDED }"
   ]
  },
  "S38": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 36,
   "lines": [
    "                current to settings",
    "            }.collect { (current, settings) ->",
    "                if (previous?.id != current?.id || previous?.index != current?.index || current == null ||",
    "                    current.paused || current.waiting || !settings.voice) stopNarration()",
    "                val signalled = WorkoutSignals.shouldSignal(previous, current)",
    "                if (signalled) signal(settings, rest = current?.current?.kind == StepKind.REST)",
    "                if (settings.voice) {",
    "                    // Re-enabling also picks up a voice installed while this workout was running."
   ]
  },
  "C43": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 41,
   "lines": [
    "                Row(verticalAlignment = Alignment.CenterVertically) { Text(\"${index + 1}. ${e.name}\", Modifier.weight(1f), style = MaterialTheme.typography.titleMedium); IconButton({ editing = e }) { Icon(Icons.Rounded.Edit, \"Edytuj ${e.name}\") } }",
    "                Text(exerciseSummary(e), color = Accent, fontFamily = FontFamily.Monospace)",
    "                if (e.group != null) Tag(\"Seria łączona\", Warning)",
    "                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index - 1, moved); draft = draft.copy(exercises = list) }, enabled = index > 0) { Icon(Icons.Rounded.ArrowUpward, \"Przenieś wyżej\") }",
    "                    IconButton({ val list = draft.exercises.toMutableList(); val moved = list.removeAt(index).copy(group = null); list.add(index + 1, moved); draft = draft.copy(exercises = list) }, enabled = index < draft.exercises.lastIndex) { Icon(Icons.Rounded.ArrowDownward, \"Przenieś niżej\") }",
    "                    Spacer(Modifier.weight(1f)); TextButton({ draft = draft.copy(exercises = draft.exercises.filterNot { it.entryId == e.entryId }) }) { Text(\"Usuń\", color = MaterialTheme.colorScheme.error) }",
    "                }"
   ]
  },
  "C67": {
   "name": "EditorScreen.kt",
   "fn": "back",
   "from": 65,
   "lines": [
    "            if (index == list.size) list.add(grouped) else list[index] = grouped",
    "            // A group must contain adjacent exercises; remove orphan identifiers.",
    "            val cleaned = list.mapIndexed { i, item ->",
    "                if (item.group != null && list.getOrNull(i - 1)?.group != item.group && list.getOrNull(i + 1)?.group != item.group) item.copy(group = null) else item",
    "            }",
    "            draft = draft.copy(exercises = cleaned); editing = null",
    "        }",
    "    }"
   ]
  },
  "M22": {
   "name": "Models.kt",
   "fn": "Exercise",
   "from": 20,
   "lines": [
    "    val mode: ExerciseMode = ExerciseMode.REPS,",
    "    val sets: Int = 3,",
    "    val repMin: Int = 6,",
    "    val targets: List<Int> = listOf(8, 8, 8),",
    "    val seconds: Int = 30,",
    "    val secondsEditedAt: Long = 0,",
    "    val weighted: Boolean = true,",
    "    val weightGrams: Int? = null,"
   ]
  },
  "F125": {
   "name": "PlanScreens.kt",
   "fn": "PlanScreen",
   "from": 123,
   "lines": [
    "        Spacer(Modifier.height(6.dp))",
    "        PageHeader(plan.name, plan.subtitle, onBack) { IconButton(onEdit) { Icon(Icons.Rounded.Edit, \"Edytuj plan\") } }",
    "        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) { Tag(\"${plan.exercises.size} pozycji\"); Tag(\"${plan.exercises.sumOf { it.sets }} serii\", Info) }",
    "        if (plan.note.isNotBlank()) Text(plan.note, color = Muted)",
    "        PrimaryButton(if (active) \"Wróć do treningu\" else \"Rozpocznij trening\",",
    "            enabled = !busy && (active || prepared.exercises.isNotEmpty())) { onStart(prepared) }",
    "        if (!active && prepared.exercises.isNotEmpty()) {",
    "            TextButton(onClick = onSetup, enabled = !busy) { Text(\"Dostosuj trening\") }"
   ]
  },
  "I50": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 48,
   "lines": [
    "        if (history.isEmpty()) Text(\"Brak zapisanych treningów\", Modifier.padding(16.dp), color = Muted)",
    "        else if (tab == 0) history.forEachIndexed { index, session ->",
    "            val total = session.steps.count { it.kind == StepKind.WORK }",
    "            val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }",
    "            val missing = total - recorded",
    "            HorizontalDivider(color = CardColor)",
    "            Row(Modifier.fillMaxWidth().background(if (index == 0) Mantle else Ink).clickable { onSession(session) }",
    "                .heightIn(min = if (index == 0) 44.dp else 40.dp).padding(horizontal = 16.dp), verticalAlignment = Alignment.CenterVertically) {"
   ]
  },
  "I147": {
   "name": "HistoryScreens.kt",
   "fn": "SessionDetailScreen",
   "from": 145,
   "lines": [
    "@Composable fun SessionDetailScreen(session: WorkoutSession, history: List<WorkoutSession>, onBack: () -> Unit, onChange: ((WorkoutSession) -> WorkoutSession) -> Unit) {",
    "    var editing by remember { mutableStateOf<Step?>(null) }",
    "    val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {",
    "        PageHeader(if (session.active) \"Bieżące wyniki\" else \"Podsumowanie\", session.plan.name, onBack)",
    "        Text(dateText(session.startedAt, \"dd.MM.yyyy · HH:mm\") + \" · $recorded serii\", Modifier.padding(horizontal = 16.dp),",
    "            fontFamily = FontFamily.Monospace, fontSize = 13.sp, color = Muted)",
    "        session.plan.exercises.forEach { e ->"
   ]
  },
  "R102": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 100,
   "lines": [
    "                            val updated = saved.copy(exercises = saved.exercises.map { e ->",
    "                                val preset = defaults[e.entryId]?.takeIf { it.exerciseId == e.exerciseId } ?: return@map e",
    "                                val enableKg = preset.weighted && preset.weightGrams == 0 && !e.weighted",
    "                                e.copy(",
    "                                    weighted = e.weighted || enableKg,",
    "                                    weightGrams = if (enableKg) e.weightGrams ?: 0 else e.weightGrams,",
    "                                    alternativeWeighted = e.alternativeWeighted ||",
    "                                        (preset.alternativeWeighted && preset.alternativeId == e.alternativeId),"
   ]
  },
  "R108": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 106,
   "lines": [
    "                                    alternativeWeighted = e.alternativeWeighted ||",
    "                                        (preset.alternativeWeighted && preset.alternativeId == e.alternativeId),",
    "                                    extraLoads = e.extraLoads.copy(bandGrams = e.extraLoads.bandGrams ?: preset.extraLoads.bandGrams),",
    "                                )",
    "                            })",
    "                            if (updated != saved) dao.putPlan(row.copy(content = json.encodeToString(updated)))",
    "                        }",
    "                        dao.putMetadata(MetadataRow(\"starter-exercise-loads\", \"imported\"))"
   ]
  },
  "M100": {
   "name": "Models.kt",
   "fn": "SetResult",
   "from": 98,
   "lines": [
    "",
    "@Serializable",
    "data class SetResult(",
    "    val stepId: String, val status: ResultStatus, val reps: Int? = null, val seconds: Int? = null,",
    "    val weightGrams: Int? = null, val reason: String? = null, val savedAt: Long = 0,",
    ")",
    "",
    "@Serializable"
   ]
  },
  "I219": {
   "name": "HistoryScreens.kt",
   "fn": "SettingsScreen",
   "from": 217,
   "lines": [
    "            Eyebrow(\"Zapis na telefonie\", Accent)",
    "            Text(\"Plany, historia i aktywny trening zapisują się lokalnie. Dźwięk respektuje ustawienia telefonu. Po restarcie telefonu trening wraca w pauzie.\", color = Muted)",
    "            Text(\"INTERWAŁ · demo 0.1.1\", color = Muted, fontSize = 12.sp)",
    "        }",
    "        Spacer(Modifier.height(20.dp))",
    "    }",
    "}",
    ""
   ]
  },
  "K16": {
   "name": "build.gradle.kts",
   "fn": "build.gradle.kts",
   "from": 14,
   "lines": [
    "        targetSdk = 37",
    "        versionCode = 3",
    "        versionName = \"0.1.2\"",
    "        testInstrumentationRunner = \"androidx.test.runner.AndroidJUnitRunner\"",
    "    }",
    "    buildFeatures { compose = true }",
    "    buildTypes { release { optimization { enable = false } } }",
    "    compileOptions {"
   ]
  },
  "F36": {
   "name": "PlanScreens.kt",
   "fn": "PlansScreen",
   "from": 34,
   "lines": [
    "val PlanSaver = Saver<WorkoutPlan, String>(save = { Json.encodeToString(it) }, restore = { Json.decodeFromString(it) })",
    "",
    "@Composable fun PlansScreen(data: AppData, busy: Boolean, onPlan: (WorkoutPlan) -> Unit, onStart: (WorkoutPlan) -> Unit, onResume: () -> Unit,",
    "    onFinish: (String) -> Unit, onNew: () -> Unit, today: Long = System.currentTimeMillis()) {",
    "    val active = data.active",
    "    var finish by rememberSaveable(active?.id) { mutableStateOf(false) }",
    "    val day = Calendar.getInstance().apply { timeInMillis = today }.get(Calendar.DAY_OF_WEEK)",
    "    val recommended = data.plans.getOrNull(when (day) { Calendar.TUESDAY -> 1; Calendar.FRIDAY -> 2; Calendar.SATURDAY -> 3; else -> 0 }) ?: data.plans.firstOrNull()"
   ]
  },
  "C27": {
   "name": "EditorScreen.kt",
   "fn": "EditorScreen",
   "from": 25,
   "lines": [
    "private val ExerciseSaver = Saver<Exercise, String>(save = { Json.encodeToString(it) }, restore = { Json.decodeFromString(it) })",
    "",
    "@Composable fun EditorScreen(plan: WorkoutPlan, onBack: () -> Unit, onSave: (WorkoutPlan) -> Unit, busy: Boolean) {",
    "    var draft by rememberSaveable(plan.id, stateSaver = PlanSaver) { mutableStateOf(plan) }",
    "    var editing by remember { mutableStateOf<Exercise?>(null) }",
    "    var discard by remember { mutableStateOf(false) }",
    "    fun back() { if (draft != plan) discard = true else onBack() }",
    "    BackHandler { back() }"
   ]
  },
  "W45": {
   "name": "WorkoutScreen.kt",
   "fn": "WorkoutScreen",
   "from": 43,
   "lines": [
    "import kotlinx.coroutines.delay",
    "",
    "@Composable fun WorkoutScreen(session: WorkoutSession, history: List<WorkoutSession>, busy: Boolean,",
    "    onChange: ((WorkoutSession) -> WorkoutSession) -> Unit, onHistory: () -> Unit, onRestDuration: (String, Boolean, Int) -> Unit) {",
    "    var now by remember { mutableLongStateOf(SystemClock.elapsedRealtime()) }",
    "    LaunchedEffect(session.id) { while (true) { now = SystemClock.elapsedRealtime(); delay(100) } }",
    "    val step = session.current ?: return",
    "    val exercise = session.exercise() ?: return"
   ]
  },
  "J31": {
   "name": "WorkoutJournal.kt",
   "fn": "SetLedger",
   "from": 29,
   "lines": [
    "",
    "/** The visible window follows the active set even for long plans and unilateral supersets. */",
    "@Composable internal fun SetLedger(session: WorkoutSession, focus: Step, history: List<WorkoutSession>, reps: Int,",
    "    resting: Boolean, compact: Boolean, previous: Step?, modifier: Modifier = Modifier,",
    "    editing: Step?, editor: @Composable (Step) -> Unit, onEdit: (Step) -> Unit) {",
    "    val e = session.exercise(focus) ?: return",
    "    val members = remember(session.plan, e) { session.plan.linkedExercises(e).ifEmpty { listOf(e) } }",
    "    val steps = remember(session.steps, members) {"
   ]
  },
  "E7": {
   "name": "WorkoutEngine.kt",
   "fn": "compile",
   "from": 5,
   "lines": [
    "    const val TIMER_STEP_SECONDS = 5",
    "",
    "    fun compile(plan: WorkoutPlan): List<Step> = buildList {",
    "        var i = 0",
    "        while (i < plan.exercises.size) {",
    "            val first = plan.exercises[i]",
    "            val block = if (first.group == null) listOf(first) else plan.exercises.drop(i).takeWhile { it.group == first.group }",
    "            val rounds = block.maxOf { it.sets }"
   ]
  },
  "S25": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 23,
   "lines": [
    "    override fun onBind(intent: Intent?) = null",
    "",
    "    override fun onCreate() {",
    "        super.onCreate()",
    "        if (Build.VERSION.SDK_INT >= 26) {",
    "            getSystemService(NotificationManager::class.java).createNotificationChannel(",
    "                NotificationChannel(CHANNEL, \"Aktywny trening\", NotificationManager.IMPORTANCE_LOW).apply { description = \"Czas i sterowanie treningiem\" })",
    "        }"
   ]
  },
  "I200": {
   "name": "HistoryScreens.kt",
   "fn": "SettingsScreen",
   "from": 198,
   "lines": [
    "}",
    "",
    "@Composable fun SettingsScreen(preferences: AppPreferences, weeklyNote: String, onChange: (AppPreferences) -> Unit) {",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(18.dp)) {",
    "        Spacer(Modifier.height(6.dp))",
    "        PageHeader(\"Ustawienia\")",
    "        Panel(Modifier.fillMaxWidth()) {",
    "            SettingRow(\"Dźwięk\", \"Dzwonek między seriami, przy przerwach i po odliczaniu\", preferences.sound) { onChange(preferences.copy(sound = it)) }"
   ]
  },
  "R57": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 55,
   "lines": [
    "}",
    "",
    "class LocalWorkoutRepository(private val context: Context, private val scope: CoroutineScope, databaseName: String = \"interval-workouts.db\") : PlanRepository, SessionRepository, ExercisePreferencesRepository {",
    "    private val json = Json { ignoreUnknownKeys = true; encodeDefaults = true }",
    "    val database = Room.databaseBuilder(context, WorkoutDatabase::class.java, databaseName).build()",
    "    private val dao = database.workouts()",
    "    private val mutex = Mutex()",
    "    private val weightWrites = Mutex()"
   ]
  },
  "A91": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 89,
   "lines": [
    "        Column(Modifier.fillMaxSize().background(Ink)) {",
    "            Spacer(Modifier.fillMaxWidth().background(if (blueTimer) Info else Mantle).windowInsetsTopHeight(WindowInsets.statusBars))",
    "            Scaffold(contentWindowInsets = WindowInsets.safeDrawing.only(WindowInsetsSides.Horizontal + WindowInsetsSides.Bottom),",
    "                containerColor = Ink, snackbarHost = { SnackbarHost(snackbar) }, bottomBar = {",
    "                if (page in listOf(\"plans\", \"history\", \"settings\") || page == \"workout\" && data.active == null) {",
    "                    Box(Modifier.fillMaxWidth().background(Mantle).navigationBarsPadding()) {",
    "                        JournalNavigation(page) { page = it }",
    "                    }"
   ]
  },
  "A136": {
   "name": "MainActivity.kt",
   "fn": "JournalNavigation",
   "from": 134,
   "lines": [
    "}",
    "",
    "@Composable internal fun JournalNavigation(page: String, onPage: (String) -> Unit) {",
    "    Column(Modifier.fillMaxWidth().background(Mantle)) {",
    "        HorizontalDivider(color = CardColor)",
    "        Row(Modifier.fillMaxWidth().height(64.dp)) {",
    "            listOf(Triple(\"plans\", \"Plany\", Icons.Outlined.GridView), Triple(\"workout\", \"Trening\", Icons.Outlined.Timer),",
    "                Triple(\"history\", \"Historia\", Icons.Outlined.BarChart), Triple(\"settings\", \"Ustawienia\", Icons.Rounded.Tune)).forEach { (route, label, icon) ->"
   ]
  },
  "A117": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 115,
   "lines": [
    "                            onRestChange = { entryId, seconds, afterSeconds -> run { app.repository.setExerciseRests(plan.id, entryId, seconds, afterSeconds) } },",
    "                            onWeightChange = { exerciseId, grams -> app.repository.rememberWeight(exerciseId, grams) }, onBack = ::back, onStart = ::startWorkout)",
    "                        \"editor\" -> editingPlan?.let { EditorScreen(it, onBack = ::back, onSave = { updated -> run { app.repository.savePlan(updated); planId = updated.id; page = \"plan\" } }, busy = busy) }",
    "                        \"workout\" -> data.active?.let { session -> WorkoutScreen(session, data.history, busy,",
    "                            onChange = { transform -> run { app.repository.change(session.id, session.revision, transform) } },",
    "                            onHistory = { sessionId = session.id; page = \"detail\" },",
    "                            onRestDuration = { owner, after, seconds -> run {",
    "                                session.current?.let { app.repository.setRestDuration(session.id, it.id, seconds, owner, after) }"
   ]
  },
  "I145": {
   "name": "HistoryScreens.kt",
   "fn": "SessionDetailScreen",
   "from": 143,
   "lines": [
    "}",
    "",
    "@Composable fun SessionDetailScreen(session: WorkoutSession, history: List<WorkoutSession>, onBack: () -> Unit, onChange: ((WorkoutSession) -> WorkoutSession) -> Unit) {",
    "    var editing by remember { mutableStateOf<Step?>(null) }",
    "    val recorded = session.results.values.count { it.status == ResultStatus.RECORDED }",
    "    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {",
    "        PageHeader(if (session.active) \"Bieżące wyniki\" else \"Podsumowanie\", session.plan.name, onBack)",
    "        Text(dateText(session.startedAt, \"dd.MM.yyyy · HH:mm\") + \" · $recorded serii\", Modifier.padding(horizontal = 16.dp),"
   ]
  },
  "G8": {
   "name": "GymApplication.kt",
   "fn": "GymApplication",
   "from": 6,
   "lines": [
    "import kotlinx.coroutines.*",
    "",
    "class GymApplication : Application() {",
    "    private val appScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)",
    "    val repository by lazy { LocalWorkoutRepository(this, appScope) }",
    "    val preferences by lazy { Preferences(this, appScope) }",
    "    override fun onCreate() { super.onCreate(); repository; preferences }",
    "}"
   ]
  },
  "A42": {
   "name": "MainActivity.kt",
   "fn": "App",
   "from": 40,
   "lines": [
    "    }",
    "",
    "    @Composable private fun App() {",
    "        val data by app.repository.state.collectAsStateWithLifecycle()",
    "        val settings by app.preferences.state.collectAsStateWithLifecycle()",
    "        val scope = rememberCoroutineScope()",
    "        val snackbar = remember { SnackbarHostState() }",
    "        var page by rememberSaveable { mutableStateOf(\"plans\") }"
   ]
  },
  "A104": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 102,
   "lines": [
    "                        if (data.error == null) CircularProgressIndicator(Modifier.padding(top = 20.dp))",
    "                    } else when (page) {",
    "                        \"plans\" -> PlansScreen(data, busy, onPlan = { planId = it.id; page = \"plan\" }, onStart = ::openWorkout, onResume = { page = \"workout\" },",
    "                            onFinish = { id -> run { app.repository.change(id, null) { WorkoutEngine.finish(it, System.currentTimeMillis()) } } },",
    "                            onNew = { planId = null; editingPlan = WorkoutPlan(); page = \"editor\" })",
    "                        \"plan\" -> if (plan != null) PlanScreen(plan, data.history, data.preparedWeights, busy = busy, active = data.active != null, onBack = { page = \"plans\" },",
    "                            onStart = ::openWorkout, onSetup = { page = \"setup\" },",
    "                            onEdit = { editingPlan = plan; page = \"editor\" },"
   ]
  },
  "R44": {
   "name": "WorkoutRepository.kt",
   "fn": "PlanRepository",
   "from": 42,
   "lines": [
    "}",
    "",
    "interface PlanRepository {",
    "    suspend fun savePlan(plan: WorkoutPlan)",
    "    suspend fun deletePlan(id: String)",
    "}",
    "interface ExercisePreferencesRepository {",
    "    fun rememberWeight(exerciseId: String, weightGrams: Int): Job"
   ]
  },
  "E4": {
   "name": "WorkoutEngine.kt",
   "fn": "WorkoutEngine",
   "from": 2,
   "lines": [
    "",
    "/** Pure state transitions: the service supplies monotonic time; storage commits one revision atomically. */",
    "object WorkoutEngine {",
    "    const val TIMER_STEP_SECONDS = 5",
    "",
    "    fun compile(plan: WorkoutPlan): List<Step> = buildList {",
    "        var i = 0",
    "        while (i < plan.exercises.size) {"
   ]
  },
  "P12": {
   "name": "Preferences.kt",
   "fn": "AppPreferences",
   "from": 10,
   "lines": [
    "",
    "private val Context.settingsStore by preferencesDataStore(\"preferences\")",
    "data class AppPreferences(val sound: Boolean = true, val vibration: Boolean = true, val keepScreenOn: Boolean = true, val voice: Boolean = true)",
    "class Preferences(context: Context, scope: CoroutineScope, private val store: DataStore<androidx.datastore.preferences.core.Preferences> = context.settingsStore) {",
    "    private val sound = booleanPreferencesKey(\"sound\")",
    "    private val vibration = booleanPreferencesKey(\"vibration\")",
    "    private val voice = booleanPreferencesKey(\"voice\")",
    "    private val screen = booleanPreferencesKey(\"screen\")"
   ]
  },
  "P21": {
   "name": "Preferences.kt",
   "fn": "update",
   "from": 19,
   "lines": [
    "        AppPreferences(it[sound] ?: true, it[vibration] ?: true, it[screen] ?: true, it[voice] ?: true)",
    "    }.stateIn(scope, SharingStarted.Eagerly, AppPreferences())",
    "    suspend fun update(p: AppPreferences) {",
    "        store.edit {",
    "            it[sound] = p.sound; it[vibration] = p.vibration; it[screen] = p.keepScreenOn; it[voice] = p.voice",
    "        }",
    "    }",
    "}"
   ]
  },
  "A53": {
   "name": "MainActivity.kt",
   "fn": "run",
   "from": 51,
   "lines": [
    "        var busy by remember { mutableStateOf(false) }",
    "        val plan = data.plans.find { it.id == planId }",
    "        fun run(block: suspend () -> Unit) {",
    "            if (busy) return",
    "            busy = true",
    "            scope.launch { try { block() } catch (e: Exception) { snackbar.showSnackbar(e.localizedMessage ?: \"Nie udało się zapisać. Spróbuj ponownie.\") } finally { busy = false } }",
    "        }",
    "        fun startWorkout(prepared: WorkoutPlan) {"
   ]
  },
  "A118": {
   "name": "MainActivity.kt",
   "fn": "back",
   "from": 116,
   "lines": [
    "                            onWeightChange = { exerciseId, grams -> app.repository.rememberWeight(exerciseId, grams) }, onBack = ::back, onStart = ::startWorkout)",
    "                        \"editor\" -> editingPlan?.let { EditorScreen(it, onBack = ::back, onSave = { updated -> run { app.repository.savePlan(updated); planId = updated.id; page = \"plan\" } }, busy = busy) }",
    "                        \"workout\" -> data.active?.let { session -> WorkoutScreen(session, data.history, busy,",
    "                            onChange = { transform -> run { app.repository.change(session.id, session.revision, transform) } },",
    "                            onHistory = { sessionId = session.id; page = \"detail\" },",
    "                            onRestDuration = { owner, after, seconds -> run {",
    "                                session.current?.let { app.repository.setRestDuration(session.id, it.id, seconds, owner, after) }",
    "                            } }) } ?: EmptyWorkout { page = \"plans\" }"
   ]
  },
  "I92": {
   "name": "HistoryScreens.kt",
   "fn": "HistoryScreen",
   "from": 90,
   "lines": [
    "            exercises.forEach { e ->",
    "                val sessions = history.filter { s -> s.plan.exercises.any { it.exerciseId == e.exerciseId && it.mode == e.mode } }",
    "                val suggestion = Progression.suggest(e, history, preparedWeights[e.exerciseId])",
    "                Panel(Modifier.fillMaxWidth().clickable { selected = if (selected == e.exerciseId) null else e.exerciseId }) {",
    "                    Row(verticalAlignment = Alignment.CenterVertically) {",
    "                        Column(Modifier.weight(1f)) {",
    "                            Text(e.name, fontWeight = FontWeight.Bold)",
    "                            if (e.weighted) Figures(\"Następny trening: ${kilograms(suggestion.weightGrams).ifEmpty { \"—\" }} kg\", size = 13, color = Success)"
   ]
  },
  "S81": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 79,
   "lines": [
    "                val expired = !before.paused && !before.waiting && before.deadlineMs?.let { now >= it } == true",
    "                if (expired) {",
    "                    app.repository.change(before.id, before.revision) { WorkoutEngine.tick(it, System.currentTimeMillis(), now) }",
    "                }",
    "                val session = if (expired) app.repository.active() else app.repository.state.value.active",
    "                val needsLock = session?.let { (!it.paused && !it.waiting && it.deadlineMs != null) || (app.preferences.state.value.sound && WorkoutSignals.needsReminder(it)) } == true",
    "                if (needsLock && wakeLock?.isHeld != true) {",
    "                    wakeLock = getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, \"GymTracker:interval\").apply { acquire(86_410_000L) }"
   ]
  },
  "G10": {
   "name": "GymApplication.kt",
   "fn": "GymApplication",
   "from": 8,
   "lines": [
    "class GymApplication : Application() {",
    "    private val appScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)",
    "    val repository by lazy { LocalWorkoutRepository(this, appScope) }",
    "    val preferences by lazy { Preferences(this, appScope) }",
    "    override fun onCreate() { super.onCreate(); repository; preferences }",
    "}"
   ]
  },
  "E314": {
   "name": "WorkoutEngine.kt",
   "fn": "Progression",
   "from": 312,
   "lines": [
    "}",
    "",
    "object Progression {",
    "    fun achieved(session: WorkoutSession, entry: Exercise): Boolean {",
    "        val steps = session.steps.filter { it.kind == StepKind.WORK && it.entryId == entry.entryId }",
    "        if (steps.isEmpty() || !entry.progression || !entry.weighted || entry.mode != ExerciseMode.REPS) return false",
    "        val results = steps.map { session.results[it.id] }",
    "        if (results.any { it?.status != ResultStatus.RECORDED || it.weightGrams == null }) return false"
   ]
  },
  "M106": {
   "name": "Models.kt",
   "fn": "WorkoutSession",
   "from": 104,
   "lines": [
    "",
    "@Serializable",
    "data class WorkoutSession(",
    "    val id: String = newId(), val plan: WorkoutPlan, val startedAt: Long,",
    "    val finishedAt: Long? = null, val steps: List<Step>, val index: Int = 0,",
    "    val results: Map<String, SetResult> = emptyMap(), val skippedEntries: Set<String> = emptySet(),",
    "    val timeIncreases: Set<String> = emptySet(), val paused: Boolean = false,",
    "    val waiting: Boolean = false, val remainingMs: Long? = null,"
   ]
  },
  "E40": {
   "name": "WorkoutEngine.kt",
   "fn": "enter",
   "from": 38,
   "lines": [
    "    }",
    "",
    "    private fun enter(session: WorkoutSession, startIndex: Int, wall: Long, mono: Long): WorkoutSession {",
    "        var index = startIndex",
    "        while (index < session.steps.size) {",
    "            val step = session.steps[index]",
    "            val skip = if (step.kind == StepKind.WORK) step.entryId in session.skippedEntries",
    "                else step.seconds == 0 || step.groupEntries.all { it in session.skippedEntries }"
   ]
  },
  "M128": {
   "name": "Models.kt",
   "fn": "elapsed",
   "from": 126,
   "lines": [
    "    }",
    "    fun remaining(now: Long): Long? = if (paused || waiting || awaitingStart) remainingMs else deadlineMs?.let { (it - now).coerceAtLeast(0) }",
    "    fun elapsed(now: Long): Long = elapsedBeforeMs + if (paused || waiting || awaitingStart) 0 else (now - stageStartedMs).coerceAtLeast(0)",
    "}",
    "",
    "@Serializable data class PreparedWeight(val weightGrams: Int, val updatedAt: Long)",
    "",
    "@Serializable data class SeedPlans(val schemaVersion: Int = 1, val weeklyNote: String, val plans: List<WorkoutPlan>)"
   ]
  },
  "E52": {
   "name": "WorkoutEngine.kt",
   "fn": "enter",
   "from": 50,
   "lines": [
    "        val entry = session.exercise(step)",
    "        val awaitingStart = step?.kind == StepKind.WORK && entry?.mode == ExerciseMode.TIME && !entry.isWarmup",
    "        val durationMs = step?.seconds?.takeIf { it > 0 }?.times(1000L)",
    "        return session.copy(index = index, paused = false, waiting = false, awaitingStart = awaitingStart,",
    "            remainingMs = if (awaitingStart) durationMs else null,",
    "            stageStartedMs = mono, elapsedBeforeMs = 0, deadlineMs = if (awaitingStart) null else durationMs?.plus(mono),",
    "            finishedAt = if (step == null) wall else null, revision = session.revision + 1,",
    "            previousWorkIndices = if (startIndex > session.index && session.current?.kind == StepKind.WORK)"
   ]
  },
  "R251": {
   "name": "WorkoutRepository.kt",
   "fn": "put",
   "from": 249,
   "lines": [
    "        return dao.active()?.let { json.decodeFromString<WorkoutSession>(it.content) }",
    "    }",
    "    private suspend fun put(s: WorkoutSession) = dao.putSession(SessionRow(s.id, json.encodeToString(s), s.startedAt, s.finishedAt))",
    "}"
   ]
  },
  "S35": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 33,
   "lines": [
    "            var previous: WorkoutSession? = null",
    "            var voiceEnabled: Boolean? = null",
    "            combine(app.repository.state.filter { it.loaded }.map { it.active }.distinctUntilChanged(), app.preferences.state) { current, settings ->",
    "                current to settings",
    "            }.collect { (current, settings) ->",
    "                if (previous?.id != current?.id || previous?.index != current?.index || current == null ||",
    "                    current.paused || current.waiting || !settings.voice) stopNarration()",
    "                val signalled = WorkoutSignals.shouldSignal(previous, current)"
   ]
  },
  "R16": {
   "name": "WorkoutRepository.kt",
   "fn": "SessionRow",
   "from": 14,
   "lines": [
    "",
    "@Entity(tableName = \"plans\") data class PlanRow(@PrimaryKey val id: String, val content: String, val updatedAt: Long)",
    "@Entity(tableName = \"sessions\") data class SessionRow(@PrimaryKey val id: String, val content: String, val startedAt: Long, val finishedAt: Long?)",
    "@Entity(tableName = \"metadata\") data class MetadataRow(@PrimaryKey val key: String, val value: String)",
    "",
    "@Dao interface WorkoutDao {",
    "    @Query(\"SELECT * FROM plans ORDER BY updatedAt, id\") fun plans(): Flow<List<PlanRow>>",
    "    @Query(\"SELECT * FROM plans WHERE id = :id\") suspend fun plan(id: String): PlanRow?"
   ]
  },
  "R24": {
   "name": "WorkoutRepository.kt",
   "fn": "session",
   "from": 22,
   "lines": [
    "    @Query(\"SELECT * FROM sessions ORDER BY startedAt DESC\") fun sessions(): Flow<List<SessionRow>>",
    "    @Query(\"DELETE FROM sessions WHERE id = :id\") suspend fun deleteSession(id: String)",
    "    @Query(\"SELECT * FROM sessions WHERE id = :id\") suspend fun session(id: String): SessionRow?",
    "    @Query(\"SELECT * FROM sessions WHERE finishedAt IS NULL ORDER BY startedAt DESC LIMIT 1\") suspend fun active(): SessionRow?",
    "    @Query(\"SELECT * FROM metadata WHERE `key` LIKE 'prepared-weight:%'\") fun preparedWeights(): Flow<List<MetadataRow>>",
    "    @Query(\"SELECT value FROM metadata WHERE `key` = :key\") suspend fun metadata(key: String): String?",
    "    @Upsert suspend fun putPlan(row: PlanRow)",
    "    @Upsert suspend fun putSession(row: SessionRow)"
   ]
  },
  "R17": {
   "name": "WorkoutRepository.kt",
   "fn": "MetadataRow",
   "from": 15,
   "lines": [
    "@Entity(tableName = \"plans\") data class PlanRow(@PrimaryKey val id: String, val content: String, val updatedAt: Long)",
    "@Entity(tableName = \"sessions\") data class SessionRow(@PrimaryKey val id: String, val content: String, val startedAt: Long, val finishedAt: Long?)",
    "@Entity(tableName = \"metadata\") data class MetadataRow(@PrimaryKey val key: String, val value: String)",
    "",
    "@Dao interface WorkoutDao {",
    "    @Query(\"SELECT * FROM plans ORDER BY updatedAt, id\") fun plans(): Flow<List<PlanRow>>",
    "    @Query(\"SELECT * FROM plans WHERE id = :id\") suspend fun plan(id: String): PlanRow?",
    "    @Query(\"SELECT * FROM sessions ORDER BY startedAt DESC\") fun sessions(): Flow<List<SessionRow>>"
   ]
  },
  "M75": {
   "name": "Models.kt",
   "fn": "WorkoutPlan",
   "from": 73,
   "lines": [
    "",
    "@Serializable",
    "data class WorkoutPlan(",
    "    val id: String = newId(), val name: String = \"Mój trening\", val subtitle: String = \"Plan własny\",",
    "    val note: String = \"\", val exercises: List<Exercise> = emptyList(), val updatedAt: Long = 0,",
    ") {",
    "    val missingWeights: Int get() = exercises.count { it.weighted && it.weightGrams == null }",
    ""
   ]
  },
  "M131": {
   "name": "Models.kt",
   "fn": "PreparedWeight",
   "from": 129,
   "lines": [
    "}",
    "",
    "@Serializable data class PreparedWeight(val weightGrams: Int, val updatedAt: Long)",
    "",
    "@Serializable data class SeedPlans(val schemaVersion: Int = 1, val weeklyNote: String, val plans: List<WorkoutPlan>)",
    "data class Suggestion(val weightGrams: Int?, val seconds: Int, val increased: Boolean = false, val previous: List<SetResult> = emptyList())",
    "",
    "fun kilograms(grams: Int?): String = grams?.let { BigDecimal(it).movePointLeft(3).stripTrailingZeros().toPlainString().replace('.', ',') } ?: \"\""
   ]
  },
  "R125": {
   "name": "WorkoutRepository.kt",
   "fn": "LocalWorkoutRepository",
   "from": 123,
   "lines": [
    "                    AppData(plans.map { json.decodeFromString<WorkoutPlan>(it.content) },",
    "                        sessions.map { json.decodeFromString<WorkoutSession>(it.content) }, loaded = true, weeklyNote = seed.weeklyNote,",
    "                        preparedWeights = weights.associate { it.key.removePrefix(\"prepared-weight:\") to json.decodeFromString<PreparedWeight>(it.value) })",
    "                }.collect { mutable.value = it }",
    "            } catch (e: Exception) {",
    "                if (e is CancellationException) throw e",
    "                mutable.value = AppData(error = \"Nie udało się otworzyć danych: ${e.localizedMessage}\")",
    "                if (!ready.isCompleted) ready.completeExceptionally(e)"
   ]
  },
  "F195": {
   "name": "PlanScreens.kt",
   "fn": "SetupScreen",
   "from": 193,
   "lines": [
    "                    val enteredGrams = parseKilograms(weight)",
    "                    val saved = enteredGrams != null && preparedWeights[e.exerciseId]?.weightGrams == enteredGrams",
    "                    OutlinedTextField(weight, { value ->",
    "                        weight = value",
    "                        edited = true",
    "                        val grams = parseKilograms(value)",
    "                        draft = draft.copy(exercises = draft.exercises.map { if (it.entryId == e.entryId) it.copy(weightGrams = if (value.isBlank()) suggestion.weightGrams ?: 0 else grams) else it })",
    "                        if (grams != null) onWeightChange(e.exerciseId, grams)"
   ]
  },
  "R217": {
   "name": "WorkoutRepository.kt",
   "fn": "updateExerciseRests",
   "from": 215,
   "lines": [
    "    }",
    "",
    "    private suspend fun updateExerciseRests(planId: String, entryId: String, transform: (Exercise) -> Exercise) {",
    "        val row = dao.plan(planId) ?: return",
    "        val plan = json.decodeFromString<WorkoutPlan>(row.content)",
    "        val updated = plan.copy(exercises = plan.exercises.map { if (it.entryId == entryId) transform(it) else it },",
    "            updatedAt = System.currentTimeMillis())",
    "        dao.putPlan(PlanRow(updated.id, json.encodeToString(updated), updated.updatedAt))"
   ]
  },
  "M45": {
   "name": "Models.kt",
   "fn": "Exercise",
   "from": 43,
   "lines": [
    "    val alternativeLoads: ExtraLoads = ExtraLoads(),",
    ") {",
    "    val startingWeight: Int? get() = if (weighted) weightGrams ?: 0 else null",
    "    val isWarmup: Boolean get() = mode == ExerciseMode.TIME && name.trim().equals(\"Rozgrzewka\", ignoreCase = true)",
    "    val effectiveWorkTransition: Transition get() = if (isWarmup) Transition.AUTO else workTransition",
    "    fun restAfter(): Int = restAfterSeconds ?: restSeconds",
    "    fun target(set: Int): Int = targets.getOrElse(set) { targets.lastOrNull() ?: 8 }",
    "    fun duration(): Int = when (mode) {"
   ]
  },
  "E332": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 330,
   "lines": [
    "        } ?: return Suggestion(if (entry.weighted) preparedWeight?.weightGrams ?: entry.startingWeight else null, entry.seconds)",
    "        val old = previousSession.plan.exercises.first { it.exerciseId == entry.exerciseId }",
    "        val results = previousSession.steps.filter { it.entryId == old.entryId && it.kind == StepKind.WORK }.mapNotNull { previousSession.results[it.id] }",
    "        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.startingWeight",
    "        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt",
    "        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS",
    "        val editedTime = entry.secondsEditedAt > previousSession.startedAt",
    "        val timeIncrease = old.entryId in previousSession.timeIncreases && entry.mode == ExerciseMode.TIME && !editedTime"
   ]
  },
  "E337": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 335,
   "lines": [
    "        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS",
    "        val editedTime = entry.secondsEditedAt > previousSession.startedAt",
    "        val timeIncrease = old.entryId in previousSession.timeIncreases && entry.mode == ExerciseMode.TIME && !editedTime",
    "        return Suggestion(",
    "            weightGrams = if (!entry.weighted) null else if (manuallyPrepared) preparedWeight!!.weightGrams else lastWeight?.let { it + if (increase) entry.incrementGrams else 0 },",
    "            seconds = if (entry.mode == ExerciseMode.TIME && !editedTime) old.seconds + if (timeIncrease) old.incrementSeconds else 0 else entry.seconds,",
    "            increased = increase || timeIncrease, previous = results,",
    "        )"
   ]
  },
  "E333": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 331,
   "lines": [
    "        val old = previousSession.plan.exercises.first { it.exerciseId == entry.exerciseId }",
    "        val results = previousSession.steps.filter { it.entryId == old.entryId && it.kind == StepKind.WORK }.mapNotNull { previousSession.results[it.id] }",
    "        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.startingWeight",
    "        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt",
    "        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS",
    "        val editedTime = entry.secondsEditedAt > previousSession.startedAt",
    "        val timeIncrease = old.entryId in previousSession.timeIncreases && entry.mode == ExerciseMode.TIME && !editedTime",
    "        return Suggestion("
   ]
  },
  "E331": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 329,
   "lines": [
    "            }",
    "        } ?: return Suggestion(if (entry.weighted) preparedWeight?.weightGrams ?: entry.startingWeight else null, entry.seconds)",
    "        val old = previousSession.plan.exercises.first { it.exerciseId == entry.exerciseId }",
    "        val results = previousSession.steps.filter { it.entryId == old.entryId && it.kind == StepKind.WORK }.mapNotNull { previousSession.results[it.id] }",
    "        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.startingWeight",
    "        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt",
    "        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS",
    "        val editedTime = entry.secondsEditedAt > previousSession.startedAt"
   ]
  },
  "E334": {
   "name": "WorkoutEngine.kt",
   "fn": "suggest",
   "from": 332,
   "lines": [
    "        val results = previousSession.steps.filter { it.entryId == old.entryId && it.kind == StepKind.WORK }.mapNotNull { previousSession.results[it.id] }",
    "        val lastWeight = results.lastOrNull { it.weightGrams != null }?.weightGrams ?: old.weightGrams ?: entry.startingWeight",
    "        val manuallyPrepared = preparedWeight != null && preparedWeight.updatedAt > previousSession.startedAt",
    "        val increase = !manuallyPrepared && achieved(previousSession, old) && entry.progression && entry.weighted && entry.mode == ExerciseMode.REPS",
    "        val editedTime = entry.secondsEditedAt > previousSession.startedAt",
    "        val timeIncrease = old.entryId in previousSession.timeIncreases && entry.mode == ExerciseMode.TIME && !editedTime",
    "        return Suggestion(",
    "            weightGrams = if (!entry.weighted) null else if (manuallyPrepared) preparedWeight!!.weightGrams else lastWeight?.let { it + if (increase) entry.incrementGrams else 0 },"
   ]
  },
  "A58": {
   "name": "MainActivity.kt",
   "fn": "startWorkout",
   "from": 56,
   "lines": [
    "            scope.launch { try { block() } catch (e: Exception) { snackbar.showSnackbar(e.localizedMessage ?: \"Nie udało się zapisać. Spróbuj ponownie.\") } finally { busy = false } }",
    "        }",
    "        fun startWorkout(prepared: WorkoutPlan) {",
    "            run {",
    "                val session = app.repository.start(prepared)",
    "                sessionId = session.id",
    "                if (Build.VERSION.SDK_INT >= 33) permission.launch(Manifest.permission.POST_NOTIFICATIONS)",
    "                WorkoutService.start(this@MainActivity)"
   ]
  },
  "S112": {
   "name": "WorkoutService.kt",
   "fn": "onStartCommand",
   "from": 110,
   "lines": [
    "            }",
    "        }",
    "        return START_STICKY",
    "    }",
    "",
    "    private fun notification(s: WorkoutSession?): Notification {",
    "        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)",
    "        val step = s?.current"
   ]
  },
  "E111": {
   "name": "WorkoutEngine.kt",
   "fn": "recover",
   "from": 109,
   "lines": [
    "        val waitingWarmup = s.waiting && steps.getOrNull(s.index) != s.current",
    "        val readyWarmup = s.awaitingStart && s.exercise()?.isWarmup == true && s.current?.kind == StepKind.WORK",
    "        if (s.bootId == boot) {",
    "            if (readyWarmup) return startTimer(s.copy(steps = steps), mono)",
    "            if (steps == s.steps) return s",
    "            return s.copy(steps = steps, waiting = s.waiting && !waitingWarmup,",
    "                deadlineMs = if (waitingWarmup) mono else s.deadlineMs,",
    "                remainingMs = if (waitingWarmup) null else s.remainingMs, revision = s.revision + 1)"
   ]
  },
  "S31": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 29,
   "lines": [
    "                NotificationChannel(CHANNEL, \"Aktywny trening\", NotificationManager.IMPORTANCE_LOW).apply { description = \"Czas i sterowanie treningiem\" })",
    "        }",
    "        startForeground(NOTIFICATION, notification(null))",
    "        scope.launch {",
    "            var previous: WorkoutSession? = null",
    "            var voiceEnabled: Boolean? = null",
    "            combine(app.repository.state.filter { it.loaded }.map { it.active }.distinctUntilChanged(), app.preferences.state) { current, settings ->",
    "                current to settings"
   ]
  },
  "S52": {
   "name": "WorkoutService.kt",
   "fn": "onCreate",
   "from": 50,
   "lines": [
    "                previous = current",
    "                if (current == null) {",
    "                    // Let the 1.2-second bell finish before releasing the player.",
    "                    delay(1400)",
    "                    if (app.repository.state.value.active == null) stopSelf()",
    "                }",
    "            }",
    "        }"
   ]
  },
  "S167": {
   "name": "WorkoutService.kt",
   "fn": "onDestroy",
   "from": 165,
   "lines": [
    "    private fun releaseBell() { bell?.release(); bell = null }",
    "    private fun releaseWakeLock() { if (wakeLock?.isHeld == true) wakeLock?.release(); wakeLock = null }",
    "    override fun onDestroy() { scope.cancel(); speaker?.close(); releaseWakeLock(); releaseBell(); super.onDestroy() }",
    "    companion object {",
    "        private const val CHANNEL = \"active_workout\"",
    "        private const val NOTIFICATION = 41",
    "        private const val START_TIMER = \"gym.startTimer\"",
    "        private const val PAUSE = \"gym.pause\""
   ]
  },
  "Z12": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 10,
   "lines": [
    "      \"exercises\": [",
    "        {",
    "          \"entryId\": \"542ca6da-7976-5ce5-abc5-404683ff37aa\",",
    "          \"exerciseId\": \"f0320689-69cd-510f-9473-9e6414b6cf03\",",
    "          \"name\": \"Rozgrzewka\",",
    "          \"sets\": 1,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z29": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 27,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"f0aa83de-816f-50d8-9326-f5472edd757e\",",
    "          \"exerciseId\": \"0fad91db-1de5-5e1d-ae8c-690b8273dfc0\",",
    "          \"name\": \"Wyciskanie sztangi leżąc\",",
    "          \"sets\": 3,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z43": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 41,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"0f6d9b03-494f-53ad-bc68-df070033f21a\",",
    "          \"exerciseId\": \"4c0d1eb0-7fbc-54d7-a502-2674b168689d\",",
    "          \"name\": \"Wiosłowanie sztangą w opadzie\",",
    "          \"sets\": 3,",
    "          \"repMin\": 8,",
    "          \"targets\": ["
   ]
  },
  "Z57": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 55,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"66d62bf5-bb11-52d3-aadb-2b3df670428d\",",
    "          \"exerciseId\": \"cb227d20-5299-5c36-ba7f-aa1b795ae349\",",
    "          \"name\": \"Wyciskanie hantli nad głowę\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z75": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 73,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"fa21eed1-f20a-5815-83db-4baebba564c6\",",
    "          \"exerciseId\": \"4a720e79-04d0-5cb5-a35e-25dcd7e98b40\",",
    "          \"name\": \"Rozpiętki\",",
    "          \"sets\": 3,",
    "          \"repMin\": 12,",
    "          \"targets\": ["
   ]
  },
  "Z89": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 87,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"c9b2c60e-4c19-5a38-b8f9-4b8f50471e00\",",
    "          \"exerciseId\": \"2cd00c12-4c79-50f1-bb66-f174b756dc29\",",
    "          \"name\": \"Wznosy bokiem\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z103": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 101,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"cf2fd15d-c207-51bd-8686-42d18bf5a26d\",",
    "          \"exerciseId\": \"0459d158-5acb-5016-b993-fc9df4389d13\",",
    "          \"name\": \"Wyciskanie francuskie\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z119": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 117,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"f3cd4741-9d2a-5795-8651-3d05a7dc52b0\",",
    "          \"exerciseId\": \"af88ca58-13c4-5d72-9cb9-fe69dcd81ff0\",",
    "          \"name\": \"Uginanie młotkowe\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z142": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 140,
   "lines": [
    "      \"exercises\": [",
    "        {",
    "          \"entryId\": \"c32551dd-ac95-5124-8693-82fda19df1b1\",",
    "          \"exerciseId\": \"f0320689-69cd-510f-9473-9e6414b6cf03\",",
    "          \"name\": \"Rozgrzewka\",",
    "          \"sets\": 1,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z159": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 157,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"6f334247-6357-5ce8-9ec6-65a2719377e8\",",
    "          \"exerciseId\": \"3b6f26bc-7363-5ccc-af1e-ba80eb43402b\",",
    "          \"name\": \"Box squat\",",
    "          \"sets\": 3,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z173": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 171,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"3956ca7b-3331-5b21-be07-2ed3499506c2\",",
    "          \"exerciseId\": \"01cbf21e-1cba-51b4-864b-87ec1e6b59b5\",",
    "          \"name\": \"Żurawie\",",
    "          \"sets\": 3,",
    "          \"repMin\": 8,",
    "          \"targets\": ["
   ]
  },
  "Z189": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 187,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"9d18595a-c2d0-5280-8f76-9184276b9f14\",",
    "          \"exerciseId\": \"e7e26cd9-e05d-5b33-86c3-f44b34ae3bc0\",",
    "          \"name\": \"Bułgary\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z204": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 202,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"27ed7434-092c-560b-9440-08966dc8e7e8\",",
    "          \"exerciseId\": \"8f88196f-55fa-5e0e-933d-d54f4d8fda29\",",
    "          \"name\": \"Łydka jednonóż na podwyższeniu\",",
    "          \"sets\": 3,",
    "          \"repMin\": 12,",
    "          \"targets\": ["
   ]
  },
  "Z222": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 220,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"a0d7f37b-076f-52da-b48b-5fe73c118d11\",",
    "          \"exerciseId\": \"f4d74aea-404c-5bde-b843-93724c0a95fd\",",
    "          \"name\": \"Przywodziciel w desce bokiem\",",
    "          \"sets\": 3,",
    "          \"repMin\": 15,",
    "          \"targets\": ["
   ]
  },
  "Z242": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 240,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"e0465083-6d2a-501b-a4da-42e4c79515b5\",",
    "          \"exerciseId\": \"e6c1e170-bd19-59d1-9134-eef6a11b6aa0\",",
    "          \"name\": \"Core, stopy i guma\",",
    "          \"sets\": 1,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z266": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 264,
   "lines": [
    "      \"exercises\": [",
    "        {",
    "          \"entryId\": \"42dd7e09-bca3-5fd5-add5-d4c3a7a8c36c\",",
    "          \"exerciseId\": \"f0320689-69cd-510f-9473-9e6414b6cf03\",",
    "          \"name\": \"Rozgrzewka\",",
    "          \"sets\": 1,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z283": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 281,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"71b070ec-d33f-5390-877e-76aaf5eb5fd2\",",
    "          \"exerciseId\": \"d51a063d-1aae-51f8-816e-52594eb5d845\",",
    "          \"name\": \"Podciąganie\",",
    "          \"sets\": 3,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z300": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 298,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"e6244b2d-8673-555a-a58e-7fb4ad42e91a\",",
    "          \"exerciseId\": \"3de93233-4db1-5d57-b813-55820a1cd267\",",
    "          \"name\": \"Wyciskanie hantli na skosie\",",
    "          \"sets\": 3,",
    "          \"repMin\": 8,",
    "          \"targets\": ["
   ]
  },
  "Z314": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 312,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"896202d7-4698-50a9-b873-aa66f9c282ea\",",
    "          \"exerciseId\": \"2bad6580-061c-51de-b4c6-9b38cebd2d65\",",
    "          \"name\": \"Wiosłowanie hantlem jednorącz\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z329": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 327,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"3f0c3428-f431-511e-af90-7e5dadb718bd\",",
    "          \"exerciseId\": \"8b2d8abd-6daf-5922-bfd3-b63c99995564\",",
    "          \"name\": \"Y raise\",",
    "          \"sets\": 3,",
    "          \"repMin\": 12,",
    "          \"targets\": ["
   ]
  },
  "Z343": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 341,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"9ea50e7e-911f-5911-953e-aab8b31b70b4\",",
    "          \"exerciseId\": \"2cd00c12-4c79-50f1-bb66-f174b756dc29\",",
    "          \"name\": \"Wznosy bokiem\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z357": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 355,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"f0ab18fb-5e3a-5cbb-a663-f0041c5d56f9\",",
    "          \"exerciseId\": \"2260b314-2c59-55aa-b42d-ea8a66a03104\",",
    "          \"name\": \"Ściąganie gumy z góry na triceps\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z379": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 377,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"a1348614-5c4f-522e-bd18-5dbd812993fd\",",
    "          \"exerciseId\": \"bd65d4f6-db28-5b59-a815-49037ea1f231\",",
    "          \"name\": \"Uginanie z supinacją w oparciu o kolano\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z403": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 401,
   "lines": [
    "      \"exercises\": [",
    "        {",
    "          \"entryId\": \"f977f541-c890-5445-9cd1-165b4e661410\",",
    "          \"exerciseId\": \"f0320689-69cd-510f-9473-9e6414b6cf03\",",
    "          \"name\": \"Rozgrzewka\",",
    "          \"sets\": 1,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z420": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 418,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"39e1626c-4657-5732-af6d-a31db1c5e9b7\",",
    "          \"exerciseId\": \"9b3801a7-fe0b-5f56-9078-5b42dcd93b22\",",
    "          \"name\": \"RDL\",",
    "          \"sets\": 3,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  },
  "Z434": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 432,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"cd21eb57-064f-58eb-b8ef-7d5b8762cfb2\",",
    "          \"exerciseId\": \"0b1249d1-449b-58e7-a1ee-06f4c80adbf6\",",
    "          \"name\": \"Krzesełko przy ścianie\",",
    "          \"sets\": 3,",
    "          \"repMin\": 8,",
    "          \"targets\": ["
   ]
  },
  "Z453": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 451,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"7692bb83-e312-5408-bce6-728f09e933f7\",",
    "          \"exerciseId\": \"c19dcd49-9064-5a18-93e4-5d9615c1d00f\",",
    "          \"name\": \"Glute bridge jednonóż\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z470": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 468,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"defb529d-48c7-5b05-880f-c00042c1db47\",",
    "          \"exerciseId\": \"14f48176-7903-51fe-a4c0-9809f6ac8818\",",
    "          \"name\": \"Ćwiczenie na piszczelowy\",",
    "          \"sets\": 3,",
    "          \"repMin\": 12,",
    "          \"targets\": ["
   ]
  },
  "Z486": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 484,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"c459a456-27b7-5c41-abfe-e8048d0f94bb\",",
    "          \"exerciseId\": \"e91ddca9-a3ab-5bbf-ae00-93e00a0a7234\",",
    "          \"name\": \"Ćwiczenie na odwodziciel\",",
    "          \"sets\": 3,",
    "          \"repMin\": 10,",
    "          \"targets\": ["
   ]
  },
  "Z502": {
   "name": "starter-plans.json",
   "fn": "starter-plans.json",
   "from": 500,
   "lines": [
    "        },",
    "        {",
    "          \"entryId\": \"c0091024-57d9-5dde-9791-d6bb7eaaa11b\",",
    "          \"exerciseId\": \"e6c1e170-bd19-59d1-9134-eef6a11b6aa0\",",
    "          \"name\": \"Core, stopy i guma\",",
    "          \"sets\": 1,",
    "          \"repMin\": 6,",
    "          \"targets\": ["
   ]
  }
 }
};
