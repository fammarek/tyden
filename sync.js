/* ============================================================
   Týden — sync.js
   Abgleich zwischen allen Geräten der Familie über Google Firebase
   (Firestore). Jedes Gerät behält seine Daten wie bisher im Browser;
   Firebase ist nur der gemeinsame Treffpunkt.

   Zugang: ein Familien-Code, der Teil des Speicherpfads ist
   (familien/<Code>/daten/...). Wer ihn nicht kennt, findet die Daten
   nicht; die Sicherheitsregeln in Firebase verbieten das Auflisten.
   Konfiguration und Code liegen nur in diesem Browser, nie im Repository.

   Abgleich: Für jedes Dokument merkt sich das Gerät den zuletzt
   gemeinsamen Stand (die Basis). Was sich lokal gegenüber der Basis
   geändert hat, geht hinaus; was sich in Firebase geändert hat, kommt
   herein. Verglichen wird Feld für Feld, damit zwei Leute gleichzeitig
   verschiedene Zutaten abhaken können, ohne sich zu überschreiben.
   Listen (Vorrat, Vorhaben, Notizen-Punkte) gelten als ein Feld; dort
   gewinnt, wer zuletzt speichert.

   Die Pencil-Zeichnungen und die Wochennotizen bleiben auf dem Gerät.
   ============================================================ */

const SYNC_KEY   = "tyden.sync";        // {config, code}
// {docId: zuletzt gemeinsamer Stand}. Neuer Name seit v0.18.0: Unter dem alten hatte
// eine im Hintergrund noch laufende ältere Fassung Bereiche gemerkt, die sie nicht
// verstand, und die neue Fassung hielt danach ihren alten Stand für eine Änderung.
const SYNC_BASIS = "tyden.sync.basis2";
const SYNC_BASIS_ALT = "tyden.sync.basis";
/* Nur Bereiche, die diese Fassung selbst schreibt und liest, nimmt sie in die Basis
   auf. Alles andere (alte oder künftige Dokumente) bleibt unberührt. */
const SYNC_BEKANNT = ["notizen", "vorrat2", "vorhaben2", "notizpunkte", "backen",
  "einstellungen", "rezepte", "backrezepte", "termine"];
function syncBekannt(id){ return id.indexOf("woche_") === 0 || SYNC_BEKANNT.indexOf(id) >= 0; }
const FB_VERSION = "10.12.2";
const FB_SKRIPTE = ["firebase-app-compat.js", "firebase-firestore-compat.js"];

/* Einstellungen, die für die ganze Familie gelten. Alles andere
   (Google-Zugang, Kalenderauswahl, Kurzbefehl) bleibt je Gerät. */
const SYNC_SETTINGS = ["port", "lock"];

/* Die Firebase-Webkonfiguration der Familie. Kein Geheimnis: Google gibt sie
   jeder Firebase-Webseite mit, und der Schlüssel ist auf fammarek.github.io und
   Firestore beschränkt. Der eigentliche Schlüssel zu den Daten ist der
   Familien-Code, und der steht nie hier. Nur so reicht einem neuen Gerät
   ein kurzer Kopplungscode, etwa auf dem Echo Show, wo sich nichts einfügen lässt. */
const FIREBASE_STANDARD = {
  apiKey: "AIzaSyCQAS-ZQzyDAZ7EPGXYFFeiIsspK-yJ8Jw",
  authDomain: "tyden-familie-10cf59a0.firebaseapp.com",
  projectId: "tyden-familie-10cf59a0",
  storageBucket: "tyden-familie-10cf59a0.firebasestorage.app",
  messagingSenderId: "979225976658",
  appId: "1:979225976658:web:2966d552eb73503148a48b"
};

let syncFs = null;          // Firestore-Instanz
let syncAbmelden = null;    // beendet den Live-Abgleich
let syncBasis = {};
let syncRemote = {};        // letzter bekannter Stand in Firebase, je Dokument
let syncBereit = false;     // erst nach dem ersten Stand vom Server wird gesendet
let syncTimer = null;
let syncAusstehend = false; // Neuzeichnen verschoben, weil gerade getippt wird
let syncZuletzt = 0;
let syncFehler = "";

/* ---------- Gespeicherte Einstellungen ---------- */
function syncGespeichert(){
  try { return JSON.parse(localStorage.getItem(SYNC_KEY) || "null"); } catch(e){ return null; }
}
function syncSpeichern(d){
  try {
    if (d) localStorage.setItem(SYNC_KEY, JSON.stringify(d));
    else localStorage.removeItem(SYNC_KEY);
  } catch(e){}
}
function basisLaden(){
  try { syncBasis = JSON.parse(localStorage.getItem(SYNC_BASIS) || "{}") || {}; }
  catch(e){ syncBasis = {}; }
  try { localStorage.removeItem(SYNC_BASIS_ALT); } catch(e){}
}
function basisSpeichern(){
  try { localStorage.setItem(SYNC_BASIS, JSON.stringify(syncBasis)); } catch(e){}
}

