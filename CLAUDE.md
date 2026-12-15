# Týden — Übergabe für Claude Code

Diese Datei beschreibt das Projekt so, dass eine neue Sitzung ohne Vorgeschichte
weiterarbeiten kann. Claude Code liest sie beim Start automatisch, wenn sie im
Wurzelverzeichnis des Repositorys liegt.

## Worum es geht

Ein Haushalts-Wochenplaner für ein iPad, bestehend aus zwei Teilen:

1. **Papier**: A3-Wandtafel quer und A7-Rezeptkarten, erzeugt mit reportlab aus
   derselben Rezeptdatei. Name: *Zdravé meníčko*, Untertitel *týdenní jídelníček*.
   Die Erzeugerskripte liegen nicht im Repository, nur die fertigen PDFs beim Nutzer.
2. **Web-App „Týden"**: dieses Repository. Läuft als Web-App vom Home-Bildschirm,
   offlinefähig, alle Daten lokal im Browser.

Benutzer ist eine vierköpfige Familie in Stuttgart; Bedienung auf Deutsch, teils mit
Apple Pencil. Tschechische Bezüge sind gewollt (Name, Gerichte, Sonderzeichen).

## Wo es läuft

- Seite: `https://fammarek.github.io/tyden/`
- Repository: `https://github.com/fammarek/tyden`, **öffentlich**
- Veröffentlicht über GitHub Pages aus dem Hauptzweig, Wurzelverzeichnis
- **Änderungen direkt auf `main` pushen, ohne Pull Request.** Das hat der Nutzer
  ausdrücklich so festgelegt. GitHub Pages veröffentlicht danach von selbst.
- Der Nutzer ist kein Entwickler. Erklärungen ohne Fachjargon, und dazusagen, was er
  auf dem iPad tun muss (etwa *Zurücksetzen* in der Rezeptkartei).

## Harte Regeln

- **Keine Geheimnisse ins Repository.** Das Repository ist öffentlich. API-Schlüssel
  und Client-IDs trägt der Nutzer in der App ein, gespeichert wird nur im
  `localStorage` seines Geräts. **Einzige Ausnahme**, vom Nutzer am 13.12.2026
  ausdrücklich freigegeben: die Firebase-Webkonfiguration (`FIREBASE_STANDARD` in
  sync.js). Sie ist kein Geheimnis und auf die Seite beschränkt; ohne sie gäbe es
  keinen kurzen Kopplungscode. Der **Familien-Code** kommt nie ins Repository.
- **Google nur lesend.** Scope ausschließlich `calendar.readonly`. Niemals schreibend
  auf den Kalender zugreifen.
- Autorisierte JavaScript-Herkunft bei Google: genau `https://fammarek.github.io`,
  ohne Pfad, ohne Schrägstrich am Ende.
- **Kein Bauschritt.** Reines HTML, CSS und JavaScript ohne Module, ohne Bündler,
  ohne npm. Skripte werden in `index.html` in fester Reihenfolge geladen und teilen
  sich den globalen Namensraum.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Gerüst: Kopfzeile, Reiter, Abschnitte, alle Dialoge, Skriptreihenfolge |
