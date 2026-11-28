# Týden · Wochenplan — v0.12.1

Ein Wochenplaner fürs iPad: Kalender, Essensplan, Einkaufsliste und ein Notizblock
für den Apple Pencil. Alles liegt in einer statischen Webseite. Die Daten bleiben
auf dem Gerät, auf Wunsch gleichen alle Geräte der Familie über Firebase ab.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Gerüst, alle Dialoge |
| `app.css` | Gestaltung, saisonale Farben, Druckbild |
| `app.js` | Kalenderwoche, Jahreszeit, Kalender-Tab, Google-Anbindung, Druck |
| `essen.js` | Essensplan, Würfellogik, Rezeptkartei, Einkaufsliste |
| `backen.js` | **Die Backrezepte**, der Backen-Tab und sein Einkaufszettel |
| `monat.js` | Monatsübersicht, Vorhaben als Balken, Feiertage |
| `tasten.js` | Sonderzeichenleiste über der Tastatur |
| `notizen.js` | Zeichenfläche für den Pencil |
| `notizen-fest.js` | Dauerhafte Notizen mit Seiten und Unterpunkten |
| `erinnerungen.js` | Einkaufsliste an Apple Erinnerungen über einen Kurzbefehl |
| `sync.js` | Abgleich aller Geräte über Google Firebase |
| `github.js` | Rezepte vom Gerät ins Repository schreiben |
| `claude.js` | Rezept aus Foto oder Link, Vorschläge aus dem Vorrat |
| `rezepte.js` | **Die Rezepte.** Einzige Quelle für App und Kartendruck |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline-Betrieb und Homescreen-Symbol |
| `CHANGELOG.md` | Versionsstand und was sich geändert hat |
| `datenschutz.html` | Datenschutzerklärung, nötig für den Google-Produktionsmodus |

Die Version steht in `app.js` als `VERSION` und in `sw.js` als `CACHE`. Beide
müssen gleich sein, sonst behält der Offline-Speicher die alte Fassung.

## 1 · Auf GitHub Pages stellen

1. Auf github.com ein neues Repository anlegen, zum Beispiel `tyden`.
   **Öffentlich** ist in Ordnung, solange keine Schlüssel in den Dateien stehen —
   und das ist hier nicht der Fall.
2. Alle Dateien aus diesem Ordner hochladen (Add file → Upload files).
3. Settings → Pages → Source auf **Deploy from a branch**, Branch `main`, Ordner `/ (root)`.
4. Nach ein bis zwei Minuten läuft die Seite unter
   `https://<dein-name>.github.io/tyden/`.

### Auf dem iPhone

Genauso: Adresse in Safari öffnen → Teilen → **Zum Home-Bildschirm**. Die App erkennt
den kleinen Bildschirm und zeigt eine eigene Ansicht, am besten im Hochformat. Damit
das iPhone dieselben Daten sieht wie das iPad, den Abgleich einrichten (Abschnitt
*Alle Geräte abgleichen*).

### Auf dem iPad einrichten

Adresse in Safari öffnen → Teilen → **Zum Home-Bildschirm**. Danach startet die App
im Vollbild mit eigenem Symbol und läuft auch ohne Netz.

## 2 · Google Kalender verbinden

Die App liest Termine, sie schreibt nichts.