/* Firebase zeigt die Konfiguration als JavaScript-Schnipsel an. Den nimmt
   die App so, wie er kopiert wurde, und liest die Werte heraus. */
function konfigLesen(text){
  const t = String(text || "");
  const wert = k => {
    const m = t.match(new RegExp(k + "\\s*[:=]\\s*[\"']([^\"']+)[\"']"));
    return m ? m[1] : "";
  };
  const c = {
    apiKey: wert("apiKey"), authDomain: wert("authDomain"), projectId: wert("projectId"),
    storageBucket: wert("storageBucket"), messagingSenderId: wert("messagingSenderId"),
    appId: wert("appId")
  };
  if (!c.apiKey || !c.projectId || !c.appId) return null;
  if (!c.authDomain) c.authDomain = c.projectId + ".firebaseapp.com";
  return c;
}
function codeNeu(){
  // ohne leicht verwechselbare Zeichen wie 0/O und 1/l
  const z = "abcdefghjkmnpqrstuvwxyz23456789";
  const r = crypto.getRandomValues(new Uint8Array(24));
  let s = "";
  r.forEach((b, i) => { s += z[b % z.length]; if (i % 4 === 3 && i < 23) s += "-"; });
  return s;
}
function codeSauber(c){ return String(c || "").trim().toLowerCase().replace(/\s+/g, ""); }

/* Einladung: Konfiguration und Code in einer Zeile, zum Weitergeben
   per Nachricht oder AirDrop. Auf dem anderen Gerät in das Feld einfügen. */
function einladungText(){
  const g = syncGespeichert();
  if (!g) return "";
  const roh = JSON.stringify({c: g.config, k: g.code});
  return "TYDEN1:" + btoa(unescape(encodeURIComponent(roh)));
}
function einladungLesen(text){
  // iOS schreibt den Anfang beim Einfügen gern klein ("tyden1:"); Groß- und
  // Kleinschreibung zählt deshalb beim Vorsatz nicht, und ganz fehlen darf er auch.
  const t = String(text || "").replace(/\s+/g, "");
  const m = t.match(/tyden1:([A-Za-z0-9+\/=]+)/i) || t.match(/^([A-Za-z0-9+\/=]{40,})$/);
  if (!m) return null;
  try {
    const d = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    if (d && d.c && d.c.apiKey && d.k) return {config: d.c, code: d.k};
  } catch(e){}
  return null;
}

