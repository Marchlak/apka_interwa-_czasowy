# INTERWAŁ — demo Android

Natywna aplikacja treningowa w Kotlinie i Jetpack Compose. Działa offline, bez konta i backendu. Minimum Android 7 (API 24).

## Uruchomienie

1. Otwórz katalog projektu w Android Studio i zsynchronizuj Gradle.
2. Użyj JDK 21, Android SDK 37.0 i emulatora lub telefonu z Androidem 7+.
3. Uruchom konfigurację `app` albo zbuduj APK:

```bash
./gradlew :app:assembleDebug
```

Wynik: `app/build/outputs/apk/debug/app-debug.apk`. Kopia gotowego dema: `artifacts/interwal-demo.apk` (plik generowany, poza Gitem).

Instalacja na urządzeniu podłączonym przez ADB:

```bash
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n com.example.gymtracker/.MainActivity
```

Zwykłe zamknięcie i uruchomienie aplikacji oraz aktualizacja przez `adb install -r` zachowują plany, ciężary i historię. Odinstalowanie aplikacji, „Wyczyść dane” i „Wipe Data” emulatora usuwają lokalne zapisy.

Projekt zachowuje AGP 9.4.1 i Gradle 9.6.0 z początkowego szkieletu. AGP dostarcza Kotlin 2.2.10; wtyczki Compose i serializacji mają zgodną wersję. Wersje zależności są przypięte w `gradle/libs.versions.toml`. `local.properties` z lokalną ścieżką SDK nie trafia do repozytorium.

## Wgranie na telefon podłączony do stacjonarki

Na Dellu, w katalogu repozytorium, uruchom:

```bash
./tools/wgraj-na-telefon.sh
```

Skrypt buduje aktualną wersję debug na Dellu, przesyła APK przez `ssh desktop` i instaluje je przez USB. Na stacjonarce musi działać ADB z `~/Android/Sdk/platform-tools/adb` lub z `PATH`. Podłącz jeden telefon z włączonym debugowaniem USB i zaakceptuj na nim klucz stacjonarki. Po instalacji skrypt wyświetla wersję odczytaną z telefonu.

Kolejne aktualizacje buduj na Dellu z tym samym kluczem podpisującym. Polecenie `adb install -r` zachowuje dane aplikacji, w tym plany i historię. Android odrzuci aktualizację podpisaną innym kluczem.

## Pierwszy trening