| `app.js` | Version, Speicher, Kalenderwochen-Logik, Google-Anbindung, Reiter, Drucken, `start()` |
| `essen.js` | Essensplan, Würfel, Rezeptkartei, Einkaufsliste, Zutaten-Zusammenfassung, Vorrat |
| `rezepte.js` | `window.REZEPTE`, 74 Gerichte |
| `backen.js` | `BACKEN_BASE` mit 35 Backrezepten, Backen-Reiter, eigener Einkaufszettel |
| `github.js` | Rezepte vom Gerät per GitHub-API ins Repository schreiben |
| `monat.js` | Monatsansicht, Vorhaben als Balken, Feiertage Baden-Württemberg |
| `notizen.js` | Wochennotizblock: Zeichenfläche für den Pencil, Textebene, Seiten |
| `notizen-fest.js` | Dauerhafte Notizen: Seiten, Punkte, Unterpunkte |
| `claude.js` | Anthropic-Anbindung: Rezept aus Foto oder Link, Vorschläge, Notizen abschreiben |
| `sync.js` | Abgleich über Firebase Firestore, feldweise Drei-Wege-Zusammenführung |
| `tasten.js` | Sonderzeichenleiste über der Tastatur, standardmäßig aus |
| `app.css` | Gestaltung inklusive Jahreszeiten-Farben und Druckbereich |
| `sw.js` | Service Worker, Netz zuerst mit Zwischenspeicher als Rückfall |
| `manifest.webmanifest`, `icon-*.png` | Web-App vom Home-Bildschirm |
| `datenschutz.html` | Pflichtseite für die Google-Veröffentlichung |
| `CHANGELOG.md` | Versionsgeschichte, wird bei jeder Änderung fortgeschrieben |
| `README.md` | Einrichtung von GitHub Pages, Google, Claude, Firebase und GitHub-Token |

Skriptreihenfolge in `index.html`:
`rezepte.js`, `app.js`, `essen.js`, `backen.js`, `monat.js`, `tasten.js`, `notizen.js`, `notizen-fest.js`, `claude.js`, `sync.js`,
`github.js`, dann `start()`. `initSync()` läuft am Ende von `start()` nach dem ersten `renderAll()`.

## Handy

Am Ende von `app.css` zwei Abschnitte: `max-width:600px` (iPhone hoch) und
`max-height:500px` quer. Das iPad bleibt unberührt. `--head` wird in `kopfHoehe()`
(app.js) gemessen, nicht fest gesetzt. Querformat lässt sich bei Web-Apps auf iOS nicht
erzwingen. Der Nutzer nutzt ein iPhone. Prüfen mit Playwright `devices['iPhone 13']`
und `devices['iPhone 13 landscape']`; dabei `scrollWidth - innerWidth` je Reiter auf 0
prüfen.

## Version und Offline-Speicher

`VERSION` oben in `app.js`, `CACHE` in `sw.js` und das `?v=` hinter **jeder** Skript-
und CSS-Einbindung in `index.html` **müssen gleich sein**. Nur wenn sich der Name in
`sw.js` ändert, wirft der Offline-Speicher die alte Fassung weg; das `?v=` sorgt dafür,
dass Browser ohne Service Worker (etwa Silk auf dem Echo Show) nicht eine alte
Programmdatei zur neuen Seite laden — das ist in v0.14.0 passiert. Prüfen:
`grep -o '?v=[0-9.]*' index.html | sort -u` muss genau eine Zeile mit der Version zeigen.
Bei jeder ausgelieferten Änderung beide hochzählen und `CHANGELOG.md` ergänzen.

Der Service Worker arbeitet nach dem Muster *Netz zuerst, Zwischenspeicher als
Rückfall*, mit `updateViaCache: "none"` und Selbstneuladen bei `controllerchange`.
Fremde Hosts (Google, Anthropic, Firebase, GitHub, jina) werden durchgereicht, nie
zwischengespeichert. Neue Dateien gehören in die `SHELL`-Liste.

## Datenablage

| Schlüssel | Inhalt |
|---|---|
| `tyden.v1` | `DB`: Wochen, Notizen, Einstellungen, Vorrat, Todos, Vorhaben, Backen-Auswahl |
| `tyden.recipes.v1` | Arbeitskopie von `REZEPTE`; hat Vorrang vor der Datei |
| `tyden.backen.v1` | Arbeitskopie von `BACKEN_BASE`; hat Vorrang vor der Datei |
| `tyden.events.v1` | Zwischenspeicher der Google-Termine samt Stand |
| `tyden.gtoken` | Zugang Google |
| `tyden.sync` | Firebase-Konfiguration und Familien-Code |
| `tyden.sync.basis` | Zuletzt gemeinsamer Stand je Firestore-Dokument |
| `tyden.anthropic.key`, `tyden.anthropic.model` | Claude-Zugang |
| IndexedDB `tyden-notes`, Store `pages` | Pencil-Striche, Schlüssel `"<KW>#<Seite>"` |