/* ---------- Abbildung DB <-> Dokumente ---------- */
function syncDokumente(){
  const d = {};
  // Eigene Punkte der Einkaufsliste einzeln nach Kennung (extra2), damit zwei Geräte
  // gleichzeitig etwas eintragen können; die alte Liste "extra" fällt dabei weg
  Object.keys(DB.weeks || {}).forEach(k => {
    const w = Object.assign({}, DB.weeks[k]);
    if (Array.isArray(w.extra)){ w.extra2 = nachId(w.extra); delete w.extra; }
    d["woche_" + k] = w;
  });
  d.notizen = DB.notes || {};
  // Vorrat als {Name: Position}: Hinzufügen und Entfernen auf zwei Geräten gleichzeitig
  // geht nicht mehr verloren. Neuer Name, damit ältere App-Fassungen nicht dazwischenfunken.
  d.vorrat2 = {namen: nachName(DB.pantry || [])};
  // Punkte, Seiten und Vorhaben einzeln nach Kennung, nicht als ganze Liste: sonst
  // schreibt ein Gerät mit älterer Liste die Einträge des anderen weg (so ging im
  // November die Seite "Weihnachten" verloren). Neue Dokumentnamen, damit ältere
  // App-Fassungen, die noch "todos" und "vorhaben" schreiben, nicht dazwischenfunken.
  d.notizpunkte = {punkte: nachId(DB.todos || []), seiten: nachId(DB.todoPages || [])};
  d.vorhaben2 = {eintraege: nachId(DB.vorhaben || [])};
  d.backen = DB.backen || {};
  const e = {};
  SYNC_SETTINGS.forEach(k => { if (DB.settings[k] !== undefined) e[k] = DB.settings[k]; });
  d.einstellungen = e;
  // Rezepte erst, wenn sie hier einmal bearbeitet wurden; sonst gilt die Datei
  try {
    if (localStorage.getItem(K_RECS)) d.rezepte = {liste: RECIPES};
    // Termine: ein Gerät mit Google-Verbindung legt sie ab, alle anderen zeigen sie,
    // auch ohne eigene Anmeldung (Echo Show, iPhone)
    if (EV_STAND) d.termine = {stand: EV_STAND, min: (GRANGE && GRANGE.min) || "",
      max: (GRANGE && GRANGE.max) || "", ev: GOOGLE_EVENTS, farben: GCOLORS || {}};
    if (localStorage.getItem(K_BACK)) d.backrezepte = {liste: BACKEN};
  } catch(err){}
  return JSON.parse(JSON.stringify(d));
}
function syncUebernehmen(id, v){
  // eigene Kopie, sonst verändert jede lokale Änderung auch die gemerkte Basis
  v = JSON.parse(JSON.stringify(v || {}));
  if (id.indexOf("woche_") === 0){
    const ex = v.extra2 ? vonId(v.extra2) : (Array.isArray(v.extra) ? v.extra : []);
    delete v.extra2;
    v.extra = ex;
    DB.weeks[id.slice(6)] = v;
    return;
  }
  switch (id){
    case "notizen":  DB.notes = v; break;
    case "vorrat2": {
      const namen = vonName(v.namen);
      if (namen.length) DB.pantry = namen;
      break;
    }
    case "vorhaben2": DB.vorhaben = vonId(v.eintraege); break;
    case "notizpunkte": {
      DB.todos = vonId(v.punkte);
      const seiten = vonId(v.seiten);
      if (seiten.length) DB.todoPages = seiten;
      break;
    }
    case "backen":   DB.backen = Object.assign({sel:{}, checked:{}, buy:{}}, v); break;
    case "einstellungen":
      SYNC_SETTINGS.forEach(k => { if (v[k] !== undefined) DB.settings[k] = v[k]; });
      break;
    case "rezepte":
      if (Array.isArray(v.liste) && v.liste.length){ RECIPES = v.liste; saveRecipes(); }
      break;
    case "termine":
      // nur übernehmen, was mindestens so frisch ist wie der eigene Stand
      if (Array.isArray(v.ev) && (Number(v.stand) || 0) >= EV_STAND){
        GOOGLE_EVENTS = v.ev;
        GRANGE = v.min && v.max ? {min: v.min, max: v.max} : null;
        EV_STAND = Number(v.stand) || 0;
        if (v.farben && Object.keys(v.farben).length) GCOLORS = v.farben;
        evCacheSchreiben();
      }
      break;
    case "backrezepte":
      if (Array.isArray(v.liste) && v.liste.length){ BACKEN = v.liste; saveBacken(); }
      break;
  }
}

/* Liste mit Kennungen als Objekt {id: Eintrag}; die Reihenfolge reist in _pos mit. */
function nachId(liste){
  const o = {};
  (liste || []).forEach((x, i) => {
    if (x && x.id !== undefined) o[String(x.id)] = Object.assign({}, x, {_pos: i});
  });
  return o;
}
function vonId(o){
  if (Array.isArray(o)) return o;   // falls noch eine alte Liste ankommt
  return Object.values(o || {})
    .filter(x => x && typeof x === "object")
    .sort((a, b) => (a._pos || 0) - (b._pos || 0) || String(a.id).localeCompare(String(b.id)))
    .map(x => { const y = Object.assign({}, x); delete y._pos; return y; });
}

/* Liste von Namen ohne Kennung (Vorrat) als {Name: Position} */
function nachName(liste){
  const o = {};
  (liste || []).forEach((n, i) => { if (n !== "" && n != null && o[n] === undefined) o[String(n)] = i; });
  return o;
}
function vonName(o){
  if (Array.isArray(o)) return o;
  return Object.keys(o || {}).sort((a, b) => (o[a] - o[b]) || a.localeCompare(b, "de"));
}

/* ---------- Feldweiser Vergleich ----------
   Ein Dokument wird in Pfade zerlegt: {checked:{a:1}} wird zu checked/a = 1.
   Listen und leere Objekte sind Blätter und werden als Ganzes verglichen. */
function istObjekt(v){ return v && typeof v === "object" && !Array.isArray(v); }
function flach(o, pfad, aus){
  aus = aus || {};
  pfad = pfad || [];
  if (istObjekt(o) && Object.keys(o).length){
    Object.keys(o).forEach(k => flach(o[k], pfad.concat(k), aus));
  } else if (pfad.length){
    aus[JSON.stringify(pfad)] = o;
  }
  return aus;
}
function gleich(a, b){ return JSON.stringify(a) === JSON.stringify(b); }
function setzePfad(o, pfad, v){
  let x = o;
  for (let i = 0; i < pfad.length - 1; i++){
    if (!istObjekt(x[pfad[i]])) x[pfad[i]] = {};
    x = x[pfad[i]];
  }
  if (v === undefined) delete x[pfad[pfad.length - 1]];
  else x[pfad[pfad.length - 1]] = v;
}
/* Welche Pfade weichen ab? Ein Pfad, dessen Elternpfad selbst abweicht,
   fällt weg: Firestore lehnt sonst den Doppelzugriff ab. */