- Jeśli w ćwiczeniu z obciążeniem brakuje ciężaru, przycisk „Uzupełnij ciężary” na liście planów i w szczegółach przenosi do pierwszego pustego pola. W przygotowaniu ten sam przycisk prowadzi do pierwszego pozostałego braku. Wpisane 0 kg jest poprawne. Po uzupełnieniu wszystkich wymaganych pól można rozpocząć trening. Na liście planów dotknij liczby z ołówkiem w kolumnie KG, żeby zmienić ciężar. W przygotowaniu dotknięcie komunikatu z nazwą ćwiczenia przenosi do błędnie wypełnionego pola. Wpisany ciężar, zapisane ustawienia i wyniki poprzednich treningów są uwzględniane przy starcie. Przed startem możesz też wybrać „Dostosuj trening” w szczegółach gotowego planu. Hantle: masa jednej sztuki. Sztanga: masa całkowita. Każda poprawnie wpisana wartość zapisuje się od razu dla danego ćwiczenia, również po wyjściu z przygotowania bez startu treningu. Puste lub niepoprawne pole nie usuwa ostatniej poprawnej wartości.
- Przed „Zaczynam trening” widoczny jest szacowany czas całego planu: rozgrzewka, serie, obie strony i przerwy. Serie na powtórzenia bez własnego limitu trwają w szacunku 45 s, punkty odhaczane po 60 s; szczegóły otwiera ikona informacji. Dodatkowe pauzy i oczekiwanie na potwierdzenie nie są uwzględnione.
- Przy każdym ćwiczeniu w przygotowaniu treningu i edytorze planu ustawiasz osobno przerwę między jego seriami oraz przerwę przed następnym ćwiczeniem (0–3600 s; 0 wyłącza dany rodzaj przerwy). Czasy zapisują się dla tego ćwiczenia w tym planie i przeliczają szacowany czas przed startem. W serii łączonej odpoczynek następuje po ostatnim ćwiczeniu rundy; między partnerami i między stronami nie ma dodatkowej przerwy. Po ostatnim ćwiczeniu trening kończy się bez odpoczynku. Starsze plany zachowują dotychczasowe czasy do ich zmiany. Dawne wspólne ustawienie nie nadpisuje już planów.
- W planie i przygotowaniu każdego ćwiczenia widoczne są obciążenie oraz wyniki wszystkich serii z jego ostatniego zakończonego treningu. Podczas ćwiczenia i w zapowiedzi następnego etapu widoczny jest poprzedni wynik tej samej serii i strony, z rzeczywistym ciężarem. Brak zapisu nie jest zastępowany wynikiem ze starszej sesji. Ćwiczenia bez obciążenia pokazują „Bez dodatkowego ciężaru”.
- W edytorze „Potwierdź koniec ćwiczenia” jest dostępne wyłącznie w trybie „Na czas”. Opcja „Dodatkowy ciężar” i potwierdzanie końca ćwiczenia mają same etykiety, bez dodatkowych opisów.
- Dla wyciskania nad głowę można wybrać dipy. Warianty mają oddzielną historię.
- Rozgrzewka zaczyna się automatycznie i po odliczeniu przechodzi dalej. Pozostałe serie na czas uruchamiasz przyciskiem „Start”, osobno dla każdej strony. Domyślnie ćwiczenie kończysz zapisem lub przejściem bez wyniku; odpoczynek kończy się automatycznie.
- Rozgrzewka korzysta z niebieskiego pasa odliczania i tabeli następnego ćwiczenia jak przerwa. Przyciski −5/+5 zmieniają czas bieżącej rozgrzewki. W opcjach rozgrzewki w niebieskim pasie są wskazówki, zapis bez wyniku i pomijanie przez przytrzymanie.
- Ekran treningu i przerwy mieści się bez przewijania. W dzienniku serii widzisz wyniki poprzedniego treningu obok bieżącej serii. Dotknij zapisanej serii, aby rozwinąć korektę w tabeli. Ciężar odblokowujesz przytrzymaniem. Kafelki kończą się na celu bieżącej serii (dla celu 8 pokazują 1–8). Wynik ponad cel wpiszesz przyciskiem „+” lub ręcznie. Ikona informacji pokazuje opis ćwiczenia, jeśli został wpisany. W poziomie ekran dzieli się na dwie kolumny.
- W zapowiedzi podczas odpoczynku widać oba czasy przerw w formacie minuty:sekundy. Podczas odpoczynku przyciski −5 s i +5 s korygują tylko bieżącą przerwę i od razu aktualizują jej długość.
- Ikona „Ustaw długość przerw” na ekranie odpoczynku otwiera edycję pełnej długości (0–3600 s, przyciski co 5 s). Okno wskazuje ćwiczenie i rodzaj przerwy. „Zapisz na stałe” zmienia bieżącą i kolejne przerwy tego rodzaju przy tym ćwiczeniu, również na kolejne treningi tego planu. Uwzględnia już odliczony czas i zachowuje wyniki. 0 wyłącza ten rodzaj przerwy i przechodzi dalej. Jeśli nowy dodatni czas już minął, następuje zwykłe przejście lub oczekiwanie na potwierdzenie, zgodnie z ustawieniem ćwiczenia.
- Podczas rozgrzewki, ćwiczeń na czas i przerwy zapowiedź następnej serii lub ćwiczenia pokazuje „Przygotuj … kg” dla ćwiczeń z obciążeniem. Dotknij obciążenia z ołówkiem lub przytrzymaj −5 s / +5 s w panelu odliczania, aby ustawić ciężar nadchodzącej serii w bieżącym treningu.
- „Pomiń ćwiczenie” wymaga przytrzymania przycisku. Krótkie dotknięcie niczego nie pomija. Pominięcie zachowuje wcześniejsze serie.
- Strzałka „Cofnij o jeden etap” wraca do poprzedniego odwiedzonego etapu, również przerwy. Z ćwiczenia po przerwie wraca do tej przerwy i uruchamia jej pełny czas, zachowując wynik poprzedniej serii. Kolejne cofnięcie wraca do serii i cofa jej wynik. Działa również po ponownym otwarciu aplikacji.
- Start serii sygnalizuje gong, start przerwy osobny, wyższy dzwon. W serii na powtórzenia zegar startuje automatycznie. Domyślnie odlicza 45 s, a w edytorze można wpisać własny czas (0 przywraca 45 s). Pod nazwą ćwiczenia widać czas od startu i czas docelowy, a u góry czas pozostały lub przekroczenie z plusem. Gdy czas serii minie i aplikacja czeka na potwierdzenie, od razu zabrzmi niski dwutonowy alarm. Kolejne sygnały rozdziela 5 s, 4 s, 3 s, 2 s, a następnie 1 s aż do potwierdzenia lub pominięcia serii. Od 14. sekundy przekroczenia Android odtwarza sekundową pętlę. Dotyczy to zarówno serii na powtórzenia, jak i ćwiczeń na czas. Przerwy i automatyczne przejścia zachowują pojedynczy dzwonek. Domyślny timer nie zapisuje powtórzeń i nie uruchamia przerwy bez Twojej decyzji. Dźwięki działają offline i korzystają z głośności multimediów. Dźwięk i wibrację można wyłączyć osobno w ustawieniach.
- Lektor po dzwonku zapowiada po polsku nazwę rozpoczynającego się ćwiczenia, numer serii i stronę. Działa także w tle; nie powtarza zapowiedzi przy zmianie ciężaru, długości przerwy ani pauzie. W Ustawienia → Lektor można go wyłączyć niezależnie od dzwonka. Wymaga zainstalowanego polskiego głosu offline w systemowej zamianie tekstu na mowę. W Ustawienia → Lektor widać jego dostępność; „Sprawdź lektora” odtwarza próbkę, a „Pobierz polski głos” otwiera instalację głosów. Po pobraniu aplikacja sprawdza głos ponownie bez restartu treningu. Lektor używa głośności multimediów, niezależnie od głośności dzwonka.
- Kartę „Trening w toku” na ekranie planów można zamknąć przyciskiem „Zakończ trening”. Po potwierdzeniu sesja trafia do historii z zachowanymi wynikami, a timer i powiadomienie kończą działanie.
- Wyniki poprawisz z ekranu przerwy, przez ikonę wyników podczas treningu lub z historii.
- W edytorze planu ustawiasz serie, indywidualne cele powtórzeń, czas, przerwy, strony, obciążenie, kroki progresji i tryby przejścia. „Połącz z poprzednim” tworzy serię łączoną; odpoczynek następuje po ostatnim ćwiczeniu grupy. Zmiana kolejności odłącza przenoszone ćwiczenie od grupy.