**Wichtig:** Ändert man `rezepte.js` oder `backen.js`, sieht der Nutzer davon nichts,
solange seine Arbeitskopie im Browser liegt. Er muss in der Rezeptkartei
beziehungsweise im Backen-Reiter auf *Zurücksetzen* tippen. Immer dazusagen.

Sicherung (Zahnrad): `DB` plus `rezepte` (RECIPES), `backrezepte` (BACKEN) und
`zeichnungen` (alle IndexedDB-Seiten, `notizenAlle()` / `notizenEinspielen()` in
notizen.js) in einer Datei. Beim Laden werden die drei Schlüssel herausgenommen, bevor
der Rest in `DB` geht.

## Rezepte ins Repository (github.js)

Knopf schreibt über die GitHub-Contents-API (`PUT /repos/<repo>/contents/<datei>`)
mit einem fein granulierten Token des Nutzers (`tyden.github` im localStorage, nie im
Repository). Zusammenführung: Gerät gewinnt je `id`, Repository-Einträge ohne
Gegenstück bleiben. `rezepte.js` wird ganz neu geschrieben (`rezepteDatei()`), in
`backen.js` nur der Block von `const BACKEN_BASE = [` bis zum ersten `\n];\n`
(`backenDatei()`). Beide Formate sind stabil: ein zweiter Lauf ändert nichts. Wer die
Dateien von Hand bearbeitet, hält sich an dieses Format, sonst erzeugt der nächste
Knopfdruck eine große Formatänderung. Schutz gegen veraltete Arbeitskopien: `nurSchreibweise()` behandelt Rezepte als
unverändert, deren Zutaten sich nur in der Schreibweise unterscheiden (gleicher
`zerlege()`-Schlüssel, gleiche Menge, Einheit leer gegen Zehen/Stange/Blatt); neue
Rezepte mit gleichem `grundName()` wie ein vorhandenes werden nicht angelegt. Ist das
schon einmal schiefgegangen (v0.11.1): Push vom iPad mit alter Kopie. Nach Änderungen
an den Dateien trotzdem *Zurücksetzen* empfehlen.

## Datenschemata

```js
// Gericht in rezepte.js
{id, name, cat, win, time, kh, ok, sub, todo?,
 zut: [[Name, Menge, Einheit, Warengruppe], …], steps: […], tipp}
// cat: fleisch|fisch|veg|suppe|pfanne|ofen|salat|sonstiges
// win: alle|we   (we = nur Samstag und Sonntag)
// ok:  vom Nutzer geprüft

// Backrezept in backen.js
{id, name, cat, time, ergebnis, sub, zut, steps, tipp}
// cat: plaetzchen|kuchen|brot

// Vorhaben im Monat (DB.vorhaben)
{id, text, von, bis, farbe, done, ts}     // von/bis als "JJJJ-MM-TT"

// Zutat
[Name, Menge, Einheit, Warengruppe]
// Warengruppe: g Obst&Gemüse | f Fleisch&Fisch | m Kühlregal | v Vorrat | s Sonstiges
// Einheit: "" (Stück), g, kg, ml, l, EL, TL, Stange, Bund, Kopf, Zweige,
//          Blatt, cm, Prise, Messerspitze, Päckchen, Dose
```

Namensregel für Zutaten: **Grundwort zuerst, Zusatz nach Komma** — „Zwiebel, rot",
nicht „rote Zwiebel". Gleiche Dinge immer gleich benennen, sonst laufen sie auf der
Einkaufsliste getrennt.

## Einkaufsliste

`zerlege()` in `essen.js` bringt Zutatennamen auf einen gemeinsamen Schlüssel:
Einzahl und Mehrzahl, vorangestellte Eigenschaften („gemahlene Mandeln" ist
„Mandeln, gemahlen"), Maßwörter im Namen („Knoblauchzehen" wird Knoblauch mit der
Einheit Zehen) und Synonyme (Möhre/Karotte, Porree/Lauch). `addZut()` zählt zusammen,
kg und g sowie l und ml auf eine Basis. Was sich nicht umrechnen lässt, steht
nebeneinander: „10 g + 2 EL".