function abweichungen(neu, alt){
  const fn = flach(neu), fa = flach(alt);
  const alle = Object.keys(Object.assign({}, fa, fn));
  const anders = alle.filter(k => !gleich(fn[k], fa[k]));
  const menge = new Set(anders);
  return anders.filter(k => {
    const p = JSON.parse(k);
    for (let i = 1; i < p.length; i++){
      if (menge.has(JSON.stringify(p.slice(0, i)))) return false;
    }
    return true;
  }).map(k => {
    // Der Wert kommt aus dem ganzen Objekt, nicht aus der flachen Liste: wird aus
    // einem leeren Bereich ein gefüllter, muss der ganze Bereich hinaus.
    const p = JSON.parse(k);
    return {pfad: p, wert: holePfad(neu, p)};
  });
}
function holePfad(o, pfad){
  let x = o;
  for (const t of pfad){
    if (!istObjekt(x) || !(t in x)) return undefined;
    x = x[t];
  }
  return x;
}

/* Zusammenführen beim ersten Abgleich eines Geräts. Listen mit Kennung
   (Notizen-Punkte, Vorhaben, Seiten) werden vereinigt, andere Listen behält
   die längere Fassung; bei Einzelwerten gewinnt Firebase, außer dort ist
   nichts eingetragen. */
function leerWert(v){
  return v === undefined || v === null || v === "" ||
    (Array.isArray(v) && !v.length) || (istObjekt(v) && !Object.keys(v).length);
}
function erstesMischen(r, l){
  if (leerWert(r)) return leerWert(l) ? r : l;
  if (leerWert(l)) return r;
  if (Array.isArray(r) && Array.isArray(l)){
    const mitId = x => x && typeof x === "object" && x.id !== undefined;
    if (r.every(mitId) && l.every(mitId)){
      const ids = new Set(r.map(x => x.id));
      return r.concat(l.filter(x => !ids.has(x.id)));
    }
    return r.length >= l.length ? r : l;
  }
  if (istObjekt(r) && istObjekt(l)){
    const o = {};
    Object.keys(Object.assign({}, l, r)).forEach(k => { o[k] = erstesMischen(r[k], l[k]); });
    return o;
  }
  return r;
}

/* Firestore kennt keine Listen in Listen (die Zutaten sind solche).
   Listen gehen deshalb als Text hinaus und kommen als Liste zurück. */
function kodieren(v){
  if (Array.isArray(v)) return {__liste: JSON.stringify(v)};
  if (istObjekt(v)){
    const o = {};
    Object.keys(v).forEach(k => { o[k] = kodieren(v[k]); });
    return o;
  }
  return v;
}
function dekodieren(v){
  if (istObjekt(v)){
    if (typeof v.__liste === "string" && Object.keys(v).length === 1){
      try { return JSON.parse(v.__liste); } catch(e){ return []; }
    }
    const o = {};
    Object.keys(v).forEach(k => { o[k] = dekodieren(v[k]); });
    return o;
  }
  return v;
}

/* ---------- Senden ---------- */
function syncAnstossen(){
  if (!syncFs || !syncBereit) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncSenden, 700);
}
function syncSammlung(){
  return syncFs.collection("familien").doc(syncGespeichert().code).collection("daten");
}
function syncSenden(){
  if (!syncFs || !syncBereit) return;
  const lokal = syncDokumente();
  const sammlung = syncSammlung();
  Object.keys(lokal).forEach(id => {
    const neu = lokal[id];
    const basis = syncBasis[id];
    if (basis === undefined){
      sammlung.doc(id).set(kodieren(neu)).catch(err => syncFehlschlag(id, err));
      syncBasis[id] = neu;
      return;
    }
    const diff = abweichungen(neu, basis);
    if (!diff.length) return;
    const args = [];
    if (!diff.some(d => d.pfad.every(t => t !== ""))) return;
    diff.filter(d => d.pfad.every(t => t !== "")).forEach(d => {
      args.push(new firebase.firestore.FieldPath(...d.pfad));
      args.push(d.wert === undefined ? firebase.firestore.FieldValue.delete() : kodieren(d.wert));
    });
    sammlung.doc(id).update(...args).catch(err => syncFehlschlag(id, err));
    syncBasis[id] = neu;
  });
  basisSpeichern();
}
function syncFehlschlag(id, err){
  // Basis auf den Serverstand zurück, damit der nächste Versuch alles noch einmal schickt
  if (syncRemote[id] !== undefined) syncBasis[id] = syncRemote[id];
  else delete syncBasis[id];
  basisSpeichern();
  syncFehler = fehlerText(err);
  syncStatus();
}
function fehlerText(err){
  const c = (err && err.code) || "";
  if (c === "permission-denied") return "Firebase verweigert den Zugriff. Stimmen die Sicherheitsregeln, und hat der Familien-Code mindestens 20 Zeichen?";
  if (c === "not-found") return "In Firebase ist noch keine Firestore-Datenbank angelegt.";
  if (c === "unavailable") return "Gerade kein Netz. Änderungen gehen raus, sobald es wieder da ist.";
  return "Abgleich gestört: " + ((err && err.message) || err);
}