## Progresja

Każde ćwiczenie liczy progres niezależnie. Wszystkie wymagane serie, a w ćwiczeniu jednostronnym obie strony, muszą osiągnąć przynajmniej swój cel przy tym samym ciężarze. Brak wyniku, pominięta seria lub różne ciężary nie spełniają tego warunku. Domyślny krok wynosi 1,25 kg, można ustawić np. 0,5 kg. Podwyżka jest propozycją na kolejny trening i można ją nadpisać przed startem.

Ręczny ciężar wpisany w przygotowaniu po ostatniej sesji zastępuje jej propozycję. Po kolejnym treningu znów obowiązują jego rzeczywiste wyniki i reguły progresji. Propozycja jest wyliczana z ostatniej sesji; wielokrotne otwarcie ekranu nie nalicza kolejnych podwyżek. Korekta ostatniej sesji przelicza propozycję. Starsze poprawki nie zmieniają późniejszych ciężarów. Nie ma automatycznego obniżania ciężaru.

Dla ćwiczeń czasowych przycisk po serii lub w podsumowaniu zwiększa cel kolejnej sesji o ustawiony krok (domyślnie 5 s), raz na ćwiczenie i sesję. Ponowne dotknięcie cofa zmianę. Ręczna zmiana czasu w edytorze planu ma pierwszeństwo przed starszą propozycją.