Vorratslogik: Grundnahrungsmittel aus `DB.pantry` fallen von der Liste, frische
Kräuter nie. Beim Backen gilt sie enger — dort bleibt nur im Vorrat, was
ausschließlich in Prisen und Löffeln vorkommt, weil Mehl und Butter kiloweise
durchgehen. Wasser steht nie auf einer Liste.

## Abgleich (sync.js)

- Firestore-Pfad `familien/<Familien-Code>/daten/<Dokument>`. Regeln erlauben Lesen und
  Schreiben nur bei Codelänge ab 20; Auflisten von `familien` ist nicht erlaubt.
  Keine Firebase-Anmeldung, der Code ist der Schlüssel.
- Dokumente: `woche_<KW-Schlüssel>`, `notizen`, `vorrat2`, `vorhaben2`, `notizpunkte`, `backen`,
  `einstellungen` (nur `port`, `lock`), `rezepte` und `backrezepte` (nur wenn lokal eine
  Arbeitskopie existiert). Abbildung in `syncDokumente()` und `syncUebernehmen()`.
- Drei-Wege-Abgleich je Feldpfad gegen `tyden.sync.basis`; Listen sind Blätter.
  Ausnahme seit v0.16.0: Notizen-Punkte, Notizen-Seiten und Vorhaben gehen als Objekt
  nach `id` (`nachId()`/`vonId()`, Reihenfolge in `_pos`) in die Dokumente `notizpunkte`
  (`punkte`, `seiten`) und `vorhaben2` (`eintraege`). Vorher waren es ganze Listen in
  `todos` und `vorhaben`; dabei hat ein Gerät mit älterer Seitenliste die Seite
  "Weihnachten" weggeschrieben. Die alten Dokumente werden nicht mehr gelesen oder
  geschrieben. Punkte ohne Seite bekommen in `todoSeiten()` eine Seite
  "Wiederhergestellt", die wieder verschwindet, sobald sie leer ist.
  Seit v0.17.0 ebenso: eigene Punkte der Einkaufsliste als `extra2` (nach `id`) im
  Wochendokument, das alte Feld `extra` wird dabei gelöscht; der Vorrat als Dokument
  `vorrat2` mit `namen: {Name: Position}` (`nachName()`/`vonName()`), das alte
  Dokument `vorrat` wird nicht mehr gelesen. Ganze Listen gibt es im Abgleich nur noch
  bei den Rezepten (`rezepte`, `backrezepte`) und den Terminen.
  Lokale Änderungen gewinnen bei Überschneidung. Beim allerersten Abgleich eines
  Geräts wird mit `erstesMischen()` vereinigt (nichts Vorhandenes durch Leeres ersetzen,
  Listen mit `id` vereinigen), damit ein leeres Handy das iPad nicht überschreibt.
- Firestore verbietet Listen in Listen (Zutaten). Alle Listen gehen deshalb als
  `{__liste: "<JSON>"}` hinaus und werden beim Empfang zurückgewandelt.
- `save()`, `saveRecipes()` und `saveBacken()` rufen `syncAnstossen()` auf
  (700 ms gesammelt). Beim Empfang wird mit `saveLokal()` ohne Anstoß gespeichert.
- Neu gezeichnet wird nicht, solange ein Eingabefeld außerhalb eines Dialogs den Fokus
  hat; das wird beim Verlassen nachgeholt.
- SDK: Firebase compat 10.12.2 von gstatic, erst beim Verbinden nachgeladen. In der
  Cloud-Sitzung ist gstatic gesperrt; für echte Tests `npm pack firebase@10.12.2` und
  die Anfragen per `page.route` aus dem Paket beantworten. Wegen der Schlüssel-
  beschränkung klappt ein echter Test nur mit Referer `https://fammarek.github.io/`.