/* ---------- Empfangen ---------- */
function syncEmpfangen(snap){
  // Ein Stand nur aus dem Zwischenspeicher sagt nichts darüber, was in Firebase liegt
  if (snap.metadata && snap.metadata.fromCache && !syncBereit) return;
  const warBereit = syncBereit;
  const erstmals = !Object.keys(syncBasis).length;
  // Beim ersten Stand alles ansehen, danach nur, was sich geändert hat
  const docs = warBereit
    ? snap.docChanges().filter(c => c.type !== "removed").map(c => c.doc)
    : snap.docs;
  const alleLokal = docs.length ? syncDokumente() : {};
  let geaendert = false;

  docs.forEach(doc => {
    const id = doc.id;
    if (!syncBekannt(id)) return;
    const remote = dekodieren(doc.data());
    syncRemote[id] = remote;
    const lokal = alleLokal[id];
    const basis = syncBasis[id];
    let ergebnis;
    if (erstmals || basis === undefined){
      // Erster Abgleich dieses Geräts: zusammenführen, nichts Vorhandenes
      // durch Leeres ersetzen. Sonst löscht ein fast leeres Handy, das sich
      // zuerst verbindet, die Daten auf dem iPad.
      ergebnis = lokal === undefined ? remote
        // Termine nicht vereinigen, sonst blieben gelöschte stehen: der frischere Stand gilt
        : id === "termine" ? ((Number(lokal.stand) || 0) > (Number(remote.stand) || 0) ? lokal : remote)
        : erstesMischen(remote, lokal);
    } else if (lokal === undefined){
      ergebnis = remote;
    } else {
      // übernehmen, was sich in Firebase geändert hat; lokale Änderungen bleiben obenauf
      ergebnis = JSON.parse(JSON.stringify(lokal));
      const lokalDiff = abweichungen(lokal, basis).map(l => l.pfad);
      const ueberlappt = (a, b) => {
        const n = Math.min(a.length, b.length);
        return gleich(a.slice(0, n), b.slice(0, n));
      };
      abweichungen(remote, basis).forEach(d => {
        if (!lokalDiff.some(p => ueberlappt(p, d.pfad))) setzePfad(ergebnis, d.pfad, d.wert);
      });
    }
    syncBasis[id] = remote;
    if (!gleich(ergebnis, lokal)){
      syncUebernehmen(id, ergebnis);
      geaendert = true;
    }
  });

  basisSpeichern();
  if (geaendert){
    saveLokal();
    neuZeichnen();
  }
  if (!snap.metadata || !snap.metadata.fromCache){
    syncZuletzt = Date.now();
    syncFehler = "";
  }
  syncBereit = true;
  syncStatus();
  // Was hier lokal anders ist oder in Firebase noch fehlt, hinausschicken
  if (!warBereit || geaendert) syncSenden();
  if (!warBereit && syncPruefung) setTimeout(syncNachweis, 2500);
}
/* Speichern ohne erneuten Anstoß, sonst schaukelt es sich hoch. */
function saveLokal(){
  try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch(e){}
}
/* Nicht neu zeichnen, während jemand tippt: das Feld verlöre den Fokus. */
function neuZeichnen(){
  const a = document.activeElement;
  const tippt = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !a.closest("dialog");
  if (tippt){ syncAusstehend = true; return; }
  syncAusstehend = false;
  renderAll();
}