1. [console.cloud.google.com](https://console.cloud.google.com) öffnen, Projekt anlegen.
2. **APIs & Services → Library** → *Google Calendar API* suchen und aktivieren.
3. **APIs & Services → OAuth consent screen** → User Type *External*, App-Name eintragen,
   deine Google-Adresse als Test-User hinzufügen. Solange die App im Testmodus bleibt,
   genügt das; der Zugang muss dann etwa alle sieben Tage erneuert werden.
   Wer das nicht will, veröffentlicht den Consent Screen.
4. **APIs & Services → Credentials → Create Credentials → OAuth client ID**,
   Typ **Web application**.
   Unter *Authorized JavaScript origins* genau eintragen:
   `https://<dein-name>.github.io`
   (nur der Ursprung, ohne Pfad und ohne Schrägstrich am Ende)
5. Die erzeugte Client-ID kopieren, in der App oben rechts auf das Zahnrad,
   einfügen, **Mit Google verbinden**.

Die Anmeldung gilt für die laufende Sitzung. Nach einem Neustart der App genügt ein Klick
auf Verbinden.

## 3 · Claude verbinden (optional)

Für Rezepte aus Fotos und Links sowie Vorschläge aus dem Vorrat.

1. Bei [console.anthropic.com](https://console.anthropic.com) einen API-Schlüssel erzeugen.
2. In der App: Tab **Essen → Mit Claude → Zugang**, Schlüssel einfügen, speichern.

Der Schlüssel liegt ausschließlich im Browser dieses iPads. **Niemals** in eine Datei
schreiben, die ins Repository wandert. Abgerechnet wird pro Anfrage; ein Rezept aus
einem Foto kostet wenige Cent.

Für Links nutzt die App den Lesedienst `r.jina.ai`, weil Browser fremde Seiten sonst
nicht laden dürfen. Wenn eine Seite sich sperrt, einfach den Rezepttext in dasselbe
Feld einfügen — das funktioniert immer.

## 4 · Bedienung

**Woche** gilt für alle Tabs gemeinsam. Pfeile wechseln, *Heute* springt zurück.
Sonntags öffnet die App die kommende Woche, weil dann geplant wird.

**Kalender** zeigt die Google-Termine und pro Tag ein Notizfeld. Mit dem Pencil
schreibst du über Scribble direkt hinein. Termine, die über die Woche hinausgehen,
stehen am Montag mit *seit* und am Sonntag mit *bis*.

**Essen** würfelt die Woche nach festen Regeln: Wochenendgerichte nie unter der Woche,
keine Kategorie zweimal hintereinander, lange Gerichte bevorzugt aufs Wochenende,
nichts aus den letzten Wochen. Jeder Tag hat einen eigenen Würfel zum Nachziehen.

**Einkauf** bündelt die Zutaten nach Warengruppen. Grundnahrungsmittel wie Öl, Salz
oder getrocknete Gewürze landen im aufklappbaren Vorrat statt auf der Liste —
frische Kräuter dagegen immer auf der Liste, erkennbar an Einheiten wie Bund oder Zweige.

**Notizen** ist eine Zeichenfläche mit Druckerkennung. Der Handballen wird ignoriert,
sobald ein Stift erkannt wurde. Pro Kalenderwoche beliebig viele Seiten.

**Drucken** oben rechts: Bereiche einzeln auswählen, dann über AirPrint ausgeben.

## 5 · Rezepte pflegen

Im Tab Essen → **Rezeptkartei**. Jedes Rezept lässt sich bearbeiten und als *geprüft*
markieren; der Fortschritt steht in der Kopfzeile des Tabs.

Wenn du durch bist: **Rezepte exportieren**. Du bekommst eine neue `rezepte.js`, die
die alte im Repository ersetzt. Dieselbe Datei ist die Quelle für den Druck der
A7-Rezeptkarten und die A3-Tafel.

## Daten und Sicherung

Plan, Notizen und Rezepte liegen im Speicher des Browsers, Zeichnungen in IndexedDB.
Unter Zahnrad → **Sicherung speichern** bekommst du alles als JSON, einschließlich
aller Rezepte, Backrezepte und Wochennotizen mit Zeichnungen; *Sicherung laden*
spielt es zurück. Wer Safari-Daten löscht, löscht auch die App-Daten — vor so etwas
also sichern.

## Alle Geräte abgleichen (Firebase)

Damit alle Geräte der Familie denselben Stand sehen — Essensplan, Einkaufs- und
Backliste mit Haken, eigene Punkte, Vorrat, Rezepte, Vorhaben, Tagesnotizen und
Notizen. Hakt jemand im Laden am iPhone etwas ab, ist der Haken auf dem iPad sofort
auch da. Die Pencil-Zeichnungen und die Wochennotizen bleiben auf dem jeweiligen Gerät.

Kostenlos: Für einen Haushalt reicht der Gratistarif von Firebase (Spark) bei Weitem,
eine Kreditkarte ist nicht nötig.

**Vorab:** Beim ersten Verbinden führt jedes Gerät seine Daten mit denen in Firebase
zusammen; nichts Vorhandenes wird durch Leeres ersetzt. Die Reihenfolge der Geräte ist
damit egal. Vorher trotzdem unter Zahnrad → **Sicherung speichern**.

**1 · Projekt anlegen**

1. <https://console.firebase.google.com> öffnen, mit dem Google-Konto anmelden.
2. **Projekt erstellen** (bzw. *Projekt hinzufügen*), Name `tyden`.
   Google Analytics ausschalten, wird nicht gebraucht.

**2 · Web-App registrieren**

1. In der Projektübersicht auf das Symbol **</>** (*Web*) tippen.
2. Spitzname `Týden`, Firebase Hosting **nicht** anhaken, **App registrieren**.
3. Es erscheint ein Code-Schnipsel mit `const firebaseConfig = { apiKey: ... }`.
   Den ganzen Schnipsel kopieren. (Später wiederzufinden unter Zahnrad oben links →
   *Projekteinstellungen* → unten bei *Meine Apps*.)

**3 · Datenbank anlegen**

1. Links unter *Build* bzw. *Erstellen* → **Firestore Database** → **Datenbank erstellen**.
2. Standort `europe-west3 (Frankfurt)`, dann **Im Produktionsmodus starten**.
3. Oben den Reiter **Regeln** öffnen, alles darin löschen und durch das hier ersetzen:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /familien/{code}/daten/{doc} {
         allow read, write: if code.size() >= 20;
       }
     }
   }
   ```

   Dann **Veröffentlichen**. Die Regel erlaubt den Zugriff nur, wenn man den genauen
   Familien-Code kennt; eine Liste aller Codes gibt Firebase nicht heraus.

**4 · In Týden einrichten**

1. Auf dem ersten iPad: Zahnrad → **Alle Geräte abgleichen** → *Ohne Einladungscode
   einrichten* aufklappen.
2. Den Schnipsel ins Feld *Firebase-Konfiguration* einfügen. Das Feld *Familien-Code*
   leer lassen, dann erzeugt die App einen sicheren.
3. **Verbinden**. Nach ein paar Sekunden steht dort „Verbunden“, und neben
   der Versionsnummer oben links leuchtet ein grüner Punkt.

**5 · Weitere Geräte**

1. Auf dem ersten iPad: **Einladung weitergeben** und per Nachricht oder AirDrop an
   das andere Gerät schicken. Die Einladung beginnt mit `TYDEN1:`.
2. Auf dem anderen Gerät Týden öffnen (vom Home-Bildschirm, nicht in Safari, sonst
   landen die Daten im falschen Speicher), Zahnrad → **Alle Geräte abgleichen**, die
   Einladungscode einfügen, **Verbinden**. Unter dem Knopf steht danach, ob es geklappt hat.

Die Einladung ist der Schlüssel zu allen Daten. Nur innerhalb der Familie weitergeben.

**Gut zu wissen**

- Ohne Netz arbeitet jedes Gerät normal weiter und gleicht ab, sobald es wieder online ist.
- Haken, Gerichte und Einträge werden einzeln abgeglichen; zwei Leute können
  gleichzeitig verschiedene Dinge abhaken. Bei Listen als Ganzes (Vorrat, Vorhaben,
  Notizen-Punkte) und im selben Notizfeld gewinnt, wer zuletzt speichert.
- Rezepte werden erst geteilt, sobald auf einem Gerät eines bearbeitet wurde. Ab dann
  gilt die geteilte Fassung für alle; eine neue `rezepte.js` kommt über
  *Zurücksetzen* in der Rezeptkartei an.
- Google-Kalender, Kurzbefehl und Microsoft-Zugang bleiben je Gerät eingestellt.
- Der Punkt oben links: grün verbunden, rot gestört (Grund unter Zahnrad), kein Punkt
  heißt nicht eingerichtet.

## Rezepte ins Repository

Unter Zahnrad → **Rezepte ins Repository** (oder in der Rezeptkartei → *Ins
Repository*) schreibt die App die Rezepte dieses Geräts nach `rezepte.js` und
`backen.js`. Vorher zeigt sie, was neu ist und was sich ändert.

Einmalig einen Token anlegen, der nur dieses Repository beschreiben darf:

1. Auf github.com anmelden, oben rechts aufs Profilbild → **Settings**.
2. Ganz unten links **Developer settings** → **Personal access tokens** →
   **Fine-grained tokens** → **Generate new token**.
3. **Token name** `Tyden iPad`, **Expiration** zum Beispiel ein Jahr.
4. **Repository access**: *Only select repositories* → `fammarek/tyden`.
5. **Permissions** → *Repository permissions* → **Contents**: *Read and write*.
   Sonst nichts.
6. **Generate token**, den Token (beginnt mit `github_pat_`) kopieren und in Týden
   unter Zahnrad → *Rezepte ins Repository* einfügen.

Der Token liegt nur im Browser dieses Geräts und wird nicht abgeglichen. Läuft er ab,
meldet die App das; dann auf GitHub einen neuen erzeugen.

## Apple Erinnerungen einrichten

Der Knopf **An Erinnerungen** bei beiden Einkaufslisten schickt alles Offene an
einen Kurzbefehl auf dem iPad, der daraus einzelne Erinnerungen macht. Kein Konto,
keine Anmeldung, nichts läuft ab. Teilt ihr die Erinnerungsliste in der Familie,
sehen alle die Einkäufe auf ihren iPhones.

**Einmalig vorbereiten**

1. In der App **Erinnerungen** eine Liste **Einkauf** anlegen (oder eine vorhandene nehmen).
   Zum Teilen mit der Familie: Liste antippen → *…* → *Liste teilen*.

**Den Kurzbefehl bauen** — App **Kurzbefehle** öffnen, oben **+** tippen.
Die Aktionen findest du jeweils über das Suchfeld unten („Aktion suchen“).
Englische Namen in Klammern, falls das iPad auf Englisch steht.

1. Oben auf den Namen tippen → **Umbenennen** → `Tyden Einkauf`.
2. Aktion **Text teilen** (*Split Text*) hinzufügen. Als Eingabe
   **Kurzbefehl-Eingabe** wählen, teilen nach **Zeilenumbrüche**.
   Danach unter dem Info-Symbol (i) prüfen, dass der Kurzbefehl **Text** als
   Eingabe annimmt.
3. Aktion **Erinnerungen suchen** (*Find Reminders*): Filter hinzufügen
   **Liste ist Einkauf** und **Ist erledigt ist falsch**.
4. Aktion **Text kombinieren** (*Combine Text*) mit den gefundenen Erinnerungen,
   kombinieren mit **Zeilenumbrüche**. Das braucht es nur, damit nichts doppelt
   angelegt wird.
5. Aktion **Mit jedem wiederholen** (*Repeat with Each*) und als Liste
   **Geteilter Text** aus Schritt 2 wählen. Innerhalb der Wiederholung:
   - Aktion **Wenn** (*If*): **Kombinierter Text** · **enthält** · **Wiederholungsobjekt**.
   - Im Teil **Sonst** (*Otherwise*) die Aktion **Neue Erinnerung hinzufügen**
     (*Add New Reminder*): Titel **Wiederholungsobjekt**, Liste **Einkauf**.
   - Den Teil zwischen *Wenn* und *Sonst* leer lassen.
6. Fertig. Beim ersten Lauf fragt iOS, ob der Kurzbefehl auf Erinnerungen zugreifen
   darf — **Immer erlauben**.

**In Týden**: Zahnrad → Apple Erinnerungen. Steht dort nichts, wird
`Tyden Einkauf` benutzt. Wer einen anderen Namen gewählt hat, trägt ihn hier genau
so ein. Wer die Backzutaten in eine eigene Liste haben will, baut den Kurzbefehl ein
zweites Mal mit anderer Liste und trägt seinen Namen im Feld fürs Backen ein.

Nach dem Senden steht die Kurzbefehle-App vorn; mit einem Wisch zurück zu Týden.
Jede Zeile wird eine Erinnerung, etwa „Zwiebel (Gulasch, Linsensuppe) — 3×“.

## Microsoft To Do einrichten

Damit die Einkaufsliste als einzelne Aufgaben in To Do landet, braucht es einmalig
eine Anwendung im Azure-Portal. Kostenlos, ein privates Microsoft-Konto genügt.

1. <https://entra.microsoft.com> öffnen und mit dem Konto anmelden, mit dem du
   Microsoft To Do nutzt.
2. Links **Anwendungen → App-Registrierungen**, dann oben **Neue Registrierung**.
3. **Name**: `Tyden` (frei wählbar).
4. **Unterstützte Kontotypen**: *Konten in einem beliebigen Organisationsverzeichnis
   und persönliche Microsoft-Konten*. Mit einem privaten Konto geht sonst nichts.
5. **Umleitungs-URI**: Plattform **Single-Page-Anwendung (SPA)** wählen und genau die
   Adresse eintragen, die in der App unter Zahnrad → Microsoft To Do steht, also
   `https://fammarek.github.io/tyden/`. Mit Schrägstrich am Ende, ohne `index.html`.