## Dane i praca w tle

- Room przechowuje plany i kompletne migawki sesji jako wersjonowany JSON; DataStore przechowuje ustawienia dźwięku, wibracji i ekranu. Schemat Room jest w `app/schemas`.
- Każdy plan, wpis ćwiczenia, ćwiczenie, sesja i krok mają stabilne identyfikatory. Powtarzające się ćwiczenie, np. wznosy bokiem, współdzieli historię między planami. Ciężary zapisują się jako całkowite gramy.
- Silnik domenowy nie zależy od Androida. Każda zmiana sesji ma numer rewizji. Transakcja odrzuca powtórzone polecenie ze starą rewizją; zapis serii i przejście etapu są atomowe.
- Trwający trening przechowuje kopię planu. Edycja lub usunięcie planu nie zmienia poprzednich sesji.
- Foreground service prowadzi aktywny timer i powiadomienie. Blokada CPU działa podczas odliczania i dźwiękowych przypomnień o zapisie serii. Zwalnia się w pauzie, po zakończeniu i przy oczekiwaniu bez przypomnień. Czas bazuje na zegarze monotonicznym.
- Odmowa powiadomień nie blokuje zapisu ani timera. Sygnały respektują ustawienia telefonu. Wymuszone zatrzymanie przez system/użytkownika kończy działanie usługi do ponownego uruchomienia aplikacji.
- Po ponownym otwarciu aplikacji aktywna sesja wraca. Po restarcie telefonu wraca w pauzie z pełnym czasem bieżącego etapu; nie zalicza niepotwierdzonych serii. Po dłuższej przerwie w działaniu procesu silnik nie dopisuje wyników kilku nieobserwowanych etapów naraz.
- Interfejsy `PlanRepository` i `SessionRepository` oddzielają zapis od widoków i silnika. Następny etap z serwerem powinien dodać synchronizację repozytoriów, uwierzytelnianie i rozwiązywanie konfliktów rewizji; nie wymaga zastępowania interfejsu treningu.

## Plan źródłowy

Oryginał: `plan tomek (1).rtf`. Czytelna wersja: `docs/plan-treningowy.md`. Startowe dane aplikacji: `app/src/main/assets/starter-plans.json`.

Cztery treningi są importowane raz. Uzgodnione przerwy: główne ćwiczenia 180 s; izolacje i krzesełko 90 s; glute bridge i rundy triceps–biceps 120 s. Przed następnym ćwiczeniem: 120 s po dużych ruchach i glute bridge, 90 s po izolacjach; w DÓŁ A po box squacie i żurawiach 180 s. Odpoczynek następuje po obu stronach lub całej rundzie serii łączonej. Po rozgrzewce i ostatniej serii planu nie ma przerwy. Jednorazowa aktualizacja `starter-rests-v2` zmienia wyłącznie przerwy istniejących wpisów czterech startowych planów, bez odtwarzania usuniętych planów i zmiany kopii planów, historii, ciężarów ani aktywnej sesji. Kolejne ręczne zmiany przerw są zachowywane. Oryginalne zalecenia autora pozostają w `docs/plan-treningowy.md`. Rozgrzewka: 300 s. Krzesełko: 10 s; deska bokiem: 20 s na stronę. Aktualizacja `starter-remove-core-v1` usuwa pozycję „Core, stopy i guma” z DÓŁ A i DÓŁ B. Kopie planów, historia i rozpoczęte treningi zachowują swoje wpisy. Bieganie i masaż są wskazówkami tygodniowymi, bez dopisywania parametrów nieobecnych w źródle.