/* ---------- Verbinden ---------- */
function skriptLaden(src){
  return new Promise((ok, nein) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok;
    s.onerror = () => nein(new Error("Firebase ließ sich nicht laden. Ist das Gerät online?"));
    document.head.appendChild(s);
  });
}
async function firebaseLaden(){
  if (window.firebase && firebase.firestore) return;
  for (const f of FB_SKRIPTE){
    await skriptLaden("https://www.gstatic.com/firebasejs/" + FB_VERSION + "/" + f);
  }
}
async function syncStarten(){
  const g = syncGespeichert();
  if (!g || !g.config || !g.code) return;
  try {
    await firebaseLaden();
    const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(g.config);
    syncFs = app.firestore();
    // Long-Polling statt Streaming: die Live-Leitung von Firestore bleibt in
    // Web-Apps vom Home-Bildschirm unter iOS sonst gern hängen
    try { syncFs.settings({experimentalForceLongPolling: true, merge: true}); } catch(e){}
    basisLaden();
    syncBereit = false;
    if (syncAbmelden) syncAbmelden();
    syncAbmelden = syncSammlung().onSnapshot({includeMetadataChanges: true}, syncEmpfangen, err => {
      syncFehler = fehlerText(err);
      syncStatus();
      if (syncPruefung) syncErgebnis("✗ Nicht verbunden. " + syncFehler, "warn");
    });
    syncStatus();
  } catch(err){
    syncFehler = err.message;
    syncStatus();
    if (syncPruefung) syncErgebnis("✗ Nicht verbunden. " + syncFehler, "warn");
  }
}
function syncTrennen(){
  if (syncAbmelden) syncAbmelden();
  syncAbmelden = null;
  syncFs = null;
  syncBereit = false;
  syncSpeichern(null);
  syncBasis = {};
  try { localStorage.removeItem(SYNC_BASIS); } catch(e){}
  syncStatus();
  toast("Abgleich beendet. Die Daten bleiben auf diesem Gerät.");
  // Firebase lässt sich nicht sauber neu einrichten, ohne die Seite neu zu laden
  setTimeout(() => location.reload(), 1200);
}

/* ---------- Kopplungscode ----------
   Ein verbundenes Gerät legt für 10 Minuten einen Eintrag mit dem Familien-Code
   unter einem Pfad ab, der aus einem kurzen Code entsteht. Das neue Gerät liest
   ihn mit demselben Code und löscht ihn sofort. Die bestehende Firestore-Regel
   (Pfad ab 20 Zeichen) erlaubt das ohne Änderung. 8 Zeichen aus 31 sind zu viele,
   um sie in 10 Minuten durchzuprobieren; 6 Ziffern wären es nicht. */