- Firestore läuft mit `experimentalForceLongPolling` (iOS-Web-Apps). Nach „Verbinden“ und
  „Jetzt abgleichen und prüfen“ zählt `syncNachweis()` per Firestore-REST, was unter dem
  Familien-Code liegt, und zeigt das in `#syncErgebnis`. Echter Test in der Cloud-Sitzung:
  `https://fammarek.github.io/tyden/**` per `context.route` aus dem Arbeitsverzeichnis
  bedienen, Playwright mit `proxy: {server: process.env.HTTPS_PROXY}`.
- Tests: `window.firebase` vor dem Laden durch eine Attrappe ersetzen (compat-API mit
  `collection().doc().collection()`, `onSnapshot`, `set`, `update` mit `FieldPath`).
- Dokument `termine`: `{stand, min, max, ev, farben}` aus dem Termin-Zwischenspeicher
  (`EV_STAND`, `GRANGE`, `GOOGLE_EVENTS`, `GCOLORS`). Nur in `syncDokumente()`, wenn
  `EV_STAND` gesetzt ist; `evCacheSchreiben()` stößt den Abgleich an. Übernommen wird nur
  ein mindestens so frischer Stand; beim ersten Abgleich gilt der frischere, nicht die
  Vereinigung. So zeigen Geräte ohne Google-Anmeldung (Echo Show) die Termine.
- Kopplungscode: 8 Zeichen aus `KOPPEL_ZEICHEN` (ohne 0/O/1/I/L). Das verbundene Gerät
  legt per REST `familien/kopplung-<code klein>-tyden-geraet/daten/einladung` an mit
  `{code, bis}` (10 Minuten); das neue Gerät liest mit `FIREBASE_STANDARD`, löscht den
  Eintrag sofort und verbindet sich. Kommt ohne Regeländerung aus (Pfad ab 20 Zeichen).
  Das erste Gerät fragt alle 4 Sekunden nach und meldet, sobald der Eintrag weg ist.
- Neue Gerichte, die auf den Geräten erscheinen sollen, müssen auch ins Firestore-Dokument
  `rezepte` des Familienbereichs (Format `{liste: {__liste: "<JSON>"}}`, per REST
  `PATCH …/daten/rezepte?updateMask.fieldPaths=liste`). Die Arbeitskopie auf den Geräten
  hat Vorrang vor der Datei; über den Abgleich kommt die Änderung ohne *Zurücksetzen* an.
- Basis liegt seit v0.18.0 unter `tyden.sync.basis2` (alte `tyden.sync.basis` wird
  gelöscht), und `syncEmpfangen()` überspringt Dokumente, die nicht in `SYNC_BEKANNT`
  stehen. Grund: Eine noch im Hintergrund laufende v0.15 hat sich das neue Dokument
  `notizpunkte` als Basis gemerkt; v0.16 hielt danach den alten lokalen Stand für eine
  Änderung und schrieb die Weihnachts-Punkte zurück an die verschwundene Seite.
  **Bei jedem neuen Dokumenttyp** den Namen in `SYNC_BEKANNT` aufnehmen und, wenn ein
  bestehendes Dokument sein Format ändert, einen neuen Dokumentnamen nehmen.
- Falle: Übernommene Objekte immer kopieren. Teilen sich DB und Basis ein Objekt,
  sieht der Abgleich lokale Änderungen nicht mehr.

## Externe Dienste

- **Google Kalender**, nur lesend, über Google Identity Services. Termine werden auf
  Vorrat geladen (fünf Wochen zurück, acht nach vorn) und zwischengespeichert, damit
  die Woche auch ohne gültigen Zugang vollständig dasteht. Stille Erneuerung zehn
  Minuten vor Ablauf; scheitert sie, bleibt der alte Stand stehen und eine Zeile über
  dem Kalender nennt ihn.
- **Anthropic**, direkt aus dem Browser mit dem Schlüssel des Nutzers und dem Kopf
  `anthropic-dangerous-direct-browser-access`. Bilder werden vorher auf 1568 Pixel
  lange Kante gebracht und als JPEG geschickt. Abgeschnittene Antworten werden erkannt
  und einmal mit mehr Platz wiederholt.