## Weryfikacja

```bash
./gradlew :app:testDebugUnitTest :app:lintDebug
./gradlew :app:connectedDebugAndroidTest
```

Testy jednostkowe obejmują progresję, różne ciężary, brak wyniku, jednostronność, superserie, pauzę, przejścia, pomijanie, cofanie serii, korekty długości przerw, zapowiedzi lektora, sygnały etapów, korekty, czas i import. Testy na emulatorze obejmują trwałość Room i jednorazowy import, ochronę przed podwójnym zapisem, cały trening z korektą historii, edycję planu i odtworzenie ekranu, pracę w tle oraz blokadę ekranu przy wyłączonych powiadomieniach.

Dodatkowo sprawdzany jest zapis ciężarów bez startu treningu, kolejność szybkich zmian i odtworzenie po ponownym otwarciu bazy.

`WorkoutSpeakerDeviceTest` sprawdza polską zapowiedź oczekującą na inicjalizację, zakończenie mowy oraz anulowanie zapowiedzi przed gotowością silnika. Uruchamiaj te testy na osobnym emulatorze z pobranym polskim głosem, również bez internetu. Gdy głosu brakuje, są pomijane; argument instrumentacji `-e requirePolishVoice true` wymaga jego obecności. Nie uruchamiają UI ani treningu.

`WorkoutLayoutTest` sprawdza widoczność kontrolek bez przewijania w pionie, przy czcionce 130% i w poziomie oraz zapis, zmianę ciężaru, pauzę, korektę serii, cofanie przez przerwy i pomijanie wyłącznie po przytrzymaniu (w tym anulowanie gestu i zmianę etapu podczas przytrzymania). Te testy używają sesji w pamięci, bez dopisywania treningów do bazy.

W `gradle.properties` włączono `android.injected.androidTest.leaveApksInstalledAfterRun=true`, aby Gradle nie odinstalowywał aplikacji po testach i nie usuwał jej danych. Zachowaj to ustawienie, jeśli korzystasz z własnych planów na emulatorze.

Testy urządzenia używają własnych planów i usuwają je po zakończeniu. Nie dodają przykładowych wyników do historii użytkownika. Zrzuty testowego przebiegu trafiają do `/sdcard/Download/gym-*.png`. Nie uruchamiaj testów UI w trakcie własnego aktywnego treningu.

Zweryfikowane środowisko: emulator Pixel 6, Android 15 (API 35), a także pełny przebieg treningu przy 360×640 dp i czcionce powiększonej do 130%. Android Lint: 0 błędów; ostrzeżenia dotyczą wyłącznie dostępnych nowszych wersji zależności. Do sprawdzenia na fizycznym telefonie pozostają zachowanie konkretnej nakładki producenta, dźwięk i wibracja. Demo nie jest publikacją w Google Play.

## Nauka Kotlin/JVM i Androida

Ćwiczenia: `../android_lab`. [Roadmapa](</home/marchlak/Documents/Obsidian Vault/Programming/Android/Roadmapa Android.md>), [postęp i punkt wznowienia](</home/marchlak/Documents/Obsidian Vault/Programming/Android/Postępy.md>) są w Obsidianie.

Aby zacząć, napisz „Zaczynamy sesję Android”. Agent czyta bieżący postęp, zadaje jedno pytanie i pomaga stopniowo; implementacje piszesz sam.