6. **Registrieren** klicken. Auf der Übersichtsseite steht die
   **Anwendungs-ID (Client)** — diese Zeichenfolge in der App unter Zahnrad →
   Microsoft To Do eintragen.
7. Links **API-Berechtigungen → Berechtigung hinzufügen → Microsoft Graph →
   Delegierte Berechtigungen**, dort `Tasks.ReadWrite` suchen und hinzufügen.
   Eine Administratorzustimmung ist für ein privates Konto nicht nötig.
8. In der App auf **Mit Microsoft verbinden**. Danach legt jeder Versand eine eigene
   Liste an, benannt nach der Kalenderwoche: `Einkauf KW 46`, beim Backen
   `Backen KW 46`. Gibt es die Liste schon, wird sie weiterbenutzt. Wer lieber alles in
   einer festen Liste sammelt, nimmt den Haken heraus und wählt die Liste selbst.

Danach steht bei beiden Einkaufslisten der Knopf **An To Do**. Gesendet wird, was
offen ist; jede Position wird eine eigene Aufgabe, die Menge steht hinter dem Namen.
Was schon in der Liste steht, wird nicht doppelt angelegt.

Microsoft gibt Web-Anwendungen einen Zugang nur für 24 Stunden. Danach fragt die App
beim Senden wieder nach der Anmeldung — ein Klick, kein neues Einrichten. Ein
Geheimschlüssel wird nirgends gebraucht und darf auch nicht angelegt werden; die
Anmeldung läuft über PKCE.