## Testen

Keine Testsuite. Geprüft wird mit Playwright gegen einen lokalen Server:

```bash
cd tyden && python3 -m http.server 8099 &
node test.cjs      # CommonJS: const { chromium } = require('playwright');
```

Bewährt hat sich: Zustand über `page.evaluate` direkt in den `localStorage` schreiben,
dann `renderAll()` aufrufen; fremde Dienste mit einem gestellten `window.fetch`
nachbilden; Druckbilder über `page.pdf` ansehen. Auf `pageerror` hören, sonst fallen
Fehler nicht auf. Vor dem Ausliefern alle Reiter einmal durchklicken.

## Schreibweise

- Oberfläche, Kommentare und Changelog auf Deutsch, in ganzen Sätzen, sachlich.
  Kommentare erklären das Warum, nicht das Was.
- Bezeichner gemischt: englische Fachwörter sind in Ordnung, Fachliches heißt deutsch
  (`vorhaben`, `backState`, `zerlege`, `renderShop`).
- Zwei Leerzeichen Einrückung, doppelte Anführungszeichen, Semikolon am Zeilenende.
- Deutsche typografische Anführungszeichen „so" nur in Texten, **nie** in
  JavaScript-Zeichenketten — das hat schon einmal eine Datei zerschossen.
- `CHANGELOG.md` nach Version gegliedert, Abschnitte *Neu*, *Geändert*, *Behoben*,
  *Hinweis*. Jede Zeile beschreibt die Wirkung für den Nutzer, nicht den Code.

## Stand

Version 0.18.0. Sieben Reiter: Woche, Monat, Einkauf, Backen, Wochennotizen, Notizen.
74 Gerichte, 35 Backrezepte.

Offen:
- Der Nutzer hat die 74 Rezepte noch nicht durchgesehen; `ok` steht fast überall auf
  `false`. Danach wäre der Kartensatz neu zu drucken.
- Ohne Rezept: Flammkuchen (TM6), Lachsburger, Bratwurstcarbonara. Karotten-
  Kartoffelsuppe bleibt absichtlich ohne.
- Abgleich über Firebase ist eingerichtet: eigenes Projekt im privaten Google-Konto des
  Nutzers, Firestore in europe-west3, Regeln wie in README.md, API-Schlüssel auf
  `https://fammarek.github.io/*` und Firestore beschränkt. Die Einladung (mit Code) hat
  nur der Nutzer; nie ins Repository.
  Zeichnungen und Wochennotizen sind bewusst noch nicht dabei.
- Microsoft To Do und Apple Erinnerungen wurden in 0.13.0 auf Wunsch des Nutzers
  entfernt. Teilen, Kopieren, WhatsApp und der Abgleich decken das ab.
- Die Sonderzeichenleiste ist standardmäßig aus; er möchte die normale iOS-Tastatur.

## Fallen, die schon zugeschnappt sind

- Globales `input, select, textarea { -webkit-appearance: none }` macht Kontrollkästchen
  unsichtbar. Deshalb `input:not([type=checkbox])` und ein eigenes Kästchen.
- Im Druck überstimmt `.pi span { flex: 1 }` die Breite der Kästchen. `.pi .pbox` muss
  danach stehen.
- `grid-row: 1 / -1` greift nur bei ausdrücklich gesetzten Zeilen. Die Monatszeilen
  setzen `grid-template-rows` deshalb inline.
- Ein offener `<dialog>` mit `showModal()` legt alles außerhalb still. Elemente, die
  trotzdem anklickbar sein sollen, müssen in den Dialog verschoben werden.
- Tagesnotizen speichern verzögert, Tests brauchen danach eine Wartezeit.
- `capture="environment"` an einem Dateifeld erzwingt die Kamera und verhindert die
  Mediathek. Nicht wieder einbauen.
- Playwright als ES-Modul einzubinden scheitert; Testskripte als `.cjs` schreiben.