const KOPPEL_ZEICHEN = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const KOPPEL_MINUTEN = 10;
let koppelTimer = null;
function koppelSauber(t){
  const s = String(t || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return s.length === 8 && s.split("").every(c => KOPPEL_ZEICHEN.indexOf(c) >= 0) ? s : "";
}
function koppelUrl(cfg, k){
  return "https://firestore.googleapis.com/v1/projects/" + cfg.projectId +
    "/databases/(default)/documents/familien/kopplung-" + k.toLowerCase() + "-tyden-geraet/daten";
}
function koppelAnzeige(k){ return k.slice(0, 4) + "-" + k.slice(4); }
function syncErgebnisCode(k, bis){
  const el = $("#syncErgebnis");
  if (!el) return;
  const z = new Date(bis);
  el.hidden = false;
  el.className = "syncergebnis busy";
  el.innerHTML = 'Kopplungscode für das neue Gerät:<span class="koppelcode">' + esc(koppelAnzeige(k)) +
    '</span>Dort unter Zahnrad → Alle Geräte abgleichen eintippen und auf <b>Verbinden</b> tippen. ' +
    'Gültig bis ' + z.getHours() + ":" + String(z.getMinutes()).padStart(2, "0") + " Uhr, nur einmal.";
}
async function geraetHinzufuegen(){
  const g = syncGespeichert();
  if (!g) return;
  const cfg = g.config || FIREBASE_STANDARD;
  if (cfg.projectId !== FIREBASE_STANDARD.projectId){
    syncErgebnis("✗ Dieses Gerät nutzt ein eigenes Firebase-Projekt. Dafür gibt es keinen Kopplungscode, bitte den langen Einladungscode teilen.", "warn");
    return;
  }
  clearInterval(koppelTimer);
  let k = "";
  crypto.getRandomValues(new Uint8Array(8)).forEach(b => { k += KOPPEL_ZEICHEN[b % KOPPEL_ZEICHEN.length]; });
  const bis = Date.now() + KOPPEL_MINUTEN * 60000;
  const basis = koppelUrl(cfg, k);
  try {
    const r = await fetch(basis + "?documentId=einladung&key=" + encodeURIComponent(cfg.apiKey), {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({fields: {code: {stringValue: g.code}, bis: {integerValue: String(bis)}}})
    });
    if (!r.ok) throw new Error("Firebase meldet " + r.status);
  } catch(err){
    syncErgebnis("✗ Kopplungscode ließ sich nicht anlegen: " + err.message + " Ist das Gerät online?", "warn");
    return;
  }
  syncErgebnisCode(k, bis);
  const eintrag = basis + "/einladung?key=" + encodeURIComponent(cfg.apiKey);
  // Nachsehen, ob das neue Gerät den Code eingelöst hat (dann ist der Eintrag weg)
  koppelTimer = setInterval(async () => {
    if (Date.now() > bis){
      clearInterval(koppelTimer);
      fetch(eintrag, {method: "DELETE"}).catch(() => {});
      syncErgebnis("Der Kopplungscode ist abgelaufen. Bei Bedarf einen neuen erzeugen.", "warn");
      return;
    }
    try {
      const r = await fetch(eintrag);
      if (r.status === 404){
        clearInterval(koppelTimer);
        syncErgebnis("✓ Das neue Gerät ist verbunden. Es zeigt in ein paar Sekunden denselben Stand.", "ok");
      }
    } catch(e){}
  }, 4000);
}
async function koppeln(k){
  const cfg = FIREBASE_STANDARD;
  const eintrag = koppelUrl(cfg, k) + "/einladung?key=" + encodeURIComponent(cfg.apiKey);
  syncErgebnis("Suche den Kopplungscode …", "busy");
  let d;
  try {
    const r = await fetch(eintrag);
    if (r.status === 404){
      syncErgebnis("✗ Diesen Kopplungscode gibt es nicht oder nicht mehr. Bitte genau abtippen oder auf dem anderen Gerät einen neuen erzeugen.", "warn");
      return;
    }
    if (!r.ok) throw new Error("Firebase meldet " + r.status);
    d = await r.json();
  } catch(err){
    syncErgebnis("✗ Firebase ist nicht erreichbar: " + err.message + " Ist das Gerät online?", "warn");
    return;
  }
  const f = d.fields || {};
  const code = f.code && f.code.stringValue;
  const bis = Number(f.bis && f.bis.integerValue) || 0;
  fetch(eintrag, {method: "DELETE"}).catch(() => {});
  // zwei Minuten Spielraum, falls die Uhren der Geräte nicht ganz gleich gehen
  if (!code || Date.now() > bis + 2 * 60000){
    syncErgebnis("✗ Der Kopplungscode ist abgelaufen. Bitte auf dem anderen Gerät einen neuen erzeugen.", "warn");
    return;
  }
  syncSpeichern({config: cfg, code: codeSauber(code)});
  syncFehler = "";
  syncStatus();
  syncPruefen();
  syncStarten();
}

/* ---------- Nachweis ----------
   Nach dem Verbinden fragt die App Firebase unabhängig vom Live-Abgleich,
   was dort für diese Familie liegt. Erst das zeigt sicher, dass es geklappt hat. */
let syncPruefung = false;
let syncPruefTimer = null;
function syncErgebnis(text, art){
  const el = $("#syncErgebnis");
  if (!el) return;
  el.hidden = !text;
  el.textContent = text || "";
  el.className = "syncergebnis" + (art ? " " + art : "");
}
async function syncZaehlen(){
  const g = syncGespeichert();
  const url = "https://firestore.googleapis.com/v1/projects/" + g.config.projectId +
    "/databases/(default)/documents/familien/" + encodeURIComponent(g.code) +
    "/daten?pageSize=300&mask.fieldPaths=x&key=" + encodeURIComponent(g.config.apiKey);
  const r = await fetch(url);
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((d.error && d.error.message) || ("Firebase meldet " + r.status));
  return (d.documents || []).map(x => x.name.split("/").pop());
}
async function syncNachweis(){
  clearTimeout(syncPruefTimer);
  try {
    const docs = await syncZaehlen();
    const wochen = docs.filter(n => n.indexOf("woche_") === 0).length;
    syncErgebnis(docs.length
      ? "✓ Verbunden. In Firebase liegen jetzt " + docs.length + " Bereiche dieser Familie, davon " +
        wochen + (wochen === 1 ? " Woche" : " Wochen") + ". Dieses Gerät zeigt denselben Stand."
      : "✓ Verbunden, aber in Firebase liegt noch nichts. Gleich noch einmal prüfen.", docs.length ? "ok" : "warn");
  } catch(err){
    syncErgebnis("✗ Firebase ließ sich nicht abfragen: " + err.message, "warn");
  }
  syncPruefung = false;
}
function syncPruefen(){
  syncPruefung = true;
  syncErgebnis("Verbinde mit Firebase …", "busy");
  clearTimeout(syncPruefTimer);
  syncPruefTimer = setTimeout(async () => {
    if (syncBereit) return;
    // Keine Live-Verbindung: Ist Firebase überhaupt erreichbar?
    try {
      await syncZaehlen();
      syncErgebnis("✗ Keine Live-Verbindung nach 25 Sekunden, obwohl Firebase erreichbar ist. " +
        "Bitte Týden ganz schließen und neu öffnen. Hilft das nicht, ein Bildschirmfoto an Claude.", "warn");
    } catch(err){
      syncErgebnis("✗ Firebase ist nicht erreichbar: " + err.message + " Ist das Gerät online?", "warn");
    }
    syncPruefung = false;
  }, 25000);
  if (syncBereit){ syncSenden(); setTimeout(syncNachweis, 2500); }
}

/* ---------- Oberfläche ---------- */
function syncStatus(){
  const el = $("#syncStatus");
  if (!el) return;
  const g = syncGespeichert();
  let t, art = "";
  if (syncFehler){ t = syncFehler; art = " warn"; }
  else if (!g){ t = "Dieses Gerät ist nicht verbunden. Die Daten liegen nur hier."; }
  else if (!syncBereit){ t = "Verbinde …"; }
  else {
    const z = new Date(syncZuletzt);
    // Die letzten Zeichen des Codes, damit man auf zwei Geräten vergleichen kann,
    // ob sie wirklich im selben Familienbereich sind
    t = "✓ Verbunden mit Familienbereich " + g.code.slice(-4).toUpperCase() +
      ". Zuletzt abgeglichen um " + z.getHours() + ":" + String(z.getMinutes()).padStart(2, "0") +
      " Uhr. Alle Geräte müssen hier dieselben vier Zeichen zeigen.";
    art = " on";
  }
  el.textContent = t;
  el.className = "gstatus" + art;
  const ein = $("#syncEinrichten"), da = $("#syncVerbunden");
  if (ein) ein.style.display = g ? "none" : "";
  if (da) da.style.display = g ? "" : "none";
  const punkt = $("#syncPunkt");
  if (punkt){
    punkt.className = "syncpunkt" + (!g ? "" : syncFehler ? " warn" : syncBereit ? " on" : "");
    punkt.title = t;
  }
}
function syncVerbinden(){
  // Leerzeichen und Zeilenumbrüche vom Kopieren entfernen
  const roh = $("#syncEinladung").value.replace(/\s+/g, "");
  const kurz = koppelSauber(roh);
  if (kurz){ koppeln(kurz); return; }
  let d = einladungLesen(roh);
  if (!d && roh){
    syncErgebnis(roh.length <= 12
      ? "✗ Ein Kopplungscode hat genau 8 Zeichen, etwa K7M2-P9XQ. Die Buchstaben O, I und L und die Ziffern 0 und 1 kommen nicht vor."
      : "✗ Der Einladungscode ist unvollständig oder beschädigt. Bitte noch einmal ganz kopieren: er beginnt mit TYDEN1: und ist sehr lang.", "warn");
    return;
  }
  if (!d){
    const config = konfigLesen($("#syncKonfig").value);
    if (!config){ syncErgebnis("✗ Bitte zuerst den Einladungscode einfügen.", "warn"); return; }
    let code = codeSauber($("#syncCode").value);
    if (!code){ code = codeNeu(); }
    if (code.replace(/-/g, "").length < 20){ syncErgebnis("✗ Der Familien-Code braucht mindestens 20 Zeichen.", "warn"); return; }
    d = {config: config, code: code};
  }
  d.code = codeSauber(d.code);
  syncSpeichern(d);
  syncFehler = "";
  syncStatus();
  syncPruefen();
  syncStarten();
}
function initSync(){
  const v = $("#syncVerbinden"); if (v) v.onclick = syncVerbinden;
  const plus = $("#syncGeraet"); if (plus) plus.onclick = geraetHinzufuegen;
  const j = $("#syncJetzt");
  if (j) j.onclick = () => {
    if (!syncFs){ syncPruefen(); syncStarten(); return; }
    syncPruefen();
  };
  // Der Punkt oben links führt direkt zum Abgleich
  const punkt = $("#syncPunkt");
  if (punkt) punkt.onclick = () => {
    $("#openSettings").click();
    setTimeout(() => { const h = $("#syncStatus"); if (h) h.scrollIntoView({block: "start"}); }, 150);
  };
  const t = $("#syncTrennen");
  if (t) t.onclick = () => {
    if (confirm("Abgleich auf diesem Gerät beenden? Die Daten bleiben hier und in Firebase erhalten.")) syncTrennen();
  };
  const k = $("#syncKopieren");
  if (k) k.onclick = () => {
    const text = einladungText();
    if (navigator.share) navigator.share({title: "Týden Einladung", text: text}).catch(() => {});
    else navigator.clipboard.writeText(text).then(() => toast("Einladung kopiert"), () => toast(text));
  };
  // Verschobenes Neuzeichnen nachholen, sobald das Feld verlassen wird
  document.addEventListener("focusout", () => {
    setTimeout(() => { if (syncAusstehend) neuZeichnen(); }, 300);
  });
  // Beim Zurückholen aus dem Hintergrund neu verbinden, falls iOS die Leitung gekappt hat
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && syncGespeichert() && syncFs && syncFehler){ syncFehler = ""; syncStarten(); }
  });
  syncStatus();
  syncStarten();
}
